---
name: lyric-driven-remotion-mv
description: Build or refactor lyric-driven Remotion music videos from an audio file, SRT lyrics, and supplied character images. Use for SRT timing, theme/background decoupling, scene-recipe generation, and verified 9:16 H.264 rendering.
---

# Lyric-Driven Remotion MV

Turn an audio track and SRT into a modular Remotion music video. The timeline, lyrics, style, background, and scenes must remain independent.

## Required Inputs

The user should provide these project files:

1. `public/bgm.mp3`
2. `public/lyrics.srt`
3. One or more character images, such as `char1.png`, `char2.png`

Do not bundle copyrighted audio or user-supplied character images into a distributable template.

## Mandatory Workflow

1. Convert `public/lyrics.srt` with:

   ```bash
   node scripts/srt-to-lyrics.mjs public/lyrics.srt src/lyricsData.json
   ```

2. Validate `src/lyricsData.json`:
   - Every item must be `{ text, start, end }`.
   - Times are seconds and must be non-negative.
   - Every item must have `end > start`.
   - Report overlaps and gaps. Do not conceal large overlaps.

3. Analyze every lyric before writing scenes:
   - Identify subjects, locations, time of day, emotional temperature, and recurring motifs.
   - Select a style from `src/themes/styles/`.
   - Select a background from `src/themes/backgrounds/`.
   - City/street vocabulary requires `City`; forest/firefly vocabulary requires `Forest`; cafe/interior vocabulary requires `Cafe`; sea/boat/moon vocabulary may use `Ocean`.
   - Generate new key SVG elements for the new lyrics. Do not blindly reuse a previous video's moon, waves, boat, or crowd.

4. Build the timeline from `src/lyricsData.json`.
   - `from = Math.round(line.start * fps)`.
   - A scene lasts until the next lyric's `from`; the final scene lasts to the composition end.
   - Never hardcode scene start frames in Scene code.
   - Use nested `<Sequence>` elements so timeline timing remains outside scene composition.

5. Create or revise scene files.
   - Every Scene must accept `style` and `background` through `SceneProps`.
   - Pull colors, strokes, shadows, fonts, and easing from the selected `VideoTheme`.
   - Use `<Img src={staticFile(...)} />` for user-provided characters. Do not redraw complex faces or bodies in code.
   - Main action completes within the first 60% of the scene duration.
   - The remaining 40% must keep a restrained loop: floating, breathing light, particle drift, or a gentle background cycle.
   - Strictly align cuts to lyric `start` times.

6. Verify each scene before moving on:
   - Run TypeScript checking.
   - Render a short scene preview.
   - Extract at least start, 60%, and end frames.
   - Check subject scale, layer occlusion, safe areas, text overlap, and lyric boundaries.

7. Render the final video at 1080x1920, 30fps, H.264. Verify duration and stream types with `ffprobe`.

## Project Modules

- `src/lyricsData.json`: SRT-derived source of truth.
- `src/Main.tsx`: dynamic style, background, and scene timeline entry.
- `src/themes/styles/`: visual style packs.
- `src/themes/backgrounds/`: reusable environment SVGs.
- `src/components/recipes/`: reusable scene-building recipes.
- `src/LyricsLayer.tsx`: lyric rendering and entrance animation.

## Scene Recipe Routing

Read [references/scene-recipes.md](references/scene-recipes.md) before using or extending a reusable scene recipe.

Useful default combinations:

- Papercut + Ocean: moon, paper waves, small boat, lantern.
- Webtoon + City: high-contrast night streets and graphic light.
- Healing + Forest: soft greens, fireflies, slow floating silhouettes.
- Healing or Webtoon + Cafe: warm interior, window light, intimate close-ups.

## Non-Negotiable Rules

- Never apply an old Scene file to new lyrics without a fresh semantic analysis.
- Never use ocean imagery merely because the project previously used it.
- Never encode scene start times inside Scene components.
- Never package BGM or character images into the generic template.
- Never finish a Scene without a rendered visual check.
