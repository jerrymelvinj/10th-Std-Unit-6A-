import React, { createContext, useContext } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Archway } from "../components/Archway";
import { KuvalaiEye, LotusLamp } from "../components/Flora";
import {
  Hills,
  LilyPad,
  PaddyFields,
  Palm,
  Pollen,
  Pond,
  Sky,
  Vignette,
} from "../components/Landscape";
import { Cloud, Drum, Lightning, Rain } from "../components/Monsoon";
import { Peacock } from "../components/Peacock";
import { Bees, MakaraYazh, MaruthamQueen, Proscenium, WaveCurtain } from "../components/Stage";
import { POEM_LINES, TITLE } from "../lyrics";
import { SANS_FONT, SANS_ITALIC_FONT, TAMIL_FONT } from "../fonts";
import { COLORS } from "../theme";
import type { Segment } from "../timeline";

/** Live bass energy of the song (0..1), provided by the main composition. */
export const BeatContext = createContext(0);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Svg: React.FC<{ children: React.ReactNode; zoom?: number; originY?: number }> = ({
  children,
  zoom = 1,
  originY = 540,
}) => (
  <svg
    viewBox="0 0 1920 1080"
    width={1920}
    height={1080}
    style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: `960px ${originY}px` }}
  >
    {children}
  </svg>
);

/* ─────────────────────────── INTRO ─────────────────────────── */

export const IntroScene: React.FC<{ seg: Segment }> = ({ seg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = seg.to - seg.from;
  // slow push through the arch; accelerates in the final second
  const push = interpolate(frame, [0, dur - 30, dur + 14], [1, 1.08, 1.9], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const archFade = interpolate(frame, [dur - 24, dur + 6], [1, 0], clamp);
  const title = spring({ frame: frame - 18, fps, config: { damping: 16, mass: 0.9 } });
  const sub = spring({ frame: frame - 40, fps, config: { damping: 200 } });
  const tag = spring({ frame: frame - 70, fps, config: { damping: 200 } });
  const titleOut = interpolate(frame, [dur - 30, dur - 6], [1, 0], clamp);

  return (
    <AbsoluteFill>
      <Svg zoom={push * 1.0} originY={560}>
        <Sky t={t} mood="golden" sunX={960} sunY={470} />
        <Hills t={t} />
        <Palm x={360} y={700} s={1.1} t={t} />
        <Palm x={1560} y={700} s={1.2} t={t} flip />
        <PaddyFields t={t} top={650} />
        <Pond t={t} cy={900} rx={620} ry={120} />
        <LilyPad x={720} y={890} r={40} t={t} />
        <LilyPad x={1240} y={905} r={46} t={t} rot={60} />
        {[780, 960, 1140].map((x, i) => (
          <LotusLamp
            key={i}
            id={`il${i}`}
            x={x}
            y={895 - (i === 1 ? 12 : 0)}
            size={0.6}
            bloom={interpolate(frame, [20 + i * 10, 80 + i * 10], [0.1, 1], clamp)}
            lamp={interpolate(frame, [90, 130], [0, 0.8], clamp)}
            t={t}
          />
        ))}
        <Pollen t={t} count={36} />
      </Svg>
      <Svg zoom={push * 1.02} originY={560}>
        <g opacity={archFade}>
          <Archway t={t} />
        </g>
        <Vignette strength={0.55} />
      </Svg>

      {/* Title card */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 300, opacity: titleOut }}>
        <div
          style={{
            textAlign: "center",
            padding: "30px 70px 34px",
            borderRadius: 32,
            background: "linear-gradient(180deg, rgba(8,26,18,0.66), rgba(8,20,14,0.78))",
            border: "1.5px solid rgba(255,209,102,0.45)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
            backdropFilter: "blur(10px)",
            transform: `translateY(${(1 - title) * 50}px) scale(${0.9 + 0.1 * title})`,
            opacity: title,
          }}
        >
          <div style={{ fontFamily: SANS_FONT, fontWeight: 700, fontSize: 20, letterSpacing: 6, color: "#9FE3B6" }}>
            மருத நில அழகு · MARUTHAM SPLENDOUR
          </div>
          <div
            style={{
              fontFamily: TAMIL_FONT,
              fontWeight: 800,
              fontSize: 104,
              lineHeight: 1.35,
              color: COLORS.gold,
              textShadow: "0 0 30px rgba(255,209,102,0.55), 0 4px 0 #7A3E00",
            }}
          >
            {TITLE.tamil}
          </div>
          <div style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 42, color: COLORS.white, opacity: sub, marginTop: -4 }}>
            ( {TITLE.subtitle} )
          </div>
          <div
            style={{
              display: "flex",
              gap: 22,
              justifyContent: "center",
              alignItems: "center",
              marginTop: 16,
              opacity: tag,
              transform: `translateY(${(1 - tag) * 16}px)`,
            }}
          >
            <span style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 32, color: "#FFE8B0" }}>— {TITLE.poet}</span>
            <span style={{ width: 2, height: 30, background: "rgba(255,209,102,0.5)" }} />
            <span
              style={{
                fontFamily: SANS_FONT,
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: 2,
                color: "#0B2A1C",
                background: "linear-gradient(135deg, #FFD166, #F4A259)",
                padding: "8px 18px",
                borderRadius: 999,
              }}
            >
              {TITLE.english}
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ─────────────── LINE 1 · Peacocks & lotus lamps ─────────────── */

export const GroveScene: React.FC<{ seg: Segment }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bass = useContext(BeatContext);
  const t = frame / fps;
  const fan = spring({ frame: frame - 6, fps, config: { damping: 10, mass: 1.2 } }) * (0.82 + 0.18 * Math.sin(t * 3.3));
  const zoom = interpolate(frame, [0, 150], [1.06, 1], { ...clamp, easing: Easing.out(Easing.quad) });

  return (
    <AbsoluteFill>
      <Svg zoom={zoom}>
        <Sky t={t} mood="grove" sunX={1500} sunY={260} />
        <Hills t={t} />
        <PaddyFields t={t} top={600} />
        {/* cool grove (தண்டலை) canopy framing the top */}
        <g>
          {new Array(16).fill(0).map((_, i) => (
            <circle
              key={i}
              cx={i * 130 - 20}
              cy={-30 + Math.sin(i * 1.7) * 40 + Math.sin(t + i) * 4}
              r={150 + (i % 3) * 30}
              fill={i % 2 ? "#0D3B26" : "#145232"}
            />
          ))}
          {new Array(5).fill(0).map((_, i) => (
            <path
              key={`ray${i}`}
              d={`M${300 + i * 330} 80 L${200 + i * 330} 900 L${330 + i * 330} 900 Z`}
              fill="#FFF2B3"
              opacity={0.06 + 0.04 * Math.sin(t * 1.3 + i)}
            />
          ))}
        </g>
        <Palm x={90} y={720} s={1.5} t={t} color="#0A2A1C" />
        <Palm x={1830} y={720} s={1.4} t={t} flip color="#0A2A1C" />
        <Pond t={t} cy={760} rx={980} ry={190} />
        <LilyPad x={300} y={760} r={60} t={t} />
        <LilyPad x={1650} y={770} r={56} t={t} rot={120} />
        <LilyPad x={1180} y={700} r={36} t={t} rot={80} />
        {/* peacocks dancing on the banks */}
        <Peacock id="pk1" x={400} y={500} scale={1.15} fan={fan} t={t} beat={bass} />
        <Peacock id="pk2" x={1520} y={500} scale={1.15} fan={fan} t={t + 0.45} beat={bass} flip />
        {/* lotuses rising like stage lamps */}
        {[620, 820, 1000, 1180, 1340].map((x, i) => {
          const rise = spring({ frame: frame - 8 - i * 7, fps, config: { damping: 14 } });
          return (
            <LotusLamp
              key={i}
              id={`gl${i}`}
              x={x}
              y={660 + (1 - rise) * 140 + (i % 2) * 22}
              size={0.82 + (i === 2 ? 0.2 : 0)}
              bloom={rise}
              lamp={interpolate(frame, [20 + i * 6, 50 + i * 6], [0, 1], clamp) * (0.85 + bass * 0.3)}
              t={t}
            />
          );
        })}
        <Pollen t={t} count={50} seed="g" />
        <Vignette />
      </Svg>
    </AbsoluteFill>
  );
};

/* ─────────── LINE 2 · Drum clouds & wide-eyed water-lilies ─────────── */

export const MonsoonScene: React.FC<{ seg: Segment }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bass = useContext(BeatContext);
  const t = frame / fps;
  const roll = interpolate(frame, [0, 24], [-500, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const flash = Math.max(0, 1 - Math.abs(((t + 0.6) % 2.6) - 0.1) * 9) * 0.9;
  const lookX = Math.sin(t * 1.2) * 0.8;
  return (
    <AbsoluteFill>
      <Svg>
        <Sky t={t} mood="monsoon" />
        <Hills t={t} dark />
        <PaddyFields t={t} top={610} dark />
        <Pond t={t} cy={770} rx={1000} ry={220} dark />
        {/* rumbling cloud drums */}
        <g transform={`translate(0 ${roll})`}>
          <Cloud id="c1" x={300} y={150} s={1.0} pulse={bass} />
          <Cloud id="c2" x={1640} y={140} s={1.1} pulse={bass} />
          <Cloud id="c3" x={960} y={120} s={1.35} pulse={bass} />
          <Drum x={960} y={250} s={0.85 + bass * 0.08} hit={bass} t={t} />
          <Cloud id="c4" x={620} y={260} s={0.7} pulse={bass} />
          <Cloud id="c5" x={1320} y={270} s={0.75} pulse={bass} />
        </g>
        <Lightning x={1500} flash={flash} />
        <Rain t={t} intensity={0.9} />
        {/* blue water-lilies opening their eyes to watch */}
        {[
          [330, 640, 1.0],
          [660, 700, 1.15],
          [960, 620, 0.95],
          [1260, 700, 1.15],
          [1590, 640, 1.0],
        ].map(([x, y, s], i) => {
          const open = spring({ frame: frame - 14 - i * 8, fps, config: { damping: 12 } });
          const blinkPhase = (t * 0.7 + i * 0.37) % 2.4;
          const blink = blinkPhase < 0.12 ? 0.1 : 1;
          return (
            <g key={i}>
              <LilyPad x={x - 30} y={y + 30} r={64 * s} t={t} rot={i * 50} />
              <KuvalaiEye id={`kv${i}`} x={x} y={y} size={s} open={open} lookX={lookX + (x < 960 ? 0.2 : -0.2)} lookY={-0.8} blink={blink} />
            </g>
          );
        })}
        <Vignette strength={0.7} />
      </Svg>
    </AbsoluteFill>
  );
};

/* ───── LINES 3–4 · Wave curtains part, Makara Yazh bees, Queen Marutham ───── */

export const StageScene: React.FC<{ seg: Segment }> = ({ seg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bass = useContext(BeatContext);
  const t = frame / fps;
  // the curtain parts across the first sung line of this stage segment
  const first = seg.cues[0];
  const firstDur = first ? (first.end - first.start) * fps : 90;
  const startsClosed = first?.line === 2;
  const open = startsClosed
    ? interpolate(frame, [6, firstDur * 0.85], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) })
    : 1;
  const queenGlow = interpolate(open, [0.5, 1], [0, 1], clamp);
  const queenRise = spring({ frame: frame - firstDur * 0.5, fps, config: { damping: 18 } });
  const sway = Math.sin(t * 0.8) * 4;

  return (
    <AbsoluteFill>
      <Svg>
        <Sky t={t} mood="stage" sunX={960} sunY={360} />
        <Hills t={t} />
        <PaddyFields t={t} top={640} />
        {/* stage floor */}
        <path d="M0 760 L1920 760 L1920 1080 L0 1080 Z" fill="#3A1F10" opacity={0.55} />
        <ellipse cx={960} cy={760} rx={700} ry={50} fill="#FFD166" opacity={0.18 + queenGlow * 0.2} />
        {/* Queen Marutham */}
        <g opacity={0.35 + 0.65 * queenRise}>
          <MaruthamQueen x={1060} y={640 + (1 - queenRise) * 40} s={1.0} glow={queenGlow + bass * 0.3} t={t} />
        </g>
        {/* Makara Yazh played by the humming bees */}
        <MakaraYazh x={480} y={620} s={1.0} t={t} play={0.4 + bass * 0.9} />
        <Bees t={t} cx={520} cy={330} count={9} spread={0.55} />
        {/* lotus footlights */}
        {[260, 560, 1360, 1660].map((x, i) => (
          <LotusLamp key={i} id={`sl${i}`} x={x} y={800 + sway} size={0.62} bloom={1} lamp={0.9} t={t} />
        ))}
        <Pollen t={t} count={45} seed="s" color="#FFE8A3" />
        {/* wave curtains (எழினி) */}
        <WaveCurtain open={open} t={t} />
        <Proscenium t={t} />
        <Vignette strength={0.6} />
      </Svg>
    </AbsoluteFill>
  );
};

/* ─────────────────────── RECAP CARD ─────────────────────── */

export const RecapScene: React.FC<{ seg: Segment }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const card = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 24 });
  return (
    <AbsoluteFill>
      <Svg zoom={1.04}>
        <Sky t={t} mood="golden" sunX={960} sunY={420} />
        <Hills t={t} />
        <PaddyFields t={t} top={640} />
        <Pond t={t} cy={900} rx={900} ry={160} />
        {[300, 520, 1400, 1620].map((x, i) => (
          <LotusLamp key={i} id={`rl${i}`} x={x} y={920} size={0.6} bloom={1} lamp={0.9} t={t} />
        ))}
        <Bees t={t} cx={960} cy={300} count={5} spread={1.4} showNotes={false} />
        <Pollen t={t} count={40} seed="r" />
        <Vignette strength={0.7} />
      </Svg>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: 1640,
            padding: "36px 64px 40px",
            borderRadius: 36,
            background: "linear-gradient(180deg, rgba(8,22,16,0.80), rgba(6,14,12,0.88))",
            border: "1.5px solid rgba(255,209,102,0.45)",
            boxShadow: "0 30px 90px rgba(0,0,0,0.5)",
            backdropFilter: "blur(14px)",
            opacity: card,
            transform: `translateY(${(1 - card) * 60}px)`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 18 }}>
            <div style={{ fontFamily: TAMIL_FONT, fontWeight: 800, fontSize: 40, color: COLORS.gold }}>
              மீள்பார்வை · Revision Recap
            </div>
            <div style={{ fontFamily: SANS_FONT, fontWeight: 600, fontSize: 20, letterSpacing: 2, color: "#9FE3B6" }}>
              கம்பர் · நாட்டுப்படலம் · 10th Std
            </div>
          </div>
          {POEM_LINES.map((l, i) => {
            const s = spring({ frame: frame - 10 - i * 8, fps, config: { damping: 200 } });
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 26,
                  alignItems: "center",
                  padding: "14px 0",
                  borderTop: i ? "1px solid rgba(255,209,102,0.18)" : "none",
                  opacity: s,
                  transform: `translateX(${(1 - s) * 40}px)`,
                }}
              >
                <div
                  style={{
                    flex: "0 0 auto",
                    width: 58,
                    height: 58,
                    borderRadius: 999,
                    display: "grid",
                    placeItems: "center",
                    background: "linear-gradient(135deg, #FFD166, #E9A23B)",
                    color: "#3A1F00",
                    fontFamily: SANS_FONT,
                    fontWeight: 800,
                    fontSize: 28,
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <div style={{ fontFamily: TAMIL_FONT, fontWeight: 800, fontSize: 42, lineHeight: 1.4, color: COLORS.white, whiteSpace: "nowrap" }}>
                    {l.tamil}
                  </div>
                  <div style={{ fontFamily: SANS_ITALIC_FONT, fontStyle: "italic", fontSize: 22, color: "#CDE8D6" }}>{l.meaning}</div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
