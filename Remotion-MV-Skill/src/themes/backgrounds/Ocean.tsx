import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type { BackgroundProps } from "../types";

export const Ocean: React.FC<BackgroundProps> = ({ durationInFrames, style }) => {
  const frame = useCurrentFrame();
  const finish = Math.max(1, Math.round(durationInFrames * 0.6));
  const wave = interpolate(frame, [0, finish], [18, 0], {
    easing: style.easing.out,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: style.bgColor }}>
      <svg height="100%" viewBox="0 0 1080 1920" width="100%">
        <defs>
          <linearGradient id="bg-ocean-sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={style.skyTopColor} />
            <stop offset="100%" stopColor={style.skyBottomColor} />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#bg-ocean-sky)" />
        <circle cx={780} cy={460} fill={style.moonColor} opacity={0.3} r={300} />
        <circle cx={780} cy={460} fill={style.moonColor} r={180} />
        {[0, 1, 2, 3].map((index) => (
          <path
            key={index}
            d={`M -40 ${1160 + index * 165 + wave + Math.sin(frame / 20 + index) * 5} Q 260 ${1110 + index * 170} 540 ${1170 + index * 160} T 1120 ${1160 + index * 165}`}
            fill={style.waveColors[index]}
            opacity={0.72}
            stroke={style.outlineColor}
            strokeWidth={style.strokeWidth}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
