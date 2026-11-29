import hall from "@/data/hallButterflies.json";

/**
 * The Explore hero picture: a still illustration of a grand arched hall with butterflies (navy, gold and ivory)
 * resting where flowers would be. Each butterfly flaps its wings a very little, out of step with the others.
 * The picture and the butterflies share one SVG, so they stay aligned at every screen size.
 */
const IMAGE = "/images/explore-room.webp";

// wing shapes, body at the origin; the right wing is the left one mirrored
const FORE = "M0,-3 C-9,-34 -52,-54 -64,-26 C-68,-8 -42,6 0,5 Z";
const HIND = "M0,5 C-30,8 -56,30 -42,48 C-31,58 -8,34 0,16 Z";

const CSS = `
.bh-w{animation-name:bh-flap;animation-timing-function:ease-in-out;animation-iteration-count:infinite}
@keyframes bh-flap{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.82)}}
@media (prefers-reduced-motion: reduce){.bh-w{animation:none}}
`;

type Item = { x: number; y: number; r: number; c: string; rot: number; delay: number; dur: number };

function Wings({ fill }: { fill: string }) {
  return (
    <>
      <path d={HIND} fill={fill} stroke="#0a1030" strokeOpacity="0.35" strokeWidth="1.4" />
      <path d={FORE} fill={fill} stroke="#0a1030" strokeOpacity="0.35" strokeWidth="1.4" />
      <path d="M-14,-6 C-26,-16 -42,-22 -52,-20" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="-44" cy="-22" r="3.6" fill="#E8CF98" opacity="0.9" />
      <circle cx="-30" cy="26" r="3" fill="#E8CF98" opacity="0.8" />
    </>
  );
}

export default function ButterflyHall() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 2400 1200"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <style>{CSS}</style>
      <defs>
        {hall.defs.map((d) => (
          <radialGradient key={d.id} id={`bh${d.id}`} cx="0.45" cy="0.38" r="0.8">
            <stop offset="0" stopColor={d.lo} />
            <stop offset="0.55" stopColor={d.mid} />
            <stop offset="1" stopColor={d.hi} />
          </radialGradient>
        ))}
      </defs>
      <image href={IMAGE} x="0" y="0" width="2400" height="1200" preserveAspectRatio="xMidYMid slice" />
      {(hall.items as Item[]).map((b, i) => {
        const s = (b.r * 2.7) / 128;
        const fill = `url(#bh${b.c})`;
        const anim = { animationDuration: `${b.dur}s`, animationDelay: `-${b.delay}s` } as const;
        return (
          <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(${s})`}>
            <g className="bh-w" style={anim}><Wings fill={fill} /></g>
            <g className="bh-w" style={anim}><g transform="scale(-1 1)"><Wings fill={fill} /></g></g>
            <ellipse cx="0" cy="6" rx="4.2" ry="26" fill="#10183a" />
            <path d="M-1,-18 C-6,-34 -12,-40 -17,-42 M1,-18 C6,-34 12,-40 17,-42" fill="none" stroke="#10183a" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
  );
}
