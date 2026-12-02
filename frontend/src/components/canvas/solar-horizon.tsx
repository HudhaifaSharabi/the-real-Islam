"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const SolarHorizonScene = dynamic(() => import("./solar-horizon-scene"), {
  ssr: false,
  loading: () => null,
});

/**
 * Progressive-enhancement wrapper for the Three.js Hero Canvas:
 * - Zero SSR blocking (First Paint renders immediately in HTML/CSS)
 * - Skips WebGL completely when user enables prefers-reduced-motion
 * - Adapts live to Light Mode (60% Alabaster) & Dark Mode (60% Midnight Navy)
 */
export function SolarHorizon() {
  const { resolvedTheme } = useTheme();
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      setCanRenderWebGL(true);
    }, 120);

    return () => window.clearTimeout(timer);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Pure CSS 10% Solar Dawn Glow fallback (instant First Paint, zero JS cost) */}
      <div className="absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--accent-solar-glow)_0%,transparent_68%)] blur-2xl" />

      {canRenderWebGL && (
        <div className="h-full w-full opacity-90 transition-opacity duration-1000">
          <SolarHorizonScene isDark={isDark} />
        </div>
      )}
    </div>
  );
}
