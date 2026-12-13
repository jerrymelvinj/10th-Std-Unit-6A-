import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AUDIO_FILE } from "./lyrics";

/**
 * Low-frequency energy (0..1) of the song at the current global frame —
 * used so clouds, drums, peacocks and harp strings pulse with the real music.
 * Pass the global frame (scenes live inside <Sequence>s with local frames).
 */
export const useBass = (globalFrame?: number): number => {
  const local = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(staticFile(AUDIO_FILE));
  if (!audioData) return 0;
  const frame = globalFrame ?? local;
  if (frame / fps > audioData.durationInSeconds) return 0;
  const bins = visualizeAudio({ fps, frame, audioData, numberOfSamples: 32, optimizeFor: "speed" });
  const low = (bins[0] + bins[1] + bins[2] + bins[3]) / 4;
  return Math.max(0, Math.min(1, low * 2.2));
};
