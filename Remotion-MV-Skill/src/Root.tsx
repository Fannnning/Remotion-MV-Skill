import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";
import {
  TOTAL_DURATION_IN_FRAMES,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
  fps,
} from "./constants";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Main"
      component={Main}
      defaultProps={{
        backgroundName: "ocean",
        bgmSrc: "bgm.mp3",
        styleName: "papercut",
      }}
      durationInFrames={TOTAL_DURATION_IN_FRAMES}
      fps={fps}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};

