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
  /** Short 3–5 word phrase speaking directly to the visitor's state */
  phrase: string;
  /** Highlighted word rendered in Solar Amber (#FD9A01) */
  accentWord: string;
  ctaLabel: string;
  hasCustomLayers: boolean;
  layers: HeroSceneLayers;
}

export const HERO_SCENES: Record<HeroSceneKey, HeroSceneConfig> = {
  night: {
    key: "night",
    phrase: "Still searching for",
    accentWord: "peace?",
    ctaLabel: "Talk Privately",
    hasCustomLayers: true,
    layers: {
      background: "/hero/scene-1/city-night.jpg",
      midground: "/hero/scene-1/Midtown-Room-Night.png",
      foreground: "/hero/scene-1/door-foreground.webp",
    },
  },
  dawn: {
    key: "dawn",
    phrase: "Peace was waiting",
    accentWord: "here.",
    ctaLabel: "Talk Privately",
    hasCustomLayers: true,
    layers: {
      background: "/hero/scene-2/03-City.png",
      midground: "/hero/scene-2/02-Room.png",
      foreground: "/hero/scene-2/01-Foreground.png",
    },
  },
};

export const SCENE_AUTO_TRANSITION_MS = 5500;
