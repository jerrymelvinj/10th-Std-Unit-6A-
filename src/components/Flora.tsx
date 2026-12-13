import React from "react";

/**
 * தாமரை விளக்கு — a lotus that blooms and holds a glowing lamp flame.
 * bloom: 0 (bud) → 1 (fully open). lamp: 0..1 flame intensity.
 */
export const LotusLamp: React.FC<{
  x: number;
  y: number;
  size?: number;
  bloom: number;
  lamp: number;
  t: number;
  id: string;
}> = ({ x, y, size = 1, bloom, lamp, t, id }) => {
  const b = Math.max(0, Math.min(1, bloom));
  const back = [-70, -42, -14, 14, 42, 70];
  const front = [-48, -16, 16, 48];
  const flick = 1 + Math.sin(t * 17 + x) * 0.06 + Math.sin(t * 9.3 + y) * 0.05;
  const petal = (a: number, len: number, w: number, key: string, fill: string) => (
    <path
      key={key}
      transform={`rotate(${a * (0.25 + 0.75 * b)})`}
      d={`M0 0 C ${-w} ${-len * 0.35} ${-w * 0.7} ${-len * 0.8} 0 ${-len} C ${w * 0.7} ${-len * 0.8} ${w} ${-len * 0.35} 0 0 Z`}
      fill={fill}
      stroke="#FFD6E3"
      strokeWidth={1.4}
      strokeOpacity={0.7}
    />
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <defs>
        <linearGradient id={`${id}-pb`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#B0124F" />
          <stop offset="0.6" stopColor="#EC5A8C" />
          <stop offset="1" stopColor="#FFD1E0" />
        </linearGradient>
        <linearGradient id={`${id}-pf`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#D81B60" />
          <stop offset="0.7" stopColor="#F78FB3" />
          <stop offset="1" stopColor="#FFF0F5" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF4C2" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#FFD166" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF9F43" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* halo of light the lamp throws */}
      <circle cx={0} cy={-70} r={170 * lamp * flick} fill={`url(#${id}-glow)`} opacity={lamp} />
      {/* stem */}
      <path d="M0 0 C 4 14 -4 26 1 40" stroke="#2E7D32" strokeWidth={8} fill="none" opacity={0.7} />
      <ellipse cx={0} cy={8} rx={60} ry={12} fill="#2E8B57" opacity={0.85} />
      {back.map((a, i) => petal(a, 92, 34, `b${i}`, `url(#${id}-pb)`))}
      {front.map((a, i) => petal(a * 0.8, 76, 30, `f${i}`, `url(#${id}-pf)`))}
      {petal(0, 70, 26, "c", `url(#${id}-pf)`)}
      {/* seed pod */}
      <ellipse cx={0} cy={-30} rx={20 * b + 6} ry={8 * b + 3} fill="#F9C74F" opacity={b} />
      {/* lamp flame */}
      <g transform={`translate(0 ${-44 - 10 * b}) scale(${lamp * flick})`} opacity={lamp}>
        <path d="M0 -62 C 18 -34 20 -14 0 0 C -20 -14 -18 -34 0 -62 Z" fill="#FFB703" />
        <path d="M0 -44 C 10 -28 11 -14 0 -4 C -11 -14 -10 -28 0 -44 Z" fill="#FFF3B0" />
      </g>
    </g>
  );
};

/**
 * குவளை — a blue water-lily whose centre is an eye that opens in wonder.
 * open: 0..1 petal + eyelid opening. look: pupil offset (-1..1).
 */
export const KuvalaiEye: React.FC<{
  x: number;
  y: number;
  size?: number;
  open: number;
  lookX: number;
  lookY: number;
  blink?: number;
  id: string;
}> = ({ x, y, size = 1, open, lookX, lookY, blink = 1, id }) => {
  const o = Math.max(0, Math.min(1, open));
  const petals = 10;
  const lid = Math.max(0.04, o * blink);
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <defs>
        <linearGradient id={`${id}-p`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#1E2A8A" />
          <stop offset="0.55" stopColor="#4C6EF5" />
          <stop offset="1" stopColor="#C5D3FF" />
        </linearGradient>
        <radialGradient id={`${id}-iris`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#0B1340" />
          <stop offset="0.35" stopColor="#2B4AC8" />
          <stop offset="0.8" stopColor="#7FB2FF" />
          <stop offset="1" stopColor="#1C2E7A" />
        </radialGradient>
        <clipPath id={`${id}-eye`}>
          <path d={`M-46 0 Q 0 ${-40 * lid} 46 0 Q 0 ${40 * lid} -46 0 Z`} />
        </clipPath>
      </defs>
      {/* outer petals flatten outward as the flower opens */}
      <g transform="scale(1 0.62)">
        {new Array(petals).fill(0).map((_, i) => {
          const a = (360 / petals) * i + 18;
          const len = 70 + 50 * o;
          return (
            <path
              key={i}
              transform={`rotate(${a})`}
              d={`M0 0 C -22 ${-len * 0.4} -12 ${-len * 0.85} 0 ${-len} C 12 ${-len * 0.85} 22 ${-len * 0.4} 0 0 Z`}
              fill={`url(#${id}-p)`}
              stroke="#DDE6FF"
              strokeWidth={1.2}
              strokeOpacity={0.5}
            />
          );
        })}
      </g>
      {/* upright inner petals (the "eyelashes") */}
      {[-50, -28, -8, 12, 32, 52].map((a, i) => (
        <path
          key={i}
          transform={`rotate(${a * (0.3 + 0.7 * o)})`}
          d="M0 -6 C -14 -40 -8 -78 0 -96 C 8 -78 14 -40 0 -6 Z"
          fill={`url(#${id}-p)`}
          opacity={0.92}
        />
      ))}
      {/* the eye */}
      <path d={`M-50 0 Q 0 ${-46 * lid} 50 0 Q 0 ${46 * lid} -50 0 Z`} fill="#F4F7FF" stroke="#0E1A5C" strokeWidth={3} />
      <g clipPath={`url(#${id}-eye)`}>
        <circle cx={lookX * 14} cy={lookY * 8} r={20} fill={`url(#${id}-iris)`} />
        <circle cx={lookX * 14} cy={lookY * 8} r={8} fill="#050A24" />
        <circle cx={lookX * 14 + 6} cy={lookY * 8 - 6} r={4} fill="#FFFFFF" />
      </g>
    </g>
  );
};
