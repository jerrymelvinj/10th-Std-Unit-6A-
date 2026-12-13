import React from "react";
import { random } from "remotion";

/**
 * Marutham backdrop: golden sky, emerald hills, terraced paddy rows that sway
 * in the breeze, coconut palms on the sides.
 */
export const Sky: React.FC<{
  t: number;
  mood?: "golden" | "grove" | "monsoon" | "stage";
  sunX?: number;
  sunY?: number;
}> = ({ t, mood = "golden", sunX = 1460, sunY = 330 }) => {
  const palettes = {
    golden: ["#0E4A3A", "#2F7A55", "#E9B95A", "#FFE3A3"],
    grove: ["#06291F", "#14513A", "#6FA35A", "#F3D58A"],
    monsoon: ["#121C2B", "#24364A", "#3E5D63", "#8FB3A0"],
    stage: ["#1A0F2E", "#3B1F4A", "#9A5A3C", "#F2C26B"],
  } as const;
  const p = palettes[mood];
  const id = `sky-${mood}`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p[0]} />
          <stop offset="0.45" stopColor={p[1]} />
          <stop offset="0.78" stopColor={p[2]} />
          <stop offset="1" stopColor={p[3]} />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF6D5" stopOpacity="1" />
          <stop offset="0.25" stopColor="#FFD166" stopOpacity="0.85" />
          <stop offset="1" stopColor="#FFD166" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#${id})`} />
      {mood !== "monsoon" && (
        <g>
          {/* slow rotating sun rays */}
          <g transform={`translate(${sunX} ${sunY}) rotate(${t * 4})`} opacity={0.22}>
            {new Array(18).fill(0).map((_, i) => (
              <path
                key={i}
                d="M0 0 L-28 -900 L28 -900 Z"
                fill="#FFE8A3"
                transform={`rotate(${i * 20})`}
              />
            ))}
          </g>
          <circle cx={sunX} cy={sunY} r={260} fill={`url(#${id}-sun)`} />
          <circle cx={sunX} cy={sunY} r={70} fill="#FFF3C4" />
        </g>
      )}
    </g>
  );
};

export const Hills: React.FC<{ t: number; dark?: boolean }> = ({ t, dark }) => {
  const c1 = dark ? "#163A33" : "#3B7A4E";
  const c2 = dark ? "#0F2B25" : "#2A6340";
  const drift = Math.sin(t * 0.2) * 6;
  return (
    <g>
      <path
        d={`M0 600 C 240 ${520 + drift} 420 540 640 560 C 880 585 1040 500 1300 520 C 1540 540 1720 590 1920 560 L1920 1080 L0 1080 Z`}
        fill={c1}
        opacity={0.85}
      />
      <path
        d={`M0 650 C 300 600 520 640 760 630 C 1020 620 1260 ${600 - drift} 1500 620 C 1700 640 1820 630 1920 640 L1920 1080 L0 1080 Z`}
        fill={c2}
      />
    </g>
  );
};

/** Terraced paddy rows with individually swaying blades. */
export const PaddyFields: React.FC<{ t: number; top?: number; dark?: boolean }> = ({
  t,
  top = 640,
  dark,
}) => {
  const rows = 7;
  const bands: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const y = top + Math.pow(r / rows, 1.35) * (1080 - top) + 10;
    const depth = r / (rows - 1);
    const bladeH = 14 + depth * 46;
    const step = 16 + depth * 26;
    const light = dark
      ? ["#1F4F35", "#2B6B43", "#3C8A4F"][r % 3]
      : ["#7DB343", "#9CCC4C", "#6FA73C"][r % 3];
    const bladeColor = dark ? "#4E9A5C" : r % 2 ? "#C5E36A" : "#A8D45A";
    let d = "";
    for (let x = -20; x < 1940; x += step) {
      const jitter = random(`b${r}-${x}`) * step * 0.6;
      const bx = x + jitter;
      const sway =
        Math.sin(t * 1.6 + bx * 0.012 + r * 0.7) * (4 + depth * 10) +
        Math.sin(t * 0.7 + bx * 0.004) * (3 + depth * 6);
      const h = bladeH * (0.8 + random(`h${r}-${x}`) * 0.4);
      d += `M${bx - 3} ${y} Q${bx + sway * 0.4} ${y - h * 0.55} ${bx + sway} ${y - h} Q${bx + sway * 0.4 + 2} ${y - h * 0.5} ${bx + 3} ${y} Z `;
      // grain tip
      if (!dark && depth > 0.45 && random(`g${r}-${x}`) > 0.55) {
        d += `M${bx + sway - 2} ${y - h} a2.5 4 0 1 0 5 0 a2.5 4 0 1 0 -5 0 `;
      }
    }
    bands.push(
      <g key={r}>
        <rect x={0} y={y} width={1920} height={1080 - y} fill={light} />
        <rect x={0} y={y} width={1920} height={3 + depth * 4} fill="#FFE9A8" opacity={dark ? 0.08 : 0.28} />
        <path d={d} fill={bladeColor} opacity={0.95} />
      </g>,
    );
  }
  return <g>{bands}</g>;
};

export const Palm: React.FC<{ x: number; y: number; s?: number; t: number; flip?: boolean; color?: string }> = ({
  x,
  y,
  s = 1,
  t,
  flip,
  color = "#0B2E22",
}) => {
  const sway = Math.sin(t * 0.9 + x) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0 C 10 -120 30 -240 60 -360 L 72 -356 C 46 -240 26 -120 16 0 Z" fill={color} />
      <g transform={`translate(66 -360) rotate(${sway})`}>
        {[-150, -115, -80, -45, -10, 25, 60, 200, 160].map((a, i) => (
          <path
            key={i}
            transform={`rotate(${a})`}
            d="M0 0 C 50 -18 110 -10 170 30 C 110 6 55 4 0 8 Z"
            fill={color}
          />
        ))}
        <circle cx={0} cy={8} r={10} fill={color} />
      </g>
    </g>
  );
};

/** Floating golden pollen / fireflies. */
export const Pollen: React.FC<{ t: number; count?: number; color?: string; seed?: string }> = ({
  t,
  count = 40,
  color = "#FFE08A",
  seed = "p",
}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const bx = random(`${seed}x${i}`) * 1920;
      const by = random(`${seed}y${i}`) * 1080;
      const sp = 8 + random(`${seed}s${i}`) * 22;
      const x = bx + Math.sin(t * 0.6 + i) * 40;
      const y = ((by - t * sp) % 1080 + 1080) % 1080;
      const r = 1.5 + random(`${seed}r${i}`) * 3;
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + i * 1.7));
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={tw * 0.8} />;
    })}
  </g>
);

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.65 }) => (
  <g>
    <defs>
      <radialGradient id="vig" cx="0.5" cy="0.45" r="0.75">
        <stop offset="0.55" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity={strength} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#vig)" />
  </g>
);

export const Pond: React.FC<{ t: number; cx?: number; cy?: number; rx?: number; ry?: number; dark?: boolean }> = ({
  t,
  cx = 960,
  cy = 820,
  rx = 900,
  ry = 210,
  dark,
}) => (
  <g>
    <defs>
      <radialGradient id={`pond-${dark ? "d" : "l"}`} cx="0.5" cy="0.35" r="0.7">
        <stop offset="0" stopColor={dark ? "#3E6E7A" : "#7FD1C7"} />
        <stop offset="0.6" stopColor={dark ? "#1D3F4A" : "#2A9D8F"} />
        <stop offset="1" stopColor={dark ? "#0E222B" : "#145C63"} />
      </radialGradient>
    </defs>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#pond-${dark ? "d" : "l"})`} />
    <ellipse cx={cx} cy={cy - ry + 12} rx={rx * 0.96} ry={14} fill="#FFFFFF" opacity={0.08} />
    {new Array(9).fill(0).map((_, i) => {
      const phase = ((t * 0.35 + i / 9) % 1 + 1) % 1;
      return (
        <ellipse
          key={i}
          cx={cx + Math.sin(i * 2.1) * rx * 0.5}
          cy={cy + Math.cos(i * 1.3) * ry * 0.4}
          rx={20 + phase * 140}
          ry={(20 + phase * 140) * 0.22}
          fill="none"
          stroke="#E8FFF8"
          strokeWidth={2}
          opacity={(1 - phase) * 0.35}
        />
      );
    })}
    {/* sun glints */}
    {new Array(24).fill(0).map((_, i) => {
      const gx = cx - rx * 0.8 + random(`gl${i}`) * rx * 1.6;
      const gy = cy - ry * 0.6 + random(`gy${i}`) * ry * 1.2;
      const o = Math.max(0, Math.sin(t * 3 + i * 2.3));
      return <rect key={i} x={gx} y={gy} width={26} height={3} rx={1.5} fill="#FFF5CC" opacity={o * 0.5} />;
    })}
  </g>
);

export const LilyPad: React.FC<{ x: number; y: number; r: number; rot?: number; t: number }> = ({ x, y, r, rot = 0, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.4 + x) * 2}) scale(1 0.38) rotate(${rot})`}>
    <path d={`M0 0 L${r} -8 A${r} ${r} 0 1 1 ${r} 8 Z`} fill="#2E8B57" />
    <path d={`M0 0 L${r} -8 A${r} ${r} 0 1 1 ${r} 8 Z`} fill="none" stroke="#7CCB8C" strokeWidth={3} opacity={0.6} />
    {[30, 90, 150, 210, 270, 330].map((a) => (
      <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * r * 0.85} y2={Math.sin((a * Math.PI) / 180) * r * 0.85} stroke="#5FB574" strokeWidth={2} opacity={0.5} />
    ))}
  </g>
);
