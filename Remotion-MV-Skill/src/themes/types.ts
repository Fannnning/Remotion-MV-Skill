import type React from "react";

export type ThemeEasing = (input: number) => number;

export type VideoTheme = {
  accentColor: string;
  bgColor: string;
  boatBackColor: string;
  boatFrontColor: string;
  boatSideColor: string;
  boatStrokeColor: string;
  dropShadow: string;
  easing: {
    inOut: ThemeEasing;
    out: ThemeEasing;
  };
  fontFamily: string;
  foamColor: string;
  moonColor: string;
  moonShadeColor: string;
  name: string;
  outlineColor: string;
  secondaryAccentColor: string;
  shadowColor: string;
  skyBottomColor: string;
  skyTopColor: string;
  strokeWidth: number;
  surfaceColor: string;
  textColor: string;
  waveColors: [string, string, string, string];
};

export type BackgroundProps = {
  durationInFrames: number;
  style: VideoTheme;
};

export type BackgroundComponent = React.FC<BackgroundProps>;

export type SceneProps = {
  background?: BackgroundComponent;
  durationInFrames?: number;
  style?: VideoTheme;
};
