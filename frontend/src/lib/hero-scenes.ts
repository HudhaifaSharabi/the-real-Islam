export type HeroSceneKey = "night" | "dawn";

export interface HeroSceneLayers {
  /** Layer 1 (Back / Z-far): City skyline visible through the cut-out windows */
  background: string;
  /** Layer 2 (Mid / Z-0): Main bedroom with transparent cut-out windows */
  midground: string;
  /** Layer 3 (Front / Z-near): Half-open foreground door & depth silhouette */
  foreground: string;
  /** Optional grayscale depth map for future WebGL micro-3D displacement on Layer 2 */
  depthMap?: string;
}

export interface HeroSceneConfig {
  key: HeroSceneKey;
  chapterTag: string;
  label: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  subline: string;
  ctaLabel: string;
  /**
   * Set to true once the dedicated Scene 2 (illuminated peaceful room) 3-layer
   * assets are added under /public/hero/scene-2/. Until then, Scene 2 applies
   * a cinematic volumetric dawn light-sweep over the room seamlessly.
   */
  hasCustomLayers: boolean;
  layers: HeroSceneLayers;
}

export const HERO_SCENES: Record<HeroSceneKey, HeroSceneConfig> = {
  night: {
    key: "night",
    chapterTag: "01",
    label: "In the Quiet",
    eyebrow: "Chapter I · 3:14 AM",
    headline: "Even in a crowded world,",
    highlight: "the heart still searches in silence.",
    subline:
      "You are not alone in the questions you carry when the room goes quiet.",
    ctaLabel: "Request Private Group Access",
    hasCustomLayers: true,
    layers: {
      background: "/hero/scene-1/city-night.webp",
      midground: "/hero/scene-1/room-dark.webp",
      foreground: "/hero/scene-1/door-foreground.webp",
    },
  },
  dawn: {
    key: "dawn",
    chapterTag: "02",
    label: "The Dawn",
    eyebrow: "Chapter II · Morning Light",
    headline: "Until one honest moment",
    highlight: "lets the dawn walk in.",
    subline:
      "Discover the peace of knowing your Creator directly—through calm, respectful conversation.",
    ctaLabel: "Step Into a Private Circle",
    // Flip to true once scene-2/city-dawn.webp, room-light.webp, door-light.webp are added
    hasCustomLayers: false,
    layers: {
      background: "/hero/scene-2/city-dawn.webp",
      midground: "/hero/scene-2/room-light.webp",
      foreground: "/hero/scene-2/door-light.webp",
    },
  },
};

export const SCENE_AUTO_TRANSITION_MS = 7500;
