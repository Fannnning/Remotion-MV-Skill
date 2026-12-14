import { Easing } from "remotion";
import type { VideoTheme } from "../types";

export const healingTheme: VideoTheme = {
  name: "healing",
  bgColor: "#F7E7CE",
  skyTopColor: "#B9D9D4",
  skyBottomColor: "#F9D6B2",
  surfaceColor: "#FFF7E8",
  textColor: "#FFFBF2",
  accentColor: "#D98669",
  secondaryAccentColor: "#E9B95D",
  moonColor: "#FFEBA8",
  moonShadeColor: "#D7B36A",
  foamColor: "#FFF8E9",
  waveColors: ["#91C6C4", "#72B0B4", "#5A94A2", "#477989"],
  boatBackColor: "#C89A6A",
  boatFrontColor: "#FFF0D2",
  boatSideColor: "#E7C28E",
  boatStrokeColor: "#6D5140",
  outlineColor: "#51453F",
  shadowColor: "#6E584B",
  strokeWidth: 4,
  dropShadow: "drop-shadow(5px 7px 0 rgba(91, 68, 54, 0.25))",
  fontFamily: '"Microsoft YaHei", "Yuanti SC", sans-serif',
  easing: {
    inOut: Easing.inOut(Easing.cubic),
    out: Easing.out(Easing.cubic),
  },
};
