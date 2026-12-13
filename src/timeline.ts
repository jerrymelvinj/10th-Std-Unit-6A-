import {
  LYRIC_CUES,
  POEM_LINES,
  RECAP_HOLD_SECONDS,
  type LyricCue,
} from "./lyrics";
import { FPS } from "./theme";

export type SceneKind = "intro" | "grove" | "monsoon" | "stage" | "recap";

export type Segment = {
  scene: SceneKind;
  from: number; // frame
  to: number; // frame (exclusive)
  cues: LyricCue[];
};

/** Overlap (frames) used to cross-fade one scene into the next. */
export const CROSSFADE = 14;

export const sceneForLine = (line: number): SceneKind => {
  if (line === 0) return "grove";
  if (line === 1) return "monsoon";
  return "stage"; // lines 3 & 4 share the curtain / queen stage
};

const sortedCues = [...LYRIC_CUES].sort((a, b) => a.start - b.start);

export const lastCueEnd = sortedCues.length
  ? sortedCues[sortedCues.length - 1].end
  : 0;

export const getTotalFrames = (audioSeconds: number) =>
  Math.ceil(Math.max(audioSeconds, lastCueEnd) * FPS + RECAP_HOLD_SECONDS * FPS);

/**
 * Builds the visual scene timeline straight from the lyric cues, so editing
 * timestamps in lyrics.ts automatically re-times every scene.
 */
export const buildSegments = (totalFrames: number): Segment[] => {
  const segs: Segment[] = [];
  const firstStart = sortedCues.length ? Math.round(sortedCues[0].start * FPS) : totalFrames;
  segs.push({ scene: "intro", from: 0, to: firstStart, cues: [] });

  for (const cue of sortedCues) {
    const scene = sceneForLine(cue.line);
    const from = Math.round(cue.start * FPS);
    const prev = segs[segs.length - 1];
    if (prev.scene === scene) {
      prev.cues.push(cue);
      continue;
    }
    prev.to = from;
    segs.push({ scene, from, to: from, cues: [cue] });
  }

  const recapFrom = Math.round(lastCueEnd * FPS + 0.6 * FPS);
  segs[segs.length - 1].to = recapFrom;
  segs.push({ scene: "recap", from: recapFrom, to: totalFrames, cues: [] });
  return segs.filter((s) => s.to > s.from);
};

export type ActiveLyric = {
  cue: LyricCue;
  index: number;
  progress: number; // 0..1 karaoke fill
  state: "upcoming" | "active" | "after";
};

/** Which cue the lyric card should show at a given time. */
export const getActiveLyric = (t: number): ActiveLyric | null => {
  for (let i = 0; i < sortedCues.length; i++) {
    const c = sortedCues[i];
    if (t >= c.start && t < c.end) {
      return { cue: c, index: i, progress: (t - c.start) / (c.end - c.start), state: "active" };
    }
  }
  // Instrumental gap: hold the previous line briefly, then preview the next.
  for (let i = 0; i < sortedCues.length; i++) {
    const c = sortedCues[i];
    const prev = sortedCues[i - 1];
    if (t < c.start) {
      if (prev && t - prev.end < 0.9) {
        return { cue: prev, index: i - 1, progress: 1, state: "after" };
      }
      if (c.start - t < 1.6) {
        return { cue: c, index: i, progress: 0, state: "upcoming" };
      }
      return null;
    }
  }
  const last = sortedCues[sortedCues.length - 1];
  if (last && t - last.end < 0.6) {
    return { cue: last, index: sortedCues.length - 1, progress: 1, state: "after" };
  }
  return null;
};

export const nextCue = (index: number): LyricCue | undefined => sortedCues[index + 1];

export const lineText = (line: number) => POEM_LINES[line].tamil;
