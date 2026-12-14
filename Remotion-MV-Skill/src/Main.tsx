import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { fps, TOTAL_DURATION_IN_FRAMES } from "./constants";
import lyricsData from "./lyricsData.json";
import { LyricsLayer } from "./LyricsLayer";
import { Scene1 } from "./Scene1";
import { Scene2 } from "./Scene2";
import { Scene3 } from "./Scene3";
import { Scene4 } from "./Scene4";
import { Scene5 } from "./Scene5";
import { Scene6 } from "./Scene6";
import { Scene7 } from "./Scene7";
import { Scene8 } from "./Scene8";
import { Scene9 } from "./Scene9";
import { Scene10 } from "./Scene10";
import {
  Cafe,
  City,
  Forest,
  Ocean,
  healingTheme,
  papercutTheme,
  webtoonTheme,
} from "./themes";
import type {
  BackgroundComponent,
  SceneProps,
  VideoTheme,
} from "./themes";

export type StyleName = "papercut" | "webtoon" | "healing";
export type BackgroundName = "ocean" | "city" | "forest" | "cafe";

export type MainProps = {
  backgroundName?: BackgroundName;
  bgmSrc?: string;
  styleName?: StyleName;
};

type SceneComponent = React.FC<SceneProps>;

const STYLE_MAP: Record<StyleName, VideoTheme> = {
  papercut: papercutTheme,
  webtoon: webtoonTheme,
  healing: healingTheme,
};

const BACKGROUND_MAP: Record<BackgroundName, BackgroundComponent> = {
  ocean: Ocean,
  city: City,
  forest: Forest,
  cafe: Cafe,
};

const SCENES: SceneComponent[] = [
  Scene1,
  Scene2,
  Scene3,
  Scene4,
  Scene5,
  Scene6,
  Scene7,
  Scene8,
  Scene9,
  Scene10,
];

export const Main: React.FC<MainProps> = ({
  backgroundName = "ocean",
  bgmSrc = "bgm.mp3",
  styleName = "papercut",
}) => {
  const style = STYLE_MAP[styleName];
  const background = BACKGROUND_MAP[backgroundName];
  const timeline = lyricsData.map((line, index) => {
    const from = Math.round(line.start * fps);
    const nextFrom =
      index < lyricsData.length - 1
        ? Math.round(lyricsData[index + 1].start * fps)
        : TOTAL_DURATION_IN_FRAMES;

    return {
      Component: SCENES[index],
      durationInFrames: Math.max(1, nextFrom - from),
      from,
      name: `${String(index + 1).padStart(2, "0")} ${line.text}`,
    };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: style.bgColor }}>
      <Audio src={staticFile(bgmSrc)} />

      {timeline.map(({ Component, durationInFrames, from, name }) => (
        <Sequence
          key={name}
          from={from}
          durationInFrames={durationInFrames}
          name={name}
        >
          <Sequence
            from={0}
            durationInFrames={durationInFrames}
            name={`${name} · 内容`}
          >
            <Component
              background={background}
              durationInFrames={durationInFrames}
              style={style}
            />
          </Sequence>
        </Sequence>
      ))}

      <LyricsLayer />
    </AbsoluteFill>
  );
};
