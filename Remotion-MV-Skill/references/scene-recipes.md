# Scene Recipes

These recipes are building blocks, not fixed scenes. Analyze the current lyric and regenerate key shapes before using one.

## CharacterIntro

File: `src/components/recipes/CharacterIntro.tsx`

Parameters:

- `imageSrc`: user-supplied transparent character image.
- `durationInFrames`: current lyric interval length.
- `style`: active `VideoTheme`.
- `left`, `bottom`, `width`, `height`: composition placement.

Animation contract:

- Entrance completes at 60% of `durationInFrames`.
- The character settles with a small vertical float afterward.
- Reposition for every lyric. Do not default every entrance to the same side.

Use when the lyric introduces the protagonist, changes location, or gives a character a new emotional beat.

## ThoughtBubble

File: `src/components/recipes/ThoughtBubble.tsx`

Parameters:

- `imageSrc`: character or memory image displayed inside the bubble.
- `durationInFrames`: current lyric interval length.
- `style`: active `VideoTheme`.
- `x`, `top`, `bubbleSize`: placement and scale.

Animation contract:

- Bubble opens with a spring over the first 60%.
- The memory image fades into the bubble during the same interval.
- Add only subtle drift afterward unless the lyric describes a stronger thought.

Use for memory, longing, imagination, recollection, or references to an absent character.

## TransitionSplit

File: `src/components/recipes/TransitionSplit.tsx`

Parameters:

- `leftImageSrc`, `rightImageSrc`: character images.
- `durationInFrames`: current lyric interval length.
- `style`: active `VideoTheme`.

Dependencies:

- The two clipped panels overlap before opening.
- `opening` starts at 60% and continues through the remainder.
- Each panel moves in the opposite direction to reveal the selected background.

Use for separation, departure, distance, two locations, or a time jump.

## Custom SVG Rule

A recipe provides timing and composition only. For every new lyric:

1. List the concrete visual nouns and metaphors.
2. Choose an environment that matches them.
3. Generate new SVG silhouettes, weather, props, or architecture.
4. Reuse a recipe only when its motion meaning matches the lyric.

Examples:

- “城市街道 / 霓虹” -> `City` background and new storefront/building silhouettes.
- “森林 / 萤火虫” -> `Forest` background and drifting light particles.
- “咖啡店 / 等一个人” -> `Cafe` background and table/window props.
- “海 / 船 / 月亮” -> `Ocean` background and new wave geometry.
