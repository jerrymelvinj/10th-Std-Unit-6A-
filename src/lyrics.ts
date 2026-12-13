/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  கம்பராமாயணம் — பாலகாண்டம் (நாட்டுப்படலம்) · கம்பர்
 *  10th Std Samacheer Kalvi Tamil — Memory Poem (Unit 6A)
 *
 *  EDIT TIMING HERE. Run `npm run dev`, scrub the timeline, and nudge the
 *  `start` / `end` seconds of any cue. Every scene (peacock grove, monsoon
 *  drums, wave-curtain stage, recap card) re-times itself from these cues.
 *
 *  Initial timings were aligned to the vocals of
 *  `public/10th Std (Unit 6A).mp3` with speech-recognition word timestamps.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type PoemLine = {
  tamil: string;
  meaning: string;
};

/** The four lines of the poem — exactly as in the textbook. */
export const POEM_LINES: PoemLine[] = [
  {
    tamil: "தண்டலை மயில்களாட தாமரை விளக்கந் தாங்க,",
    meaning: "As peacocks dance in the cool groves and lotus flowers hold up glowing lamps,",
  },
  {
    tamil: "கொண்டல்கள் முழவினேங்க குவளைகண் விழித்து நோக்க,",
    meaning: "as monsoon clouds rumble like drums and blue water-lilies open their eyes in wonder,",
  },
  {
    tamil: "தெண்டிரை யெழினி காட்ட தேம்பிழி மகரயாழின்",
    meaning: "as clear rippling waves part like stage curtains and, like a honey-sweet Makara Yazh harp,",
  },
  {
    tamil: "வண்டுகளி னிதுபாட மருதம் வீற்றி ருக்கும் மாதோ.",
    meaning: "bees hum melodious music — thus sits the Marutham landscape in royal splendor!",
  },
];

export type Section = "Verse" | "Chorus" | "Hook" | "Outro";

export type LyricCue = {
  /** Index into POEM_LINES (0-based: 0 = line 1). */
  line: number;
  /** Seconds from the start of the audio. */
  start: number;
  end: number;
  section: Section;
};

export const LYRIC_CUES: LyricCue[] = [
  // Verse 1
  { line: 0, start: 12.9, end: 16.8, section: "Verse" },
  { line: 1, start: 16.8, end: 20.95, section: "Verse" },
  // Chorus
  { line: 2, start: 20.95, end: 25.04, section: "Chorus" },
  { line: 3, start: 25.04, end: 28.78, section: "Chorus" },
  { line: 2, start: 28.78, end: 33.26, section: "Chorus" },
  { line: 3, start: 33.26, end: 37.02, section: "Chorus" },
  // Hook — fast recall of all four lines
  { line: 0, start: 37.02, end: 41.46, section: "Hook" },
  { line: 1, start: 41.46, end: 45.55, section: "Hook" },
  { line: 2, start: 45.55, end: 48.98, section: "Hook" },
  { line: 3, start: 48.98, end: 54.1, section: "Hook" },
];

/** Audio file in /public. */
export const AUDIO_FILE = "10th Std (Unit 6A).mp3";

/** Length of the audio in seconds (used to size the composition). */
export const AUDIO_DURATION_SECONDS = 56.04;

/** Extra seconds after the music to hold the revision recap card. */
export const RECAP_HOLD_SECONDS = 4;

export const TITLE = {
  tamil: "கம்பராமாயணம்",
  subtitle: "பாலகாண்டம் - நாட்டுப்படலம்",
  poet: "கம்பர்",
  english: "10th Std Tamil Memory Poem",
};
