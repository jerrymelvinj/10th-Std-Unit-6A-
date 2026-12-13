import React from "react";
import { random } from "remotion";

/** Puffy monsoon cloud. pulse 0..1 swells it like a drum skin. */
export const Cloud: React.FC<{
  x: number;
  y: number;
  s?: number;
  pulse?: number;
  id: string;
  dark?: boolean;
}> = ({ x, y, s = 1, pulse = 0, id, dark = true }) => {
  const puffs: [number, number, number][] = [
    [-170, 20, 80],
    [-90, -30, 110],
    [20, -60, 130],
    [130, -20, 105],
    [210, 25, 75],
    [-40, 40, 95],
    [90, 45, 90],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + pulse * 0.05)})`}>
      <defs>
        <radialGradient id={`${id}-c`} cx="0.45" cy="0.3" r="0.8">
          <stop offset="0" stopColor={dark ? "#8C9BB5" : "#FFFFFF"} />
          <stop offset="0.6" stopColor={dark ? "#4A5875" : "#E3ECF5"} />
          <stop offset="1" stopColor={dark ? "#252F45" : "#B7C6D8"} />
        </radialGradient>
      </defs>
      {puffs.map(([px, py, r], i) => (
        <circle key={`h${i}`} cx={px} cy={py - 4} r={r + 4} fill="#DCE6FF" opacity={0.18 + pulse * 0.25} />
      ))}
      {puffs.map(([px, py, r], i) => (
        <circle key={i} cx={px} cy={py} r={r} fill={`url(#${id}-c)`} />
      ))}
      <rect x={-200} y={40} width={420} height={70} rx={35} fill={`url(#${id}-c)`} />
    </g>
  );
};

/** முழவு — barrel drum (mridangam) that glows on each beat. */
export const Drum: React.FC<{ x: number; y: number; s?: number; hit: number; t: number }> = ({
  x,
  y,
  s = 1,
  hit,
  t,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 2) * 2})`}>
    {/* shock rings */}
    {[0, 1, 2].map((i) => {
      const ph = ((t * 1.4 + i / 3) % 1 + 1) % 1;
      return (
        <ellipse
          key={i}
          cx={0}
          cy={0}
          rx={160 + ph * 380}
          ry={(160 + ph * 380) * 0.45}
          fill="none"
          stroke="#FFD166"
          strokeWidth={4 - ph * 3}
          opacity={(1 - ph) * (0.25 + hit * 0.6)}
        />
      );
    })}
    <defs>
      <linearGradient id="drum-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#B5651D" />
        <stop offset="0.5" stopColor="#7B3F12" />
        <stop offset="1" stopColor="#4A2308" />
      </linearGradient>
    </defs>
    <path d="M-150 -55 C -60 -95 60 -95 150 -55 L150 55 C 60 95 -60 95 -150 55 Z" fill="url(#drum-body)" />
    {/* lacing straps */}
    {new Array(14).fill(0).map((_, i) => {
      const xx = -140 + i * 21.5;
      return <line key={i} x1={xx} y1={-58 - Math.cos((xx / 150) * 1.3) * 22} x2={xx + 10} y2={58 + Math.cos((xx / 150) * 1.3) * 22} stroke="#F2D39B" strokeWidth={3} opacity={0.7} />;
    })}
    <rect x={-150} y={-10} width={300} height={20} fill="#E9C46A" opacity={0.85} />
    <ellipse cx={-150} cy={0} rx={22} ry={56} fill="#F3E2C0" stroke="#5A2E0C" strokeWidth={4} />
    <ellipse cx={150} cy={0} rx={24} ry={58} fill="#F3E2C0" stroke="#5A2E0C" strokeWidth={4} />
    <ellipse cx={150} cy={0} rx={11} ry={26} fill="#2B2B2B" />
    {/* glow on hit */}
    <ellipse cx={0} cy={0} rx={190} ry={110} fill="#FFD166" opacity={hit * 0.35} />
  </g>
);

/** Slanting monsoon rain. */
export const Rain: React.FC<{ t: number; count?: number; intensity?: number }> = ({ t, count = 160, intensity = 1 }) => (
  <g stroke="#CFE3FF" strokeWidth={2} strokeLinecap="round" opacity={0.45 * intensity}>
    {new Array(count).fill(0).map((_, i) => {
      const bx = random(`rx${i}`) * 2200 - 140;
      const sp = 900 + random(`rs${i}`) * 700;
      const y = ((random(`ry${i}`) * 1200 + t * sp) % 1200) - 100;
      const x = bx - y * 0.18;
      const len = 26 + random(`rl${i}`) * 28;
      return <line key={i} x1={x} y1={y} x2={x - len * 0.18} y2={y + len} />;
    })}
  </g>
);

export const Lightning: React.FC<{ x: number; flash: number }> = ({ x, flash }) =>
  flash <= 0.01 ? null : (
    <g opacity={flash}>
      <rect width={1920} height={1080} fill="#E8F0FF" opacity={0.25} />
      <path
        d={`M${x} 120 L${x - 40} 260 L${x + 10} 260 L${x - 50} 430 L${x + 60} 230 L${x + 8} 230 L${x + 40} 120 Z`}
        fill="#FFFBE0"
      />
    </g>
  );
