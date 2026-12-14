import React from "react";
import { Img, staticFile } from "remotion";
import type { VideoTheme } from "../themes";

type BoatWithBoyProps = {
  opacity?: number;
  rotation?: number;
  scale?: number;
  theme: VideoTheme;
  x: number;
  y: number;
};

export const BoatWithBoy: React.FC<BoatWithBoyProps> = ({
  opacity = 1,
  rotation = 0,
  scale = 1,
  theme,
  x,
  y,
}) => {
  return (
    <div
      style={{
        height: 250,
        left: x,
        opacity,
        pointerEvents: "none",
        position: "absolute",
        top: y,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
        transformOrigin: "50% 82%",
        width: 240,
      }}
    >
      <Img
        src={staticFile("assets/characters/boy.png")}
        style={{
          filter: theme.dropShadow,
          height: 184,
          left: 50,
          objectFit: "contain",
          position: "absolute",
          top: 0,
          width: 145,
        }}
      />
      <svg
        height={130}
        style={{
          bottom: 0,
          filter: theme.dropShadow,
          left: 0,
          position: "absolute",
        }}
        viewBox="0 0 240 130"
        width={240}
      >
        <path
          d="M 10 40 L 230 40 L 180 104 Q 120 130 61 104 Z"
          fill={theme.boatSideColor}
          stroke={theme.boatStrokeColor}
          strokeLinejoin="round"
          strokeWidth={theme.strokeWidth}
        />
        <path
          d="M 10 40 L 120 40 L 117 119 Q 80 116 61 104 Z"
          fill={theme.boatBackColor}
          stroke={theme.boatStrokeColor}
          strokeLinejoin="round"
          strokeWidth={theme.strokeWidth}
        />
        <path
          d="M 120 40 L 230 40 L 180 104 Q 146 117 117 119 Z"
          fill={theme.boatFrontColor}
          stroke={theme.boatStrokeColor}
          strokeLinejoin="round"
          strokeWidth={theme.strokeWidth}
        />
      </svg>
    </div>
  );
};
