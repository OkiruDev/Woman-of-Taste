import { useEffect, useRef } from "react";

const BUTTERFLY_IMG = "/img/hero-butterfly-1.webp";

type SmallFly = {
  el: HTMLDivElement;
  wl: HTMLDivElement;
  wr: HTMLDivElement;
  x: number; y: number; heading: number; rot: number;
  phase: number; freq: number; mode: "flap" | "glide"; modeT: number;
  speed: number; size: number; seed: number; z: number;
};

const noise = (t: number, s: number) =>
  Math.sin(t * 1.1 + s) * 0.5 + Math.sin(t * 2.3 + s * 1.7) * 0.3 + Math.sin(t * 4.2 + s * 3.1) * 0.2;

export default function HeroButterflies() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 700;

    const flies: SmallFly[] = [];
    const makeSmall = (i: number) => {
      const size = mobile ? 34 + i * 10 : 44 + (i % 3) * 18;
      const el = document.createElement("div");
      el.className = "bfly bfly-small";
      el.style.setProperty("--size", `${size}px`);
      el.style.setProperty("--img", `url(${BUTTERFLY_IMG})`);
      el.style.opacity = String(0.82 - (i % 3) * 0.08);
      el.style.zIndex = String(4 + (i % 3));
      const wl = document.createElement("div"); wl.className = "wing l";
      const wr = document.createElement("div"); wr.className = "wing r";
      el.append(wl, wr); host.appendChild(el);
      const W = host.clientWidth || window.innerWidth;
      const H = host.clientHeight || window.innerHeight;
      flies.push({
        el, wl, wr, size, seed: Math.random() * 100,
        x: W * (0.45 + Math.random() * 0.5), y: H * (0.12 + Math.random() * 0.72),
        heading: Math.random() * Math.PI * 2, rot: 0, phase: Math.random() * Math.PI * 2,
        freq: 3.2 + Math.random() * 2.2, mode: "flap", modeT: 0.8 + Math.random() * 1.8,
        speed: 0.7 + Math.random() * 0.55, z: 4 + (i % 3),
      });
    };
    const smallCount = mobile ? 3 : 5;
    for (let i = 0; i < smallCount; i++) makeSmall(i);

    // Big hero butterfly
    const big = document.createElement("div");
    big.className = "bfly bfly-hero";
    big.style.setProperty("--img", `url(${BUTTERFLY_IMG})`);
    const bwl = document.createElement("div"); bwl.className = "wing l";
    const bwr = document.createElement("div"); bwr.className = "wing r";
    big.append(bwl, bwr); host.appendChild(big);

    let last = performance.now(), t = 0, running = true, raf = 0;
    const io = new IntersectionObserver((e) => { running = e[0]?.isIntersecting ?? true; });
    io.observe(host);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!running || document.hidden) { last = now; return; }
      const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
      const W = host.clientWidth, H = host.clientHeight;

      // Big butterfly: 50-60% of hero, breathing motion
      const cta = host.closest("section")?.querySelector('a[href="/whats-on"]') as HTMLElement | null;
    const hostRect = host.getBoundingClientRect();
    const ctaRect = cta?.getBoundingClientRect();
    const ctaBottom = ctaRect ? (ctaRect.bottom - hostRect.top) : H * 0.58;
    const bigSize = Math.min(W * (mobile ? 0.58 : 0.52), H * (mobile ? 0.34 : 0.78));
    const bx = W * (mobile ? 0.5 : 0.72);
    const by = mobile ? Math.min(H - bigSize * 0.28, ctaBottom + bigSize * 0.22) : H * 0.52;
      const breath = reduce ? 0 : Math.sin(t * 0.8) * 0.018;
      const bob = reduce ? 0 : Math.sin(t * 0.55) * 10;
      const sway = reduce ? 0 : Math.sin(t * 0.35 + 0.4) * 6;
      const bigAngle = reduce ? 12 : 8 + (Math.sin(t * 0.9) + 1) * 10;
      big.style.width = `${bigSize}px`;
      big.style.transform = `translate3d(${bx - bigSize / 2 + sway}px,${by - bigSize * 0.44 + bob}px,0) scale(${1 + breath})`;
      bwl.style.transform = `rotateY(${bigAngle}deg)`;
      bwr.style.transform = `rotateY(${-bigAngle}deg)`;

      for (const f of flies) {
        if (!reduce) {
          f.modeT -= dt;
          if (f.modeT <= 0) { f.mode = f.mode === "flap" ? "glide" : "flap"; f.modeT = f.mode === "flap" ? 0.8 + Math.random() * 1.8 : 0.35 + Math.random() * 0.6; }
        }
        let angle: number;
        if (reduce) { f.phase += dt * Math.PI * 2 * 0.3; angle = 16 + 10 * (Math.sin(f.phase) + 1) / 2; }
        else if (f.mode === "flap") { f.phase += dt * Math.PI * 2 * f.freq; const s = (Math.sin(f.phase) + 1) / 2; angle = 68 * Math.pow(s, 1.55); }
        else { angle = 22 + Math.sin(t * 3 + f.seed) * 4; }

        if (!reduce) {
          const stroke = f.mode === "flap" ? Math.cos(f.phase) : 0;
          const speed = (50 + 35 * Math.max(0, stroke)) * f.speed;
          f.heading += noise(t * 0.45, f.seed) * 1.6 * dt;
          const m = 60;
          const tx = W * 0.72, ty = H * 0.5;
          if (f.x < m || f.x > W - m || f.y < m || f.y > H - m) {
            const to = Math.atan2(ty - f.y, tx - f.x); const d = Math.atan2(Math.sin(to - f.heading), Math.cos(to - f.heading)); f.heading += d * 1.8 * dt;
          }
          // avoid big butterfly center
          const dx = f.x - bx, dy = f.y - by, dist = Math.sqrt(dx*dx+dy*dy) || 1;
          if (dist < bigSize * 0.38) { const to = Math.atan2(dy, dx); const d = Math.atan2(Math.sin(to - f.heading), Math.cos(to - f.heading)); f.heading += d * 2.2 * dt; }
          if (f.x < W * 0.38 && f.y > H * 0.2 && f.y < H * 0.75) { const to = 0; const d = Math.atan2(Math.sin(to - f.heading), Math.cos(to - f.heading)); f.heading += d * 1.2 * dt; }
          f.x += Math.cos(f.heading) * speed * dt;
          f.y += Math.sin(f.heading) * speed * dt - stroke * 14 * dt;
        }

        const target = f.heading + Math.PI / 2;
        const dr = Math.atan2(Math.sin(target - f.rot), Math.cos(target - f.rot));
        f.rot += dr * Math.min(1, 3 * dt);
        const bank = noise(t * 0.7, f.seed + 5) * 5 * (Math.PI / 180);
        f.el.style.transform = `translate3d(${f.x}px,${f.y}px,0) rotate(${f.rot + bank}rad)`;
        f.wl.style.transform = `rotateY(${angle}deg)`;
        f.wr.style.transform = `rotateY(${-angle}deg)`;
      }
    };

    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); flies.forEach(f=>f.el.remove()); big.remove(); };
  }, []);

  return <div ref={hostRef} className="hero-butterflies" aria-hidden="true" />;
}
