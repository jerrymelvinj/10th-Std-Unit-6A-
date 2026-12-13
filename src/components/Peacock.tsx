import React from "react";

/**
 * Dancing peacock (facing right). fan: 0 (folded) → 1 (full display).
 * beat: 0..1 pulse that makes the train shimmer and the body bob.
 */
export const Peacock: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  fan: number;
  t: number;
  beat?: number;
  id: string;
}> = ({ x, y, scale = 1, flip, fan, t, beat = 0, id }) => {
  const f = Math.max(0, Math.min(1, fan));
  const bob = Math.sin(t * Math.PI * 2 * 1.05) * 8 + beat * 6;
  const sway = Math.sin(t * Math.PI * 1.05) * 4;
  const feathers = 23;
  const spread = 12 + 78 * f; // half-angle in degrees
  const R = 150 + 160 * f;
  const step = Math.sin(t * Math.PI * 2 * 1.05);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3FA7FF" />
          <stop offset="0.5" stopColor="#1559C9" />
          <stop offset="1" stopColor="#0A2E7A" />
        </linearGradient>
        <radialGradient id={`${id}-eye`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#081A4D" />
          <stop offset="0.35" stopColor="#1C6DD0" />
          <stop offset="0.55" stopColor="#3FC1A0" />
          <stop offset="0.75" stopColor="#E9C46A" />
          <stop offset="1" stopColor="#2A7D3E" />
        </radialGradient>
      </defs>
      {/* legs */}
      <g stroke="#8D6E63" strokeWidth={5} strokeLinecap="round" fill="none">
        <path d={`M-8 40 L${-14 + step * 8} 96 L${-2 + step * 8} 100`} />
        <path d={`M10 40 L${16 - step * 8} ${96 - Math.max(0, step) * 10} L${28 - step * 8} ${100 - Math.max(0, step) * 10}`} />
      </g>
      <g transform={`translate(0 ${bob}) rotate(${sway})`}>
        {/* train / fan behind the body, pivot at the rump */}
        <g transform="translate(-30 10)">
          {new Array(feathers).fill(0).map((_, i) => {
            const k = i / (feathers - 1);
            const a = -spread + 2 * spread * k + Math.sin(t * 9 + i) * (1.2 + beat * 2.5);
            const r = R * (0.88 + 0.12 * Math.sin(k * Math.PI));
            return (
              <g key={i} transform={`rotate(${a - 12})`}>
                <path d={`M0 0 L0 ${-r}`} stroke="#5D8C3A" strokeWidth={3} />
                <path
                  d={`M0 ${-r * 0.35} C -26 ${-r * 0.6} -30 ${-r * 0.95} 0 ${-r - 26} C 30 ${-r * 0.95} 26 ${-r * 0.6} 0 ${-r * 0.35} Z`}
                  fill="#2F8F4E"
                  opacity={0.75}
                />
                <ellipse cx={0} cy={-r + 4} rx={20} ry={26} fill={`url(#${id}-eye)`} />
                <ellipse cx={0} cy={-r + 8} rx={7} ry={10} fill="#06123A" />
              </g>
            );
          })}
        </g>
        {/* body */}
        <path d="M-50 30 C -60 -10 -20 -40 20 -30 C 50 -20 56 20 30 46 C 0 60 -40 56 -50 30 Z" fill={`url(#${id}-body)`} />
        {/* wing */}
        <path d="M-40 20 C -30 -10 10 -14 26 6 C 10 30 -20 40 -40 20 Z" fill="#B08A52" opacity={0.9} />
        <path d="M-30 18 C -20 4 0 2 14 10" stroke="#5E4426" strokeWidth={2} fill="none" />
        {/* neck + head */}
        <path d="M12 -26 C 24 -70 30 -110 46 -130 C 58 -128 62 -118 58 -108 C 44 -80 40 -50 36 -20 Z" fill={`url(#${id}-body)`} />
        <circle cx={52} cy={-124} r={14} fill="#1E6FE0" />
        <path d="M64 -126 L84 -120 L64 -116 Z" fill="#9E9E9E" />
        <circle cx={56} cy={-128} r={3.6} fill="#FFFFFF" />
        <circle cx={57} cy={-128} r={1.8} fill="#000" />
        <path d="M50 -122 L60 -118" stroke="#FFFFFF" strokeWidth={2} />
        {/* crest */}
        {[-24, -10, 4, 18].map((a, i) => (
          <g key={i} transform={`translate(48 -136) rotate(${a + Math.sin(t * 6 + i) * 4})`}>
            <line x1={0} y1={0} x2={0} y2={-28} stroke="#1E6FE0" strokeWidth={2} />
            <circle cx={0} cy={-30} r={4} fill="#1E6FE0" />
          </g>
        ))}
      </g>
    </g>
  );
};
