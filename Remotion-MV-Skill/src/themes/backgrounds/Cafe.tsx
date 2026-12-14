import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { BackgroundProps } from "../types";

export const Cafe: React.FC<BackgroundProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const glow = 0.5 + Math.sin(frame / 16) * 0.08;

  return (
    <AbsoluteFill style={{ backgroundColor: style.bgColor }}>
      <svg height="100%" viewBox="0 0 1080 1920" width="100%">
        <defs>
          <linearGradient id="bg-cafe" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={style.skyTopColor} />
            <stop offset="100%" stopColor={style.skyBottomColor} />
          </linearGradient>
          <radialGradient id="bg-cafe-lamp">
            <stop offset="0%" stopColor={style.secondaryAccentColor} stopOpacity={0.62} />
            <stop offset="100%" stopColor={style.secondaryAccentColor} stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#bg-cafe)" />
        <rect x={120} y={210} width={840} height={720} rx={28} fill={style.outlineColor} opacity={0.2} stroke={style.outlineColor} strokeWidth={style.strokeWidth} />
        <path d="M 540 210 L 540 930 M 120 570 L 960 570" stroke={style.outlineColor} strokeWidth={style.strokeWidth} opacity={0.24} />
        <path d="M 0 1270 L 1080 1270 L 1080 1920 L 0 1920 Z" fill={style.surfaceColor} opacity={0.7} />
        {[230, 540, 850].map((x, index) => (
          <g key={x}>
            <path d={`M ${x} 0 L ${x} ${210 + index * 35}`} stroke={style.outlineColor} strokeWidth={6} />
            <circle cx={x} cy={270 + index * 35} fill="url(#bg-cafe-lamp)" opacity={glow} r={120} />
            <circle cx={x} cy={270 + index * 35} fill={style.secondaryAccentColor} r={24} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
