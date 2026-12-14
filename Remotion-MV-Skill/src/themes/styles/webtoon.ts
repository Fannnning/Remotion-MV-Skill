import { Easing } from "remotion";
import type { VideoTheme } from "../types";

export const webtoonTheme: VideoTheme = {
  name: "webtoon",
  bgColor: "#171D2B",
  skyTopColor: "#222B43",
  skyBottomColor: "#526485",
  surfaceColor: "#FFF7EE",
  textColor: "#FFFFFF",
  accentColor: "#F06F74",
  secondaryAccentColor: "#FFD166",
  moonColor: "#FFF0B8",
  moonShadeColor: "#CFB78A",
  foamColor: "#DDEAF4",
  waveColors: ["#42617F", "#334E6D", "#263E5C", "#1A2D45"],
  boatBackColor: "#C8A47D",
  boatFrontColor: "#FFF4DB",
  boatSideColor: "#E8C9A0",
  boatStrokeColor: "#20222B",
  outlineColor: "#16141A",
  shadowColor: "#090A0E",
  strokeWidth: 3,
  dropShadow: "drop-shadow(4px 6px 0 rgba(22, 20, 26, 0.34))",
  fontFamily: '"Arial Rounded MT Bold", "Microsoft YaHei", sans-serif',
  easing: {
    inOut: Easing.inOut(Easing.sin),
    out: Easing.out(Easing.quad),
  },
};
