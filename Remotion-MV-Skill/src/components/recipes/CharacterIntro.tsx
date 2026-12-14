import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
} from "remotion";
import { fps } from "../../constants";
import type { VideoTheme } from "../../themes";

export type CharacterIntroProps = {
  bottom?: number;
  durationInFrames: number;
  height?: number;
  imageSrc: string;
  left?: number;
  style: VideoTheme;
  width?: number;
};

export const CharacterIntro: React.FC<CharacterIntroProps> = ({
  bottom = 80,
  durationInFrames,
  height = 700,
  imageSrc,
  left = 40,
  style,
  width = 560,
}) => {
  const frame = useCurrentFrame();
  const finish = Math.max(1, Math.round(durationInFrames * 0.6));
  const enter = spring({
    frame,
    fps,
    durationInFrames: finish,
    config: { damping: 15, mass: 0.8, stiffness: 95 },
  });
  const float = Math.sin(frame / 16) * 4 * Math.max(0, frame - finish) / finish;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Img
        src={imageSrc}
        style={{
          bottom,
          filter: style.dropShadow,
          height,
          left,
          objectFit: "contain",
          opacity: enter,
          position: "absolute",
          transform: `translateY(${interpolate(enter, [0, 1], [100, 0]) + float}px)`,
          width,
        }}
      />
    </AbsoluteFill>
  );
};
