import { Easing } from "remotion";
import type { VideoTheme } from "../types";

export const papercutTheme: VideoTheme = {
  name: "papercut",
  bgColor: "#0B1F36",
  skyTopColor: "#041225",
  skyBottomColor: "#123B55",
  surfaceColor: "#F3D8A2",
  textColor: "#FFFDF5",
  accentColor: "#E97955",
  secondaryAccentColor: "#F3B64F",
  moonColor: "#F5D783",
  moonShadeColor: "#C39D55",
  foamColor: "#D4E7DF",
  waveColors: ["#2D6174", "#224E66", "#183B55", "#0D263D"],
  boatBackColor: "#C69763",
  boatFrontColor: "#F6E5BC",
  boatSideColor: "#EACF9C",
  boatStrokeColor: "#65452F",
  outlineColor: "#07131F",
  shadowColor: "#020B16",
  strokeWidth: 6,
  dropShadow: "drop-shadow(8px 10px 0 rgba(2, 10, 20, 0.55))",
  fontFamily:
    '"M PLUS Rounded 1c", "Microsoft YaHei", "Yuanti SC", sans-serif',
  easing: {
    inOut: Easing.inOut(Easing.cubic),
    out: Easing.out(Easing.cubic),
  },
};
