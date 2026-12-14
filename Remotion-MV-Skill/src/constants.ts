import lyricsData from "./lyricsData.json";

export const fps = 30;

// 120 BPM：每拍 60 / 120 = 0.5 秒，即 15 帧。
export const beat = 15;

export const TOTAL_DURATION_IN_FRAMES = Math.ceil(
  Math.max(...lyricsData.map((line) => line.end)) * fps,
);
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

