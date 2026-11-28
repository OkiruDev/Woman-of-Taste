import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * A room you look into: back wall with a glowing doorway, two side walls, a gridded floor and a ceiling with
 * warm lights, all drawn with CSS 3D so the lines converge on a vanishing point. It tilts a few degrees with the
 * cursor and drifts slowly on its own. Purely decorative (aria-hidden). Place it inside a `position: relative`
 * parent; it fills it.
 */
const W = 1700; // room width
const H = 640; // room height
const D = 1500; // room depth
const PERSPECTIVE = 820;
const GOLD = "201,169,110";

// fixed positions so the dust looks the same on every render
const DUST = [
  [8, 72, 5, 0], [14, 40, 3, 2], [22, 85, 4, 4], [31, 28, 3, 1], [38, 66, 5, 3], [46, 90, 3, 5], [54, 34, 4, 2],
  [61, 78, 3, 0], [69, 22, 5, 4], [76, 60, 3, 1], [83, 88, 4, 3], [90, 44, 3, 5], [95, 70, 5, 2], [27, 55, 3, 6],
];

const CSS = `
.rs-sway{position:absolute;inset:0;transform-style:preserve-3d;animation:rs-sway 18s ease-in-out infinite alternate}
@keyframes rs-sway{from{transform:rotateY(-1.6deg) translateX(-10px)}to{transform:rotateY(1.6deg) translateX(10px)}}
.rs-dust{position:absolute;border-radius:50%;background:rgba(255,232,190,.7);filter:blur(.4px);animation:rs-dust 16s linear infinite}
@keyframes rs-dust{0%{transform:translateY(0);opacity:0}15%{opacity:.7}85%{opacity:.5}100%{transform:translateY(-130px);opacity:0}}
@media (prefers-reduced-motion: reduce){.rs-sway,.rs-dust{animation:none}.rs-dust{opacity:.4}}
`;

const plane = { position: "absolute" as const, backfaceVisibility: "hidden" as const };

export default function RoomScene() {
  const reduce = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 55, damping: 18 });
  const sry = useSpring(ry, { stiffness: 55, damping: 18 });

  useEffect(() => {
    if (reduce) return;
    const parent = host.current?.parentElement;
    if (!parent) return;
    const move = (e: MouseEvent) => {
      const b = parent.getBoundingClientRect();
      ry.set(((e.clientX - b.left) / b.width - 0.5) * 7);
      rx.set(-((e.clientY - b.top) / b.height - 0.5) * 4);
    };
    const leave = () => { ry.set(0); rx.set(0); };
    parent.addEventListener("mousemove", move);
    parent.addEventListener("mouseleave", leave);
    return () => { parent.removeEventListener("mousemove", move); parent.removeEventListener("mouseleave", leave); };
  }, [reduce, rx, ry]);

  const panelLines = `repeating-linear-gradient(90deg, transparent 0 138px, rgba(${GOLD},.13) 138px 140px)`;

  return (
    <div
      ref={host}
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, overflow: "hidden", perspective: PERSPECTIVE, perspectiveOrigin: "50% 44%", background: "hsl(225,60%,7%)", pointerEvents: "none" }}
    >
      <style>{CSS}</style>
      <div className="rs-sway">
        <motion.div
          style={{ position: "absolute", left: "50%", top: "50%", width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2, transformStyle: "preserve-3d", rotateX: reduce ? 0 : srx, rotateY: reduce ? 0 : sry }}
        >
          {/* back wall with a glowing doorway */}
          <div style={{ ...plane, left: 0, top: 0, width: W, height: H, transform: `translateZ(${-D}px)`, background: "radial-gradient(ellipse at 50% 60%, hsl(225,45%,30%) 0%, hsl(225,55%,15%) 55%, hsl(225,60%,9%) 100%)" }}>
            <div style={{ position: "absolute", inset: 0, backgroundImage: panelLines }} />
            <div style={{ position: "absolute", left: "36%", bottom: 0, width: "28%", height: "80%", borderRadius: "260px 260px 0 0", border: `2px solid rgba(${GOLD},.45)`, background: `radial-gradient(ellipse at 50% 70%, rgba(255,226,170,.55) 0%, rgba(${GOLD},.22) 45%, rgba(20,28,64,.2) 100%)`, boxShadow: `0 0 90px 10px rgba(${GOLD},.28), inset 0 0 60px rgba(255,226,170,.25)` }} />
            <div style={{ position: "absolute", left: "30%", bottom: 0, width: "40%", height: "88%", borderRadius: "320px 320px 0 0", border: `1px solid rgba(${GOLD},.2)` }} />
          </div>

          {/* left wall: local x=0 is the front edge, x=D the back */}
          <div style={{ ...plane, left: 0, top: 0, width: D, height: H, transformOrigin: "left center", transform: "rotateY(90deg)", background: `${panelLines}, linear-gradient(90deg, hsl(225,60%,7%) 0%, hsl(225,45%,17%) 55%, hsl(225,45%,24%) 100%)` }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: "62%", height: 2, background: `rgba(${GOLD},.28)` }} />
            <div style={{ position: "absolute", left: "30%", top: "8%", width: "20%", height: "70%", transform: "skewX(-18deg)", background: "linear-gradient(90deg, transparent, rgba(255,232,190,.10), transparent)" }} />
            <div style={{ position: "absolute", left: "58%", top: "8%", width: "14%", height: "70%", transform: "skewX(-18deg)", background: "linear-gradient(90deg, transparent, rgba(255,232,190,.08), transparent)" }} />
          </div>

          {/* right wall: local right edge is the front */}
          <div style={{ ...plane, left: W - D, top: 0, width: D, height: H, transformOrigin: "right center", transform: "rotateY(-90deg)", background: `${panelLines}, linear-gradient(270deg, hsl(225,60%,7%) 0%, hsl(225,45%,17%) 55%, hsl(225,45%,24%) 100%)` }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: "62%", height: 2, background: `rgba(${GOLD},.28)` }} />
            <div style={{ position: "absolute", right: "30%", top: "8%", width: "20%", height: "70%", transform: "skewX(18deg)", background: "linear-gradient(90deg, transparent, rgba(255,232,190,.10), transparent)" }} />
          </div>

          {/* floor: local y=0 is the front edge, y=D the back */}
          <div style={{ ...plane, left: 0, top: H, width: W, height: D, transformOrigin: "top center", transform: "rotateX(-90deg)", backgroundImage: `repeating-linear-gradient(90deg, rgba(${GOLD},.32) 0 1px, transparent 1px 130px), repeating-linear-gradient(0deg, rgba(${GOLD},.22) 0 1px, transparent 1px 130px), radial-gradient(ellipse at 50% 100%, hsl(225,45%,38%) 0%, hsl(225,48%,21%) 50%, hsl(225,60%,8%) 100%)` }} />

          {/* ceiling with warm lights */}
          <div style={{ ...plane, left: 0, top: -D, width: W, height: D, transformOrigin: "bottom center", transform: "rotateX(90deg)", background: "linear-gradient(0deg, hsl(225,50%,14%), hsl(225,60%,6%))" }}>
            {[240, 560, 900, 1230].map((t) => (
              <div key={t} style={{ position: "absolute", left: "calc(50% - 130px)", top: t, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,220,160,.7) 0%, rgba(255,220,160,.18) 40%, transparent 68%)" }} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* a pool of warm light on the floor, where the title's shadow falls */}
      <div style={{ position: "absolute", left: "50%", top: "64%", width: 620, maxWidth: "90%", height: 120, transform: "translateX(-50%)", background: "radial-gradient(ellipse at center, rgba(255,226,170,0.26) 0%, rgba(255,226,170,0.08) 50%, transparent 72%)", filter: "blur(6px)" }} />
      {/* soft light and focus */}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 46%, rgba(${GOLD},.16) 0%, transparent 52%)` }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, transparent 38%, rgba(6,10,26,.78) 100%)" }} />
      {DUST.map(([x, y, s, delay], i) => (
        <span key={i} className="rs-dust" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${-delay * 2.5}s` }} />
      ))}
    </div>
  );
}
