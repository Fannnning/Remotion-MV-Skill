import React from "react";
import { AbsoluteFill, Img, spring, useCurrentFrame } from "remotion";
import { fps } from "../../constants";
import type { VideoTheme } from "../../themes";

export type TransitionSplitProps = {
  durationInFrames: number;
  leftImageSrc: string;
  rightImageSrc: string;
  style: VideoTheme;
};

export const TransitionSplit: React.FC<TransitionSplitProps> = ({
  durationInFrames,
  leftImageSrc,
  rightImageSrc,
  style,
}) => {
  const frame = useCurrentFrame();
  const finish = Math.max(1, Math.round(durationInFrames * 0.6));
  const opening = spring({
    frame: Math.max(0, frame - finish),
    fps,
    durationInFrames: Math.max(1, durationInFrames - finish),
    config: { damping: 15, mass: 1, stiffness: 60 },
  });
  const panel: React.CSSProperties = {
    background: style.surfaceColor,
    bottom: 0,
    filter: style.dropShadow,
    overflow: "hidden",
    position: "absolute",
    top: 0,
    width: "100%",
  };

  return (
    <AbsoluteFill style={{ backgroundColor: style.bgColor }}>
      <div
        style={{
          ...panel,
          clipPath:
            "polygon(0 0,58% 0,53% 14%,59% 27%,54% 42%,60% 58%,53% 73%,59% 87%,54% 100%,0 100%)",
          transform: `translateX(${-opening * 340}px)`,
        }}
      >
        <Img
          src={leftImageSrc}
          style={{
            bottom: 220,
            filter: style.dropShadow,
            height: 560,
            left: 90,
            objectFit: "contain",
            position: "absolute",
            width: 400,
          }}
        />
      </div>
      <div
        style={{
          ...panel,
          clipPath:
            "polygon(42% 0,100% 0,100% 100%,46% 100%,41% 87%,47% 73%,40% 58%,46% 42%,41% 27%,47% 14%)",
          transform: `translateX(${opening * 340}px)`,
        }}
      >
        <Img
          src={rightImageSrc}
          style={{
            bottom: 220,
            filter: style.dropShadow,
            height: 560,
            objectFit: "contain",
            position: "absolute",
            right: 90,
            width: 400,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
