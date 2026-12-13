import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { fitText } from "@remotion/layout-utils";
import { POEM_LINES } from "../lyrics";
import { getActiveLyric, nextCue } from "../timeline";
import { SANS_FONT, SANS_ITALIC_FONT, TAMIL_FONT } from "../fonts";
import { COLORS } from "../theme";

/**
 * Glass karaoke card in the lower-centre safe zone:
 *  • active line in gold with a left→right sung-progress wipe
 *  • next line dimmed below
 *  • one-line English meaning
 */
export const LyricCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const active = getActiveLyric(t);
  if (!active) return null;

  const { cue, index, progress, state } = active;
  const line = POEM_LINES[cue.line];
  const upcoming = nextCue(index);
  const cueStartFrame = Math.round(cue.start * fps);

  // Pop-in when a new cue becomes current
  const enter = spring({ frame: frame - (cueStartFrame - (state === "upcoming" ? 45 : 0)), fps, config: { damping: 200 }, durationInFrames: 14 });
  const lineIn = spring({ frame: frame - cueStartFrame, fps, config: { damping: 18, mass: 0.6 } });

  const fill = interpolate(progress, [0, 0.92], [0, 100], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const sectionColor = {
    Verse: "#8BE3A8",
    Chorus: "#FFB4C8",
    Hook: "#9EC5FF",
    Outro: "#FFD166",
  }[cue.section];

  const cardOpacity = state === "after" ? 0.85 : 1;

  // Shrink long lines so they always fit on one row inside the card.
  const fitted = fitText({ text: line.tamil, withinWidth: 1500, fontFamily: TAMIL_FONT, fontWeight: 800 }).fontSize;
  const tamilBase: React.CSSProperties = {
    fontFamily: TAMIL_FONT,
    fontWeight: 800,
    fontSize: Math.min(56, fitted),
    lineHeight: 1.45,
    whiteSpace: "nowrap",
    letterSpacing: 0.3,
  };

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: 46,
        width: 1640,
        transform: `translate(-50%, ${(1 - enter) * 40}px)`,
        opacity: enter * cardOpacity,
        padding: "22px 56px 26px",
        borderRadius: 30,
        background: "linear-gradient(180deg, rgba(8,22,16,0.72), rgba(6,14,12,0.82))",
        border: "1.5px solid rgba(255,209,102,0.38)",
        boxShadow: "0 24px 60px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
        backdropFilter: "blur(14px)",
        textAlign: "center",
        color: COLORS.white,
      }}
    >
      {/* section chip */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 14,
          alignItems: "center",
          fontFamily: SANS_FONT,
          fontWeight: 700,
          fontSize: 19,
          letterSpacing: 3,
          textTransform: "uppercase",
          color: sectionColor,
          marginBottom: 4,
        }}
      >
        <span style={{ width: 36, height: 2, background: sectionColor, opacity: 0.6 }} />
        {cue.section} · Line {cue.line + 1} of 4
        <span style={{ width: 36, height: 2, background: sectionColor, opacity: 0.6 }} />
      </div>

      {/* active line with karaoke wipe */}
      <div
        style={{
          position: "relative",
          display: "inline-block",
          transform: `scale(${0.94 + 0.06 * lineIn})`,
        }}
      >
        <div style={{ ...tamilBase, color: "rgba(255,253,245,0.55)" }}>{line.tamil}</div>
        <div
          style={{
            ...tamilBase,
            position: "absolute",
            inset: 0,
            color: COLORS.gold,
            textShadow: "0 0 22px rgba(255,209,102,0.55), 0 2px 0 rgba(120,60,0,0.6)",
            clipPath: `inset(-20px ${100 - fill}% -20px -20px)`,
          }}
        >
          {line.tamil}
        </div>
      </div>

      {/* next line */}
      <div
        style={{
          fontFamily: TAMIL_FONT,
          fontWeight: 500,
          fontSize: 30,
          color: "rgba(255,253,245,0.38)",
          marginTop: 2,
          whiteSpace: "nowrap",
          minHeight: 44,
        }}
      >
        {upcoming ? (
          <>
            <span style={{ fontFamily: SANS_FONT, fontSize: 17, letterSpacing: 2, marginRight: 14, fontWeight: 600 }}>NEXT ›</span>
            {POEM_LINES[upcoming.line].tamil}
          </>
        ) : (
          <span style={{ fontFamily: SANS_FONT, fontSize: 18, letterSpacing: 2, fontWeight: 600 }}>— END OF POEM —</span>
        )}
      </div>

      {/* divider */}
      <div style={{ height: 1, margin: "10px auto 12px", width: "70%", background: "linear-gradient(90deg, transparent, rgba(255,209,102,0.5), transparent)" }} />

      {/* English meaning */}
      <div
        style={{
          fontFamily: SANS_ITALIC_FONT,
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: 26,
          color: "#E6F4EA",
          opacity: interpolate(frame - cueStartFrame, [4, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * (state === "upcoming" ? 0.5 : 1),
          whiteSpace: "nowrap",
        }}
      >
        “{line.meaning}”
      </div>
    </div>
  );
};

/** Small persistent course badge, top-left. */
export const CourseBadge: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      position: "absolute",
      top: 40,
      left: 48,
      opacity,
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "10px 22px 10px 12px",
      borderRadius: 999,
      background: "rgba(6,18,14,0.55)",
      border: "1px solid rgba(255,209,102,0.35)",
      backdropFilter: "blur(10px)",
      color: COLORS.white,
    }}
  >
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 999,
        background: "linear-gradient(135deg, #FFD166, #E9A23B)",
        display: "grid",
        placeItems: "center",
        fontFamily: TAMIL_FONT,
        fontWeight: 800,
        fontSize: 22,
        color: "#3A1F00",
      }}
    >
      க
    </div>
    <div style={{ lineHeight: 1.15 }}>
      <div style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 20 }}>கம்பராமாயணம் · கம்பர்</div>
      <div style={{ fontFamily: SANS_FONT, fontWeight: 600, fontSize: 14, letterSpacing: 1.6, color: "#FFD166" }}>
        10TH STD TAMIL · MEMORY POEM · UNIT 6
      </div>
    </div>
  </div>
);
