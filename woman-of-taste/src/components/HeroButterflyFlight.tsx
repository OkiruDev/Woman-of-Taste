import { useEffect, useRef } from "react";

/**
 * Butterflies that fly across a hero photograph.
 *
 * They start large and close to the viewer on the left, fly right across the picture,
 * and as they travel they shrink, soften and fade into the scene, so the photograph
 * feels like a room the visitor is standing in. Uses the same wing artwork and
 * `.bfly` styles as HeroButterflies. Respects prefers-reduced-motion.
 */
const BUTTERFLY_IMG = "/img/hero-butterfly-1.webp";

type Fly = {
  el: HTMLDivElement;
  wl: HTMLDivElement;
  wr: HTMLDivElement;
  x: number; y: number; heading: number; rot: number;
  phase: number; freq: number; mode: "flap" | "glide"; modeT: number;
  speed: number; size: number; seed: number;
  age: number; life: number;
};

const noise = (t: number, s: number) =>
  Math.sin(t * 1.1 + s) * 0.5 + Math.sin(t * 2.3 + s * 1.7) * 0.3 + Math.sin(t * 4.2 + s * 3.1) * 0.2;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export default function HeroButterflyFlight({ count }: { count?: number }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 1024;
    const total = count ?? (mobile ? 2 : 6);
    const flies: Fly[] = [];

    const size = () => ({ W: host.clientWidth || window.innerWidth, H: host.clientHeight || 600 });

    const respawn = (f: Fly, stagger: number) => {
      const { W, H } = size();
      f.size = (mobile ? 54 : 72) + Math.random() * (mobile ? 24 : 42);
      f.el.style.setProperty("--size", `${f.size}px`);
      f.life = 8 + Math.random() * 5;
      f.speed = (mobile ? 34 : 56) + Math.random() * 34;
      f.heading = (Math.random() - 0.5) * 0.7;
      f.x = W * (mobile ? 0.45 + Math.random() * 0.4 : 0.52 + Math.random() * 0.12);
      f.y = H * (0.15 + Math.random() * 0.7);
      f.age = stagger * f.life * 0.85;
      // start already part-way through the flight when staggered
      f.x += Math.cos(f.heading) * f.speed * f.age;
      f.y += Math.sin(f.heading) * f.speed * f.age;
    };

    for (let i = 0; i < total; i++) {
      const el = document.createElement("div");
      el.className = "bfly bfly-small";
      el.style.setProperty("--img", `url(${BUTTERFLY_IMG})`);
      el.style.opacity = "0";
      const wl = document.createElement("div"); wl.className = "wing l";
      const wr = document.createElement("div"); wr.className = "wing r";
      el.append(wl, wr);
      host.appendChild(el);
      const f: Fly = {
        el, wl, wr, x: 0, y: 0, heading: 0, rot: Math.PI / 2, seed: Math.random() * 100,
        phase: Math.random() * Math.PI * 2, freq: 3 + Math.random() * 2, mode: "flap", modeT: 0.8 + Math.random() * 1.6,
        speed: 50, size: 80, age: 0, life: 10,
      };
      respawn(f, i / total);
      flies.push(f);
    }

    const paint = (f: Fly, angle: number, bank = 0) => {
      const p = clamp01(f.age / f.life);
      const opacity = 0.95 * smooth(0, 0.12, p) * (1 - smooth(0.6, 1, p));
      const scale = 1.3 - 0.85 * smooth(0, 1, p);
      const blur = 6 * smooth(0.55, 1, p) + 3 * (1 - smooth(0, 0.1, p));
      f.el.style.opacity = opacity.toFixed(3);
      f.el.style.filter = `blur(${blur.toFixed(2)}px) drop-shadow(0 8px 10px rgba(0,0,0,0.35))`;
      f.el.style.transform = `translate3d(${f.x - f.size / 2}px,${f.y - f.size * 0.44}px,0) rotate(${f.rot + bank}rad) scale(${scale.toFixed(3)})`;
      f.wl.style.transform = `rotateY(${angle}deg)`;
      f.wr.style.transform = `rotateY(${-angle}deg)`;
    };

    if (reduce) {
      // Static, gently faded butterflies, no motion.
      flies.forEach((f, i) => { f.age = f.life * (0.2 + (i / total) * 0.4); paint(f, 20); });
      return () => flies.forEach((f) => f.el.remove());
    }

    let last = performance.now(), t = 0, raf = 0, running = true;
    const io = new IntersectionObserver((e) => { running = e[0]?.isIntersecting ?? true; });
    io.observe(host);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!running || document.hidden) { last = now; return; }
      const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
      const { H } = size();

      for (const f of flies) {
        f.age += dt;
        if (f.age >= f.life) respawn(f, 0);

        f.modeT -= dt;
        if (f.modeT <= 0) { f.mode = f.mode === "flap" ? "glide" : "flap"; f.modeT = f.mode === "flap" ? 0.8 + Math.random() * 1.6 : 0.35 + Math.random() * 0.6; }
        let angle: number;
        if (f.mode === "flap") { f.phase += dt * Math.PI * 2 * f.freq; const s = (Math.sin(f.phase) + 1) / 2; angle = 68 * Math.pow(s, 1.55); }
        else { angle = 22 + Math.sin(t * 3 + f.seed) * 4; }
        const stroke = f.mode === "flap" ? Math.cos(f.phase) : 0;

        // wander, but keep drifting right and inside the picture
        f.heading += noise(t * 0.45, f.seed) * 1.5 * dt;
        f.heading += (0 - f.heading) * 0.6 * dt;
        if (f.y < H * 0.1) f.heading += 0.9 * dt;
        if (f.y > H * 0.9) f.heading -= 0.9 * dt;
        const sp = (f.speed * 0.7 + 0.5 * f.speed * Math.max(0, stroke));
        f.x += Math.cos(f.heading) * sp * dt;
        f.y += Math.sin(f.heading) * sp * dt - stroke * 12 * dt;

        const target = f.heading + Math.PI / 2;
        const dr = Math.atan2(Math.sin(target - f.rot), Math.cos(target - f.rot));
        f.rot += dr * Math.min(1, 3 * dt);
        paint(f, angle, noise(t * 0.7, f.seed + 5) * 5 * (Math.PI / 180));
      }
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); flies.forEach((f) => f.el.remove()); };
  }, [count]);

  return <div ref={hostRef} className="absolute inset-0 overflow-hidden pointer-events-none z-20" aria-hidden="true" />;
}
