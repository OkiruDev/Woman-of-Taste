import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck, Compass, Hammer, Lightbulb, MessageCircle, PartyPopper, PenLine, RefreshCw, Rocket, Search, Target, TrendingUp, Users,
  type LucideIcon,
} from "lucide-react";

export type FlowStage = { t: string; what: string; you: string; get: string };

const GOLD = "hsl(38,58%,54%)";
const GOLD_LIGHT = "hsl(38,70%,76%)";
const ASPHALT = "hsl(225,26%,19%)";
const BUTTERFLY = "/img/hero-butterfly-1.webp";

/** Picks a line icon from the stage title, so each stage reads at a glance. */
function iconFor(title: string, i: number): LucideIcon {
  const t = title.toLowerCase();
  if (t.includes("consult")) return MessageCircle;
  if (t.includes("event day")) return PartyPopper;
  if (t.includes("recap")) return Target;
  if (t.includes("grow")) return TrendingUp;
  if (t.includes("launch") || t.includes("promotion") || t.includes("publish")) return Rocket;
  if (t.includes("iteration") || t.includes("review meeting") || t.includes("planning")) return t.includes("planning") ? CalendarCheck : RefreshCw;
  if (t.includes("research") || t.includes("review") || t.includes("audit")) return Search;
  if (t.includes("network") || t.includes("matching")) return Users;
  if (t.includes("content") || t.includes("calendar")) return PenLine;
  if (t.includes("build") || t.includes("set up")) return Hammer;
  if (t.includes("foundation") || t.includes("strategy") || t.includes("concept")) return Lightbulb;
  return [Compass, Lightbulb, Hammer, Rocket][i % 4];
}

/** Navy tones that deepen stage by stage, like the steps of a journey. */
const tone = (i: number, n: number) => `hsl(225, ${46 + (i * 8) / Math.max(n - 1, 1)}%, ${33 - (i * 19) / Math.max(n - 1, 1)}%)`;

type Geometry = { d: string; w: number; h: number; start: [number, number]; end: [number, number] };
type Props = { stages: FlowStage[]; render: (text: string) => ReactNode };

/**
 * A literal roadmap. Each step is a rounded card on alternating sides; a winding road runs from step to step,
 * hugging the curve of every card, with a step marker on the road beside each one. A butterfly flies along the
 * road as you scroll. On phones it is one column with a straight road.
 */
export default function ProcessFlow({ stages, render }: Props) {
  const n = stages.length;
  const wrap = useRef<HTMLOListElement>(null);
  const rings = useRef<(HTMLSpanElement | null)[]>([]);
  const caps = useRef<(HTMLDivElement | null)[]>([]);
  const road = useRef<SVGPathElement>(null);
  const fly = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);

  // Build one continuous road from the real position of every card and marker, so it follows the card shapes.
  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      if (window.innerWidth < 1024) { setGeo(null); return; }
      const box = el.getBoundingClientRect();
      const P: [number, number][] = [];
      const C: { l: number; r: number; t: number; b: number; R: number }[] = [];
      for (let i = 0; i < n; i++) {
        const r = rings.current[i], c = caps.current[i];
        if (!r || !c) return;
        const rb = r.getBoundingClientRect(), cb = c.getBoundingClientRect();
        P.push([rb.left - box.left + rb.width / 2, rb.top - box.top + rb.height / 2]);
        const rad = parseFloat(getComputedStyle(c).borderTopLeftRadius) || 80;
        C.push({ l: cb.left - box.left, r: cb.right - box.left, t: cb.top - box.top, b: cb.bottom - box.top, R: Math.min(rad, cb.height / 2) });
      }
      const lead = 70;
      const start: [number, number] = [P[0][0], P[0][1] - lead];
      const end: [number, number] = [P[n - 1][0], P[n - 1][1] + lead];
      let d = `M ${start[0]} ${start[1]} L ${P[0][0]} ${P[0][1]}`;
      for (let i = 0; i < n - 1; i++) {
        const right = i % 2 === 1; // card on the right, marker on its left
        const c = C[i];
        const off = Math.abs(P[i][0] - (right ? c.l : c.r));
        const r = c.R + off;
        // down the side of this card, then round its bottom corner
        d += ` L ${P[i][0]} ${c.b - c.R}`;
        const ex = right ? c.l + c.R : c.r - c.R;
        const ey = c.b + off;
        d += ` A ${r} ${r} 0 0 ${right ? 0 : 1} ${ex} ${ey}`;
        // cross the gap to the next card
        const nx = C[i + 1];
        const nRight = (i + 1) % 2 === 1;
        const noff = Math.abs(P[i + 1][0] - (nRight ? nx.l : nx.r));
        const nr = nx.R + noff;
        const sx = nRight ? nx.l + nx.R : nx.r - nx.R;
        const sy = nx.t - noff;
        const mx = (ex + sx) / 2;
        d += ` C ${mx} ${ey}, ${mx} ${sy}, ${sx} ${sy}`;
        // round the top corner of the next card, then down to its marker
        const tx = nRight ? nx.l - noff : nx.r + noff;
        d += ` A ${nr} ${nr} 0 0 ${nRight ? 0 : 1} ${tx} ${nx.t + nx.R}`;
        d += ` L ${P[i + 1][0]} ${P[i + 1][1]}`;
      }
      d += ` L ${end[0]} ${end[1]}`;
      setGeo({ d, w: box.width, h: box.height, start, end });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    const t = window.setTimeout(measure, 700); // after the entrance animations settle
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); window.clearTimeout(t); };
  }, [n]);

  // The butterfly: its place along the road follows how far you have scrolled through the steps.
  useEffect(() => {
    const el = wrap.current;
    const bf = fly.current;
    if (!el || !bf) return;
    let raf = 0;
    let running = false;
    let cur = -1;
    let lastLen = 0;

    const place = (p: number) => {
      const pathEl = road.current;
      if (pathEl && geo) {
        const len = pathEl.getTotalLength();
        lastLen = len;
        const at = Math.max(0, Math.min(len, p * len));
        const a = pathEl.getPointAtLength(at);
        const b = pathEl.getPointAtLength(Math.min(len, at + 6));
        const back = pathEl.getPointAtLength(Math.max(0, at - 6));
        const ang = (Math.atan2(b.y - back.y, b.x - back.x) * 180) / Math.PI + 90;
        bf.style.transform = `translate3d(${a.x - 36}px, ${a.y - 36}px, 0) rotate(${ang}deg)`;
        bf.style.opacity = "1";
      } else {
        const box = el.getBoundingClientRect();
        const y = 24 + p * Math.max(0, box.height - 48);
        bf.style.transform = `translate3d(${17 - 28}px, ${y - 28}px, 0)`;
        bf.style.opacity = "1";
      }
    };

    const tick = () => {
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const target = Math.max(0, Math.min(1, (vh * 0.5 - box.top - 60) / Math.max(1, box.height - 120)));
      cur = cur < 0 ? target : cur + (target - cur) * 0.09; // ease so it glides rather than jumps
      place(cur);
      if (Math.abs(target - cur) > 0.0004) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(tick); } };
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); void lastLen; };
  }, [geo]);

  return (
    <ol ref={wrap} className="relative max-w-5xl mx-auto py-16">
      {geo && (
        <svg aria-hidden="true" className="hidden lg:block absolute left-0 top-0 pointer-events-none" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} style={{ filter: "drop-shadow(0 6px 8px rgba(15,23,60,0.28))" }}>
          <path d={geo.d} fill="none" stroke="hsl(40,30%,95%)" strokeWidth="40" strokeLinecap="round" strokeLinejoin="round" />
          <path ref={road} d={geo.d} fill="none" stroke={ASPHALT} strokeWidth="31" strokeLinecap="round" strokeLinejoin="round" />
          <path d={geo.d} fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="butt" strokeDasharray="16 14" />
          <circle cx={geo.start[0]} cy={geo.start[1]} r="9" fill={GOLD} stroke="#fff" strokeWidth="3" />
          <text x={geo.start[0] + 18} y={geo.start[1] + 4} fontSize="11" fontWeight="700" letterSpacing="2.5" fill="hsl(28,10%,38%)" style={{ fontFamily: "Raleway, sans-serif" }}>START</text>
          <circle cx={geo.end[0]} cy={geo.end[1]} r="9" fill="#fff" stroke={ASPHALT} strokeWidth="3" />
          <circle cx={geo.end[0]} cy={geo.end[1]} r="3.5" fill={GOLD} />
          <text x={geo.end[0] + 18} y={geo.end[1] + 4} fontSize="11" fontWeight="700" letterSpacing="2.5" fill="hsl(28,10%,38%)" style={{ fontFamily: "Raleway, sans-serif" }}>FINISH</text>
        </svg>
      )}

      {/* phone road */}
      <span
        aria-hidden="true"
        className="lg:hidden absolute left-[9px] top-6 bottom-6 w-4 rounded-full"
        style={{
          background: `repeating-linear-gradient(to bottom, ${GOLD} 0 8px, transparent 8px 16px) center / 2px 100% no-repeat, ${ASPHALT}`,
          boxShadow: "0 0 0 2px hsl(40,30%,95%), 0 4px 10px rgba(15,23,60,0.25)",
        }}
      />

      {/* the butterfly that flies the road */}
      <div ref={fly} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-30 h-[72px] w-[72px] opacity-0 lg:h-[72px] lg:w-[72px] max-lg:h-14 max-lg:w-14" style={{ willChange: "transform" }}>
        <img src={BUTTERFLY} alt="" className="wot-flap h-full w-full object-contain drop-shadow-[0_10px_10px_rgba(15,23,60,0.35)]" />
      </div>

      {stages.map((st, i) => {
        const Icon = iconFor(st.t, i);
        const right = i % 2 === 1; // card on the right
        const color = tone(i, n);
        const num = String(i + 1).padStart(2, "0");
        const ringX = right ? 32.5 : 65.5;

        const stepLabel = (align: "left" | "right") => (
          <div className={align === "right" ? "text-right" : "text-left"}>
            <p className="font-sans text-xl font-bold tracking-[0.12em] uppercase leading-none text-[hsl(28,10%,42%)]">Step</p>
            <p className="lining-nums font-sans text-6xl font-extrabold leading-none mt-1" style={{ color }}>{num}</p>
          </div>
        );

        const medallion = (
          <span className="shrink-0 flex h-16 w-16 sm:h-[84px] sm:w-[84px] items-center justify-center rounded-full bg-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] ring-4 ring-white/25">
            <Icon className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={1.25} style={{ color: GOLD }} />
          </span>
        );

        const body = (
          <div className="min-w-0 flex-1">
            <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-white leading-tight mb-2">{st.t}</h3>
            <p className="font-sans text-[13px] leading-relaxed text-white/90 mb-3">{render(st.what)}</p>
            <p className="font-sans text-[12px] leading-relaxed text-white/80">
              <span className="font-semibold uppercase tracking-[0.16em] text-[10px] mr-2" style={{ color: GOLD_LIGHT }}>You</span>{st.you}
            </p>
            <p className="font-sans text-[12px] leading-relaxed text-white/80 mt-1.5">
              <span className="font-semibold uppercase tracking-[0.16em] text-[10px] mr-2" style={{ color: GOLD_LIGHT }}>You get</span>{st.get}
            </p>
          </div>
        );

        return (
          <li key={st.t} className="relative">
            {/* ---------- phone: one column ---------- */}
            <div className="lg:hidden relative pl-12 pb-9 last:pb-0">
              <span className="absolute left-0 top-1 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white" style={{ boxShadow: `0 0 0 3px ${color}` }}>
                <span className="h-3.5 w-3.5 rounded-full" style={{ background: GOLD }} />
              </span>
              <p className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase mb-2" style={{ color }}>Step {num}</p>
              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5 }}
                className="wot-tile-static flex items-start gap-4 rounded-[36px] p-5 text-white shadow-[0_18px_36px_-18px_rgba(15,23,60,0.7)]"
                style={{ background: color }}
              >
                {medallion}
                {body}
              </motion.div>
            </div>

            {/* ---------- desktop: winding road ---------- */}
            <div className="hidden lg:block">
              <div className="relative">
                <motion.div
                  ref={(el) => { caps.current[i] = el; }}
                  initial={{ opacity: 0, x: right ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6 }}
                  className={`relative z-10 flex items-center gap-6 rounded-[80px] py-7 text-white shadow-[0_24px_44px_-20px_rgba(15,23,60,0.75)] ${right ? "ml-auto w-[65%] pl-8 pr-12 flex-row" : "w-[63%] pr-8 pl-12 flex-row-reverse"}`}
                  style={{ background: color }}
                >
                  {medallion}
                  {body}
                  {/* little tab pointing at the step marker */}
                  <span aria-hidden="true" className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rotate-45 ${right ? "-left-2" : "-right-2"}`} style={{ background: color }} />
                </motion.div>

                {/* step label and marker on the opposite side */}
                <div className={`absolute top-1/2 -translate-y-1/2 ${right ? "left-0 w-[28%]" : "left-[70%] right-0"}`}>{stepLabel(right ? "right" : "left")}</div>
                <span
                  aria-hidden="true"
                  ref={(el) => { rings.current[i] = el; }}
                  className="absolute top-1/2 z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white"
                  style={{ left: `${ringX}%`, boxShadow: `0 0 0 3px ${color}` }}
                >
                  <span className="h-3 w-3 rounded-full" style={{ background: GOLD }} />
                </span>
              </div>

              {i < n - 1 && <div aria-hidden="true" className="h-36" />}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
