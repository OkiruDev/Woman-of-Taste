import { ReactNode, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck, Compass, Hammer, Lightbulb, MessageCircle, PartyPopper, PenLine, RefreshCw, Rocket, Search, Target, TrendingUp, Users,
  type LucideIcon,
} from "lucide-react";

export type FlowStage = { t: string; what: string; you: string; get: string };

const GOLD = "hsl(38,58%,54%)";
const GOLD_LIGHT = "hsl(38,70%,76%)";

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

type Props = { stages: FlowStage[]; render: (text: string) => ReactNode };

/**
 * Winding step-by-step flow: alternating rounded cards with a round icon medallion, a big step number
 * on the opposite side, and a dotted gold path joining the steps. On phones it becomes a single column
 * with a straight dotted line.
 */
export default function ProcessFlow({ stages, render }: Props) {
  const n = stages.length;
  const wrap = useRef<HTMLOListElement>(null);
  const rings = useRef<(HTMLSpanElement | null)[]>([]);
  const [path, setPath] = useState<{ d: string; w: number; h: number; start: [number, number]; end: [number, number] } | null>(null);

  // Draw one continuous dotted path through the real position of every step marker.
  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      if (box.width < 1024 * 0.6 || window.innerWidth < 1024) { setPath(null); return; }
      const pts = rings.current.slice(0, n).map((r) => {
        if (!r) return null;
        const b = r.getBoundingClientRect();
        return [b.left - box.left + b.width / 2, b.top - box.top + b.height / 2] as [number, number];
      });
      if (pts.some((p) => !p)) return;
      const P = pts as [number, number][];
      const lead = 64;
      const start: [number, number] = [P[0][0], P[0][1] - lead];
      const end: [number, number] = [P[n - 1][0], P[n - 1][1] + lead];
      let d = `M ${start[0]} ${start[1]} L ${P[0][0]} ${P[0][1]}`;
      for (let i = 0; i < n - 1; i++) {
        const [x1, y1] = P[i];
        const [x2, y2] = P[i + 1];
        const ym = (y1 + y2) / 2;
        d += ` C ${x1} ${ym}, ${x2} ${ym}, ${x2} ${y2}`;
      }
      d += ` L ${end[0]} ${end[1]}`;
      setPath({ d, w: box.width, h: box.height, start, end });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    const t = window.setTimeout(measure, 700); // after the entrance animations settle
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); window.clearTimeout(t); };
  }, [n]);

  return (
    <ol ref={wrap} className="relative max-w-5xl mx-auto py-16">
      {path && (
        <svg aria-hidden="true" className="hidden lg:block absolute left-0 top-0 pointer-events-none" width={path.w} height={path.h} viewBox={`0 0 ${path.w} ${path.h}`}>
          <path d={path.d} fill="none" stroke={GOLD} strokeWidth="3.4" strokeLinecap="round" strokeDasharray="0.1 10" />
          <circle cx={path.start[0]} cy={path.start[1]} r="6" fill="hsl(28,10%,55%)" />
          <circle cx={path.end[0]} cy={path.end[1]} r="6" fill="hsl(28,10%,55%)" />
        </svg>
      )}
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
              {i < n - 1 && <span aria-hidden="true" className="absolute left-[17px] top-9 bottom-0 border-l-[3px] border-dotted" style={{ borderColor: GOLD }} />}
              <span className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-white ring-2" style={{ boxShadow: "0 0 0 2px " + color }}>
                <span className="h-3.5 w-3.5 rounded-full" style={{ background: color }} />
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

            {/* ---------- desktop: winding flow ---------- */}
            <div className="hidden lg:block">
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, x: right ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6 }}
                  className={`relative flex items-center gap-6 rounded-[80px] py-7 text-white shadow-[0_24px_44px_-20px_rgba(15,23,60,0.75)] ${right ? "ml-auto w-[65%] pl-8 pr-12 flex-row" : "w-[63%] pr-8 pl-12 flex-row-reverse"}`}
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
                  className="absolute top-1/2 z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white"
                  style={{ left: `${ringX}%`, boxShadow: `0 0 0 3px ${color}` }}
                >
                  <span className="h-3 w-3 rounded-full" style={{ background: GOLD }} />
                </span>
              </div>

              {i < n - 1 && <div aria-hidden="true" className="h-24" />}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
