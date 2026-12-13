# கம்பராமாயணம் — நாட்டுப்படலம் · Tamil Lyric Video (Remotion)

A 1920×1080 @ 30 fps karaoke lyric video for the **10th Std Samacheer Kalvi Tamil memory poem**
*கம்பராமாயணம் (பாலகாண்டம் – நாட்டுப்படலம்)* by **கம்பர்**, synced to
`public/10th Std (Unit 6A).mp3`.

The visuals follow the poem: the Marutham landscape of Kosala Nadu performs like a royal theatre.

| Time (default) | Scene | What happens |
| --- | --- | --- |
| 0 – 12.9 s | **Intro** | Chola-style archway over paddy fields and a lotus pond; title card. |
| Line 1 | **Grove** | Peacocks dance in the cool grove (தண்டலை); lotuses rise holding lamp flames (தாமரை விளக்கு). |
| Line 2 | **Monsoon** | Clouds rumble around a mridangam (முழவு) pulsing with the song's bass; blue water-lilies (குவளை) open their eyes. |
| Lines 3–4 | **Stage** | Wave curtains (எழினி) part; bees hum around a Makara Yazh; Queen Marutham sits on a throne of paddy sheaves. |
| End | **Recap** | Revision card with all four lines and their meanings. |

## Run it

```bash
npm install
npm run dev        # opens Remotion Studio for previewing and timing
npm run render     # writes out/kambaramayanam-marutham.mp4
```

## Adjusting the lyric timing

All timing lives in **`src/lyrics.ts`**:

- `POEM_LINES` holds the four lines exactly as printed in the textbook, plus a one-line English meaning for each.
- `LYRIC_CUES` lists every time a line is sung, as `{ line, start, end, section }` in **seconds**.
  The song sings Verse (lines 1–2), Chorus (lines 3–4, twice), then a Hook (lines 1–4).

Change `start` / `end` while scrubbing in `npm run dev`. The scenes, cross-fades, karaoke wipe,
"next line" preview and recap card all re-time themselves from these cues.
`RECAP_HOLD_SECONDS` sets how long the recap card stays after the music ends.

The starting timestamps were found by aligning the vocals with speech-recognition word timestamps.

## Project layout

```
src/
  lyrics.ts              ← edit timings & text here
  timeline.ts            builds scene segments and the active cue from lyrics.ts
  Video.tsx              main composition: scenes, lyric card, audio
  audio.ts               bass energy from the song (drives drums, clouds, harp strings)
  fonts.ts               Noto Serif Tamil + Plus Jakarta Sans (Google Fonts)
  scenes/Scenes.tsx      Intro, Grove, Monsoon, Stage, Recap
  components/            SVG artwork: Landscape, Archway, Peacock, Flora (lotus lamp, kuvalai eye),
                         Monsoon (clouds, drum, rain), Stage (wave curtain, queen, Makara Yazh, bees),
                         LyricCard (glass karaoke card)
```
