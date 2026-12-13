import React from "react";

/**
 * Ornate Chola-style royal archway (தோரணவாயில்) that frames the whole screen:
 * carved pillars, a scalloped makara-torana arch, and a small gopuram crown
 * topped with kalasam finials. Drawn as stone with an even-odd cut-out.
 */
export const Archway: React.FC<{ t: number }> = ({ t }) => {
  // inner opening: pillars at x 250 / 1670, spring line y 470, arch apex y 150
  const L = 210;
  const R = 1710;
  const spring = 470;
  const opening = `M${L} 1080 L${L} ${spring} C ${L} 150 ${R} 150 ${R} ${spring} L${R} 1080 Z`;
  const scallops: React.ReactNode[] = [];
  const N = 26;
  for (let i = 0; i <= N; i++) {
    const k = i / N;
    // point on the cubic arch
    const u = 1 - k;
    const x = u * u * u * L + 3 * u * u * k * L + 3 * u * k * k * R + k * k * k * R;
    const y = u * u * u * spring + 3 * u * u * k * 150 + 3 * u * k * k * 150 + k * k * k * spring;
    scallops.push(<circle key={i} cx={x} cy={y} r={14} fill="#E9A23B" stroke="#7A4A22" strokeWidth={2} />);
  }
  const shimmer = 0.5 + 0.5 * Math.sin(t * 2);
  return (
    <g>
      <defs>
        <linearGradient id="stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6E3F1C" />
          <stop offset="0.12" stopColor="#B87A3E" />
          <stop offset="0.5" stopColor="#D49A57" />
          <stop offset="0.88" stopColor="#B87A3E" />
          <stop offset="1" stopColor="#6E3F1C" />
        </linearGradient>
        <linearGradient id="goldline" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFE08A" />
          <stop offset={shimmer} stopColor="#FFF7D6" />
          <stop offset="1" stopColor="#E9A23B" />
        </linearGradient>
      </defs>
      {/* stone mass with the arch cut out */}
      <path d={`M0 0 H1920 V1080 H0 Z ${opening}`} fill="url(#stone)" fillRule="evenodd" />
      {/* carved horizontal courses on the pillars */}
      {[0, 1].map((side) => {
        const x0 = side ? R : 0;
        const w = side ? 1920 - R : L;
        return (
          <g key={side}>
            {[560, 640, 760, 900, 1000].map((y, i) => (
              <rect key={i} x={x0} y={y} width={w} height={i % 2 ? 10 : 22} fill="#7A4A22" opacity={0.55} />
            ))}
            {/* pillar capital (potika) */}
            <path d={`M${side ? R : L - 120} 470 h120 v28 h-120 Z`} fill="#E9A23B" />
            <path d={`M${side ? R : L - 150} 498 h150 l-20 26 h-110 Z`} fill="#8A5A2B" />
            {/* carved lotus medallion */}
            <g transform={`translate(${side ? R + 150 : 150} 700)`}>
              <circle r={70} fill="#9A6332" stroke="#FFD166" strokeWidth={3} />
              {new Array(12).fill(0).map((_, k) => (
                <path key={k} transform={`rotate(${k * 30})`} d="M0 -8 C -12 -30 -8 -52 0 -62 C 8 -52 12 -30 0 -8 Z" fill="#E9A23B" opacity={0.9} />
              ))}
              <circle r={14} fill="#FFD166" />
            </g>
            {/* yali / pilaster strip */}
            <rect x={side ? R + 6 : L - 34} y={spring} width={28} height={610} fill="#6E3F1C" opacity={0.6} />
            <rect x={side ? R + 14 : L - 26} y={spring} width={12} height={610} fill="url(#goldline)" opacity={0.65} />
          </g>
        );
      })}
      {/* arch border bands */}
      <path d={`M${L} ${spring} C ${L} 150 ${R} 150 ${R} ${spring}`} stroke="#7A4A22" strokeWidth={34} fill="none" />
      <path d={`M${L} ${spring} C ${L} 150 ${R} 150 ${R} ${spring}`} stroke="url(#goldline)" strokeWidth={10} fill="none" />
      {scallops}
      {/* lintel + gopuram crown */}
      <rect x={0} y={0} width={1920} height={70} fill="#6E3F1C" />
      <rect x={0} y={64} width={1920} height={8} fill="url(#goldline)" />
      <path d="M700 70 L760 10 L1160 10 L1220 70 Z" fill="#9A6332" stroke="#FFD166" strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${800 + i * 80} 8)`}>
          <path d="M-12 0 C -12 -20 12 -20 12 0 Z" fill="#FFD166" />
          <path d="M-3 -18 L0 -34 L3 -18 Z" fill="#FFD166" />
        </g>
      ))}
      {/* kirtimukha keystone */}
      <g transform="translate(960 176)">
        <circle r={44} fill="#8A5A2B" stroke="#FFD166" strokeWidth={4} />
        {new Array(8).fill(0).map((_, k) => (
          <path key={k} transform={`rotate(${k * 45})`} d="M0 -6 C -9 -18 -6 -32 0 -38 C 6 -32 9 -18 0 -6 Z" fill="#F78FB3" />
        ))}
        <circle r={9} fill="#FFD166" />
      </g>
      {/* hanging mango-leaf thoranam */}
      {new Array(21).fill(0).map((_, i) => {
        const x = 380 + i * 58;
        const k = (x - L) / (R - L);
        const y = 210 + Math.pow(Math.abs(k - 0.5) * 2, 2) * 200 + 30;
        return (
          <path
            key={i}
            transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2 + i * 0.6) * 6})`}
            d="M0 0 C -12 18 -10 44 0 58 C 10 44 12 18 0 0 Z"
            fill={i % 2 ? "#2E7D32" : "#43A047"}
          />
        );
      })}
    </g>
  );
};
