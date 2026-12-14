import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { BackgroundProps } from "../types";

export const Forest: React.FC<BackgroundProps> = ({ style }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: style.bgColor }}>
      <svg height="100%" viewBox="0 0 1080 1920" width="100%">
        <defs>
          <linearGradient id="bg-forest" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={style.skyTopColor} />
            <stop offset="100%" stopColor={style.skyBottomColor} />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#bg-forest)" />
        {[0, 1, 2, 3, 4, 5].map((index) => {
          const x = 80 + index * 185;
          return (
            <g key={index} opacity={0.48 + index * 0.07}>
              <path d={`M ${x + 52} 550 L ${x - 28} 1920 L ${x + 132} 1920 Z`} fill={style.outlineColor} />
              <path d={`M ${x + 52} 240 L ${x - 84} 920 L ${x + 188} 920 Z`} fill={style.waveColors[2]} />
              <path d={`M ${x + 52} 430 L ${x - 58} 1050 L ${x + 162} 1050 Z`} fill={style.waveColors[2]} />
            </g>
          );
        })}
        {[120, 280, 450, 680, 820, 960].map((x, index) => (
          <circle
            key={x}
            cx={x + Math.sin(frame / 14 + index) * 12}
            cy={740 - index * 43 + Math.cos(frame / 16 + index) * 10}
            fill={style.secondaryAccentColor}
            opacity={0.45 + Math.sin(frame / 8 + index) * 0.2}
            r={5 + (index % 2) * 3}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
