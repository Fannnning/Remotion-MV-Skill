import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
} from "remotion";
import { fps } from "./constants";
import lyricsData from "./lyricsData.json";

type LyricCue = {
  from: number;
  durationInFrames: number;
  text: string;
  final?: boolean;
};

const LYRICS: LyricCue[] = lyricsData.map((line, index) => {
  const from = Math.round(line.start * fps);
  const end = Math.round(line.end * fps);

  return {
    from,
    durationInFrames: Math.max(1, end - from),
    text: line.text,
    final: index === lyricsData.length - 1,
  };
});

const LyricLine: React.FC<{
  durationInFrames: number;
  final?: boolean;
  text: string;
}> = ({ durationInFrames, final = false, text }) => {
  const frame = useCurrentFrame();
  const entrance = spring({
    frame,
    fps,
    config: {
      damping: 17,
      mass: 0.72,
      stiffness: 118,
    },
  });
  const translateY = interpolate(entrance, [0, 1], [38, 0]);
  const fadeFrames = Math.min(
    36,
    Math.max(3, Math.round(durationInFrames * 0.3)),
  );
  const fadeOut = final
    ? interpolate(
        frame,
        [durationInFrames - fadeFrames, durationInFrames - 1],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )
    : 1;

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "flex-end",
        padding: "0 80px 156px",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          color: "#ffffff",
          fontFamily:
            '"M PLUS Rounded 1c", "Microsoft YaHei", "Yuanti SC", sans-serif',
          fontSize: 58,
          fontWeight: 700,
          letterSpacing: "0.04em",
          lineHeight: 1.38,
          maxWidth: 920,
          opacity: entrance * fadeOut,
          textAlign: "center",
          textShadow:
            "0 3px 0 #0b2852, 0 6px 0 rgba(5, 20, 47, 0.92), 0 11px 26px rgba(0, 5, 18, 0.96)",
          transform: `translateY(${translateY}px)`,
          width: "100%",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const LyricsLayer: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 1000 }}>
      {LYRICS.map((cue) => (
        <Sequence
          key={`${cue.from}-${cue.text}`}
          durationInFrames={cue.durationInFrames}
          from={cue.from}
          name={`歌词 ${cue.from}`}
        >
          <LyricLine
            durationInFrames={cue.durationInFrames}
            final={cue.final}
            text={cue.text}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
