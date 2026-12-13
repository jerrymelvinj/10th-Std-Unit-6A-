import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "./fonts";
import { useBass } from "./audio";
import { CourseBadge, LyricCard } from "./components/LyricCard";
import { AUDIO_FILE } from "./lyrics";
import {
  BeatContext,
  GroveScene,
  IntroScene,
  MonsoonScene,
  RecapScene,
  StageScene,
} from "./scenes/Scenes";
import { CROSSFADE, buildSegments, type Segment } from "./timeline";

const SCENES = {
  intro: IntroScene,
  grove: GroveScene,
  monsoon: MonsoonScene,
  stage: StageScene,
  recap: RecapScene,
} as const;

/** Fades a scene in over CROSSFADE frames so scene changes dissolve. */
const FadeIn: React.FC<{ children: React.ReactNode; first: boolean }> = ({ children, first }) => {
  const frame = useCurrentFrame();
  const opacity = first ? 1 : interpolate(frame, [0, CROSSFADE], [0, 1], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

export const MaruthamLyricVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const segments: Segment[] = useMemo(() => buildSegments(durationInFrames), [durationInFrames]);
  const bass = useBass(frame);

  const intro = segments[0];
  const recap = segments[segments.length - 1];
  const badgeOpacity =
    interpolate(frame, [intro.to - 10, intro.to + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
    interpolate(frame, [recap.from - 10, recap.from + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <BeatContext.Provider value={bass}>
      <AbsoluteFill style={{ backgroundColor: "#0B3B2C" }}>
        {segments.map((seg, i) => {
          const Scene = SCENES[seg.scene];
          // each scene overlaps the next by CROSSFADE frames; the next one fades in on top
          const duration = seg.to - seg.from + (i < segments.length - 1 ? CROSSFADE : 0);
          return (
            <Sequence key={`${seg.scene}-${seg.from}`} from={seg.from} durationInFrames={duration} name={`${seg.scene} @${(seg.from / 30).toFixed(1)}s`}>
              <FadeIn first={i === 0}>
                <Scene seg={seg} />
              </FadeIn>
            </Sequence>
          );
        })}
        <CourseBadge opacity={badgeOpacity} />
        <LyricCard />
        <Audio
          src={staticFile(AUDIO_FILE)}
          volume={(f) => interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" })}
        />
      </AbsoluteFill>
    </BeatContext.Provider>
  );
};
