#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const [, , inputArgument, outputArgument] = process.argv;

if (!inputArgument) {
  console.error(
    "Usage: node scripts/srt-to-lyrics.mjs <input.srt> [output.json]",
  );
  process.exit(1);
}

const inputPath = path.resolve(inputArgument);
const outputPath = path.resolve(
  outputArgument ?? path.join("src", "lyricsData.json"),
);

const parseTimestamp = (timestamp) => {
  const match = timestamp
    .trim()
    .match(/^(\d{1,2}):(\d{2}):(\d{2})[,.](\d{3})$/);

  if (!match) {
    throw new Error(`Invalid SRT timestamp: ${timestamp}`);
  }

  const [, hours, minutes, seconds, milliseconds] = match;

  return (
    Number(hours) * 3600 +
    Number(minutes) * 60 +
    Number(seconds) +
    Number(milliseconds) / 1000
  );
};

const cleanText = (text) =>
  text
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();

const source = await fs.readFile(inputPath, "utf8");
const blocks = source
  .replace(/^\uFEFF/, "")
  .replace(/\r\n/g, "\n")
  .split(/\n{2,}/)
  .map((block) => block.trim())
  .filter(Boolean);

const lyrics = [];

for (const block of blocks) {
  const lines = block.split("\n");
  const timestampIndex = lines.findIndex((line) => line.includes("-->"));

  if (timestampIndex === -1) {
    continue;
  }

  const [startRaw, endRaw] = lines[timestampIndex]
    .split("-->")
    .map((value) => value.trim());
  const text = cleanText(lines.slice(timestampIndex + 1).join(" "));

  if (!text) {
    continue;
  }

  const start = parseTimestamp(startRaw);
  const end = parseTimestamp(endRaw);

  if (end <= start) {
    throw new Error(`Cue end must be after start: ${startRaw} --> ${endRaw}`);
  }

  lyrics.push({ text, start, end });
}

lyrics.sort((left, right) => left.start - right.start);

await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.writeFile(outputPath, `${JSON.stringify(lyrics, null, 2)}\n`, "utf8");

console.log(`Wrote ${lyrics.length} lyric cues to ${outputPath}`);
