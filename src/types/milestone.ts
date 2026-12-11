export type PosterRatio = "1:1" | "9:16";

export type PhotoShape = "circle" | "arch" | "rounded";

export type ThemeId =
  | "pastel-safari"
  | "sky-cloud"
  | "peachy-blossom"
  | "warm-boho";

export type HeaderStyle = "IM_ONE" | "ONE";

export interface MilestoneData {
  childName: string;
  birthDate: string;
  weight: string;
  height: string;
  teethCount: number;
  firstWords: string[];
  favoriteFoods: string[];
  hobbies: string[];
  skills: string[];
  photoDataUrl: string | null;
  photoZoom: number;
  photoPanX: number;
  photoPanY: number;
  photoShape: PhotoShape;
  ratio: PosterRatio;
  themeId: ThemeId;
  headerStyle: HeaderStyle;
}

export interface PosterTheme {
  id: ThemeId;
  name: string;
  subtitle: string;
  swatches: [string, string, string];
  posterBg: string;
  posterBgGradient: string;
  cardBg: string;
  cardBorder: string;
  statsBg: string;
  primary: string;
  primarySoft: string;
  secondary: string;
  secondarySoft: string;
  textMain: string;
  textMuted: string;
  badgeBg: string;
  badgeText: string;
  frameOuter: string;
  frameInner: string;
  watermarkBg: string;
  watermarkText: string;
}
