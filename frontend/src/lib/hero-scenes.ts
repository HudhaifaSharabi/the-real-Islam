export type HeroSceneKey = "night" | "dawn";

export interface HeroSceneLayers {
  /** Layer 1 (Z-far): City skyline visible through cut-out windows */
  background: string;
  /** Layer 2 (Z-mid): Main room with transparent cut-out windows */
  midground: string;
  /** Layer 3 (Z-near): Foreground half-open door & depth silhouette */
  foreground: string;
  /** Optional grayscale depth map for Layer 2 micro-3D WebGL displacement */
  depthMap?: string;
}

export interface HeroSceneConfig {
  key: HeroSceneKey;
  /** Deep psychological 3–4 word ALL-CAPS pair capturing before/after inner state */
  lineOne: string;
  lineTwo: string;
  ctaLabel: string;
  layers: HeroSceneLayers;
}

export const HERO_SCENES: Record<HeroSceneKey, HeroSceneConfig> = {
  night: {
    key: "night",
    lineOne: "EVERYTHING OUTSIDE.",
    lineTwo: "EMPTY INSIDE.",
    ctaLabel: "Open The Door",
    layers: {
      background: "/hero/scene-1/city-night.jpg",
      midground: "/hero/scene-1/Midtown-Room-Night.png",
      foreground: "/hero/scene-1/door-foreground.webp",
    },
  },
  dawn: {
    key: "dawn",
    lineOne: "THE HEART",
    lineTwo: "CAME HOME.",
    ctaLabel: "Talk Privately",
    layers: {
      background: "/hero/scene-2/03-City.png",
      midground: "/hero/scene-2/02-Room.png",
      foreground: "/hero/scene-2/01-Foreground.png",
    },
  },
};
