import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { BackgroundProps } from "../types";

const BUILDINGS = [
  [0, 920, 170, 1000],
  [150, 760, 150, 1160],
  [290, 1010, 190, 910],
  [470, 690, 170, 1230],
  [625, 890, 150, 1030],
  [765, 770, 170, 1150],
  [920, 950, 180, 970],
] as const;

export const City: React.FC<BackgroundProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const glow = 0.35 + Math.sin(frame / 18) * 0.08;

  return (
    <AbsoluteFill style={{ backgroundColor: style.bgColor }}>
      <svg height="100%" viewBox="0 0 1080 1920" width="100%">
        <defs>
          <linearGradient id="bg-city" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={style.skyTopColor} />
            <stop offset="100%" stopColor={style.skyBottomColor} />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#bg-city)" />
        <circle cx={760} cy={360} fill={style.secondaryAccentColor} opacity={glow} r={240} />
        {BUILDINGS.map(([x, y, width, height], index) => (
          <g key={x}>
            <rect
              x={x}
              y={y}
              width={width}
              height={height}
              fill={style.outlineColor}
              opacity={0.84}
              stroke={style.outlineColor}
              strokeWidth={style.strokeWidth}
            />
            {Array.from({ length: 12 }).map((_, windowIndex) => (
              <rect
                key={windowIndex}
                x={x + 24 + (windowIndex % 3) * 42}
                y={y + 36 + Math.floor(windowIndex / 3) * 68}
                width={22}
                height={30}
                fill={style.secondaryAccentColor}
                opacity={0.28 + ((windowIndex + index) % 3) * 0.18}
              />
            ))}
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
