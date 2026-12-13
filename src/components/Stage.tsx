import React from "react";
import { random } from "remotion";

/**
 * எழினி — curtains woven from clear rippling waves (தெண்டிரை).
 * open: 0 (closed) → 1 (fully parted).
 */
export const WaveCurtain: React.FC<{ open: number; t: number }> = ({ open, t }) => {
  const o = Math.max(0, Math.min(1, open));
  const half = (side: -1 | 1) => {
    const shift = side * o * 900;
    const rows = 16;
    const paths: React.ReactNode[] = [];
    for (let r = 0; r < rows; r++) {
      const y0 = 60 + r * 64;
      let d = `M0 ${y0}`;
      for (let x = 0; x <= 980; x += 20) {
        const yy = y0 + Math.sin(x * 0.02 + t * 2.4 + r * 0.8) * (10 + 8 * o) + Math.sin(x * 0.05 - t * 3) * 3;
        d += ` L${x} ${yy}`;
      }
      d += ` L980 ${y0 + 80} L0 ${y0 + 80} Z`;
      paths.push(
        <path key={r} d={d} fill={r % 2 ? "#2A9D8F" : "#48CAE4"} opacity={0.42} />,
      );
      // foam crest
      let c = "";
      for (let x = 0; x <= 980; x += 20) {
        const yy = y0 + Math.sin(x * 0.02 + t * 2.4 + r * 0.8) * (10 + 8 * o) + Math.sin(x * 0.05 - t * 3) * 3;
        c += `${x === 0 ? "M" : "L"}${x} ${yy} `;
      }
      paths.push(<path key={`c${r}`} d={c} stroke="#E0FBFC" strokeWidth={3} fill="none" opacity={0.55} />);
    }
    // the inner edge drapes in a soft curve as it parts
    const edgeX = side === -1 ? 980 : 0;
    return (
      <g transform={`translate(${side === -1 ? -20 + shift : 960 + shift} 0)`}>
        <defs>
          <linearGradient id={`curt${side}`} x1={side === -1 ? 0 : 1} y1="0" x2={side === -1 ? 1 : 0} y2="0">
            <stop offset="0" stopColor="#0B4F6C" />
            <stop offset="1" stopColor="#1B98A6" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={980} height={1080} fill={`url(#curt${side})`} opacity={0.92} />
        {paths}
        <rect x={side === -1 ? 950 : 0} y={0} width={30} height={1080} fill="#FFD166" opacity={0.65} />
        <rect x={edgeX - 2} y={0} width={4} height={1080} fill="#FFF3C4" />
      </g>
    );
  };
  return (
    <g>
      {half(-1)}
      {half(1)}
    </g>
  );
};

/** Gold proscenium valance with temple-bell fringe. */
export const Proscenium: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="valance" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5A0E24" />
        <stop offset="1" stopColor="#8E1B3A" />
      </linearGradient>
    </defs>
    <path d="M0 0 H1920 V92 C 1600 140 1300 110 960 150 C 620 110 320 140 0 92 Z" fill="url(#valance)" />
    <path d="M0 92 C 320 140 620 110 960 150 C 1300 110 1600 140 1920 92" stroke="#FFD166" strokeWidth={6} fill="none" />
    {new Array(25).fill(0).map((_, i) => {
      const x = 40 + i * 77;
      const yy = 92 + Math.sin((x / 1920) * Math.PI) * 50 + 6;
      const sw = Math.sin(t * 3 + i) * 5;
      return (
        <g key={i} transform={`translate(${x} ${yy}) rotate(${sw})`}>
          <line x1={0} y1={0} x2={0} y2={18} stroke="#E9C46A" strokeWidth={2} />
          <path d="M-8 18 C -8 8 8 8 8 18 L10 30 L-10 30 Z" fill="#E9A23B" />
          <circle cx={0} cy={32} r={3} fill="#FFE8A3" />
        </g>
      );
    })}
    <rect x={0} y={0} width={70} height={1080} fill="#4A0B1E" />
    <rect x={1850} y={0} width={70} height={1080} fill="#4A0B1E" />
    <rect x={66} y={0} width={6} height={1080} fill="#E9C46A" />
    <rect x={1848} y={0} width={6} height={1080} fill="#E9C46A" />
  </g>
);

/**
 * மருதம் — the Marutham landscape personified as a queen seated on a throne of
 * paddy sheaves, holding a lotus. Stylised silhouette in emerald & gold.
 */
export const MaruthamQueen: React.FC<{ x: number; y: number; s?: number; glow: number; t: number }> = ({
  x,
  y,
  s = 1,
  glow,
  t,
}) => {
  const breathe = Math.sin(t * 1.6) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF4C2" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#FFD166" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FFD166" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sari" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2FB36B" />
          <stop offset="0.6" stopColor="#1B7F4B" />
          <stop offset="1" stopColor="#0B4D2C" />
        </linearGradient>
        <linearGradient id="throne" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset="0.5" stopColor="#E9A23B" />
          <stop offset="1" stopColor="#9A5B13" />
        </linearGradient>
      </defs>
      {/* halo + rays */}
      <g transform="translate(0 -250)" opacity={0.5 + glow * 0.5}>
        <g transform={`rotate(${t * 8})`}>
          {new Array(24).fill(0).map((_, i) => (
            <path key={i} d="M-6 -150 L0 -260 L6 -150 Z" fill="#FFE8A3" transform={`rotate(${i * 15})`} opacity={0.7} />
          ))}
        </g>
        <circle r={260} fill="url(#halo)" />
        <circle r={130} fill="none" stroke="#FFD166" strokeWidth={5} />
        <circle r={142} fill="none" stroke="#FFD166" strokeWidth={2} strokeDasharray="6 10" />
      </g>
      {/* throne back */}
      <path d="M-200 80 L-200 -260 C -200 -420 200 -420 200 -260 L200 80 Z" fill="url(#throne)" />
      <path d="M-170 70 L-170 -250 C -170 -380 170 -380 170 -250 L170 70 Z" fill="#7A1730" />
      {/* lotus motif on throne back */}
      {[-40, -20, 0, 20, 40].map((a, i) => (
        <path key={i} transform={`translate(0 -300) rotate(${a})`} d="M0 0 C -14 -24 -8 -48 0 -60 C 8 -48 14 -24 0 0 Z" fill="#F78FB3" opacity={0.85} />
      ))}
      {/* paddy sheaves flanking the throne */}
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${side * 250} 90)`}>
          {new Array(9).fill(0).map((_, i) => {
            const a = (i - 4) * 7 + Math.sin(t * 1.5 + i) * 2;
            return (
              <g key={i} transform={`rotate(${a})`}>
                <line x1={0} y1={0} x2={0} y2={-300} stroke="#C9A227" strokeWidth={4} />
                {new Array(7).fill(0).map((__, k) => (
                  <ellipse key={k} cx={k % 2 ? 6 : -6} cy={-200 - k * 14} rx={5} ry={9} fill="#F2C94C" />
                ))}
              </g>
            );
          })}
          <rect x={-26} y={-60} width={52} height={14} rx={6} fill="#8D5524" />
        </g>
      ))}
      {/* seat */}
      <rect x={-230} y={60} width={460} height={70} rx={18} fill="url(#throne)" />
      <rect x={-230} y={60} width={460} height={12} fill="#FFF0B8" opacity={0.6} />

      <g transform={`translate(0 ${breathe})`}>
        {/* lap / seated drape */}
        <path d="M-150 70 C -150 10 -90 -30 0 -30 C 90 -30 150 10 150 70 C 100 92 -100 92 -150 70 Z" fill="url(#sari)" />
        <path d="M-150 70 C -100 92 100 92 150 70" stroke="#FFD166" strokeWidth={8} fill="none" />
        {/* torso */}
        <path d="M-70 -30 C -80 -110 -60 -170 -30 -190 L30 -190 C 60 -170 80 -110 70 -30 Z" fill="url(#sari)" />
        {/* pallu across the shoulder */}
        <path d="M-40 -190 C 0 -150 40 -100 76 -30 L 56 -30 C 30 -90 -4 -140 -50 -178 Z" fill="#FFD166" opacity={0.9} />
        {/* arms */}
        <path d="M-70 -160 C -110 -120 -120 -60 -80 -20" stroke="#8D5524" strokeWidth={22} strokeLinecap="round" fill="none" />
        <path d="M70 -160 C 110 -130 120 -90 90 -70" stroke="#8D5524" strokeWidth={22} strokeLinecap="round" fill="none" />
        {/* bangles */}
        <circle cx={-82} cy={-28} r={12} fill="none" stroke="#FFD166" strokeWidth={5} />
        <circle cx={94} cy={-74} r={12} fill="none" stroke="#FFD166" strokeWidth={5} />
        {/* lotus held up */}
        <g transform="translate(96 -96)">
          {[-50, -25, 0, 25, 50].map((a, i) => (
            <path key={i} transform={`rotate(${a})`} d="M0 0 C -12 -18 -8 -38 0 -46 C 8 -38 12 -18 0 0 Z" fill="#F06292" stroke="#FFD6E3" strokeWidth={1} />
          ))}
        </g>
        {/* neck + head */}
        <rect x={-14} y={-222} width={28} height={40} fill="#8D5524" />
        <path d="M-40 -196 Q 0 -170 40 -196" stroke="#FFD166" strokeWidth={6} fill="none" />
        <circle cx={0} cy={-196} r={6} fill="#E63946" />
        <ellipse cx={0} cy={-262} rx={42} ry={50} fill="#8D5524" />
        {/* hair */}
        <path d="M-44 -270 C -44 -320 44 -320 44 -270 C 34 -296 -34 -296 -44 -270 Z" fill="#1B1010" />
        <circle cx={-46} cy={-238} r={18} fill="#1B1010" />
        {/* serene face */}
        <path d="M-22 -262 Q -14 -256 -6 -262" stroke="#2B1308" strokeWidth={3} fill="none" />
        <path d="M6 -262 Q 14 -256 22 -262" stroke="#2B1308" strokeWidth={3} fill="none" />
        <path d="M-9 -234 Q 0 -228 9 -234" stroke="#7A1E1E" strokeWidth={3} fill="none" />
        <circle cx={0} cy={-280} r={4} fill="#E63946" />
        <circle cx={-42} cy={-250} r={5} fill="#FFD166" />
        <circle cx={42} cy={-250} r={5} fill="#FFD166" />
        {/* kiritam crown */}
        <path d="M-44 -300 L-36 -360 L-18 -330 L0 -392 L18 -330 L36 -360 L44 -300 Z" fill="url(#throne)" stroke="#9A5B13" strokeWidth={2} />
        <rect x={-46} y={-306} width={92} height={14} rx={4} fill="#FFD166" />
        <circle cx={0} cy={-344} r={7} fill="#E63946" />
        <circle cx={-26} cy={-318} r={4} fill="#2FB36B" />
        <circle cx={26} cy={-318} r={4} fill="#2FB36B" />
      </g>
    </g>
  );
};

/**
 * மகர யாழ் — harp whose neck ends in a makara head; strings shimmer as bees hum.
 */
export const MakaraYazh: React.FC<{ x: number; y: number; s?: number; t: number; play: number }> = ({
  x,
  y,
  s = 1,
  t,
  play,
}) => {
  const strings = 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id="yazh" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D08C3E" />
          <stop offset="1" stopColor="#6B3410" />
        </linearGradient>
      </defs>
      {/* boat-shaped resonator */}
      <path d="M-150 40 C -120 120 120 120 170 30 C 100 60 -80 64 -150 40 Z" fill="url(#yazh)" stroke="#FFD166" strokeWidth={3} />
      <path d="M-120 60 C -60 86 60 86 130 56" stroke="#FFD166" strokeWidth={2} fill="none" opacity={0.6} />
      {/* curved neck rising from the right of the resonator */}
      <path d="M150 40 C 190 -80 150 -260 40 -330 C 20 -342 -10 -330 -4 -306 C 90 -250 130 -110 120 40 Z" fill="url(#yazh)" stroke="#FFD166" strokeWidth={3} />
      {/* makara head */}
      <g transform="translate(10 -326)">
        <path d="M0 0 C -40 -30 -110 -26 -150 6 C -120 6 -100 14 -90 26 C -60 14 -30 16 0 24 Z" fill="url(#yazh)" stroke="#FFD166" strokeWidth={3} />
        <path d="M-150 6 C -170 -10 -176 -36 -158 -46 C -150 -30 -146 -18 -140 -8" fill="none" stroke="#FFD166" strokeWidth={4} />
        <circle cx={-50} cy={-6} r={8} fill="#FFF3C4" />
        <circle cx={-50} cy={-6} r={4} fill="#3A1A05" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${-20 + i * 14} -14 l6 -18 l6 18`} fill="#FFD166" />
        ))}
      </g>
      {/* strings: from neck down to resonator, vibrating */}
      {new Array(strings).fill(0).map((_, i) => {
        const k = i / (strings - 1);
        const topX = 26 + k * 100;
        const topY = -300 + k * 200 + k * k * 60;
        const botX = -110 + k * 250;
        const botY = 56;
        const amp = play * (6 - k * 2) * Math.sin(t * 40 + i * 1.7);
        const mx = (topX + botX) / 2 + amp;
        const my = (topY + botY) / 2;
        return (
          <path
            key={i}
            d={`M${topX} ${topY} Q ${mx} ${my} ${botX} ${botY}`}
            stroke="#FFF1C1"
            strokeWidth={2}
            fill="none"
            opacity={0.85}
          />
        );
      })}
    </g>
  );
};

/** Honey bees (வண்டு) that orbit and leave musical notes behind. */
export const Bees: React.FC<{ t: number; cx: number; cy: number; count?: number; spread?: number; showNotes?: boolean }> = ({
  t,
  cx,
  cy,
  count = 8,
  spread = 1,
  showNotes = true,
}) => (
  <g>
    {new Array(count).fill(0).map((_, i) => {
      const sp = 0.6 + random(`bs${i}`) * 0.6;
      const ph = random(`bp${i}`) * Math.PI * 2;
      const rx = (220 + random(`brx${i}`) * 380) * spread;
      const ry = (90 + random(`bry${i}`) * 160) * spread;
      const a = t * sp + ph;
      const x = cx + Math.cos(a) * rx;
      const y = cy + Math.sin(a * 2) * ry * 0.6;
      const dir = -Math.sin(a) >= 0 ? 1 : -1;
      const wing = Math.sin(t * 60 + i) > 0 ? 1 : 0.4;
      return (
        <g key={i}>
          {showNotes &&
            [0.35, 0.7].map((lag, k) => {
              const la = a - lag;
              const nx = cx + Math.cos(la) * rx;
              const ny = cy + Math.sin(la * 2) * ry * 0.6 - lag * 40;
              return (
                <text key={k} x={nx} y={ny} fontSize={28 - k * 6} fill="#FFE08A" opacity={0.75 - k * 0.3} fontFamily="serif">
                  {k ? "♫" : "♪"}
                </text>
              );
            })}
          <g transform={`translate(${x} ${y}) scale(${dir} 1)`}>
            <ellipse cx={-2} cy={-10} rx={9} ry={14 * wing} fill="#EAF6FF" opacity={0.7} transform="rotate(-30)" />
            <ellipse cx={0} cy={0} rx={15} ry={10} fill="#F9C74F" />
            <rect x={-6} y={-10} width={4} height={20} fill="#2B1B0E" />
            <rect x={2} y={-10} width={4} height={20} fill="#2B1B0E" />
            <circle cx={14} cy={-1} r={6} fill="#2B1B0E" />
          </g>
        </g>
      );
    })}
  </g>
);
