import React from "react";
import { AbsoluteFill, Img, spring, useCurrentFrame } from "remotion";
import { fps } from "../../constants";
import type { VideoTheme } from "../../themes";

export type ThoughtBubbleProps = {
  bubbleSize?: number;
  durationInFrames: number;
  imageSrc: string;
  style: VideoTheme;
  top?: number;
  x?: number;
};

export const ThoughtBubble: React.FC<ThoughtBubbleProps> = ({
  bubbleSize = 420,
  durationInFrames,
  imageSrc,
  style,
  top = 250,
  x = 550,
}) => {
  const frame = useCurrentFrame();
  const finish = Math.max(1, Math.round(durationInFrames * 0.6));
  const reveal = spring({
    frame,
    fps,
    durationInFrames: finish,
    config: { damping: 15, mass: 0.7, stiffness: 105 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          alignItems: "center",
          background: style.surfaceColor,
          border: `${style.strokeWidth}px solid ${style.outlineColor}`,
          borderRadius: "48% 52% 46% 54% / 44% 45% 55% 56%",
          display: "flex",
          filter: style.dropShadow,
          height: bubbleSize,
          justifyContent: "center",
          left: x,
          opacity: reveal,
          overflow: "hidden",
          position: "absolute",
          top,
          transform: `scale(${0.45 + reveal * 0.55})`,
          transformOrigin: "50% 70%",
          width: bubbleSize,
        }}
      >
        <Img
          src={imageSrc}
          style={{
            height: bubbleSize * 0.92,
            objectFit: "contain",
            width: bubbleSize * 0.75,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
