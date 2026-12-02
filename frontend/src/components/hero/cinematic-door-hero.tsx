"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Eye,
  Lock,
  Moon,
  Pause,
  Play,
  Sun,
} from "lucide-react";
import { MagneticButton } from "@/components/motion/magnetic-button";
import {
  HERO_SCENES,
  SCENE_AUTO_TRANSITION_MS,
  type HeroSceneKey,
} from "@/lib/hero-scenes";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface CinematicDoorHeroProps {
  onOpenRequest: () => void;
}

const AMBIENT_MOTES = [
  { left: "18%", top: "36%", size: 3, delay: "0s", duration: "9s" },
  { left: "26%", top: "54%", size: 2, delay: "1.6s", duration: "11s" },
  { left: "34%", top: "42%", size: 2.5, delay: "0.8s", duration: "10s" },
  { left: "48%", top: "62%", size: 2, delay: "2.4s", duration: "12s" },
  { left: "55%", top: "48%", size: 3, delay: "1.1s", duration: "8.5s" },
  { left: "62%", top: "35%", size: 2, delay: "3.1s", duration: "10.5s" },
  { left: "22%", top: "68%", size: 2.5, delay: "2.1s", duration: "9.5s" },
  { left: "42%", top: "30%", size: 2, delay: "0.4s", duration: "11.5s" },
];

/**
 * Awwwards-Grade 3-Layer POV Doorway Hero ("Looking Into the Room"):
 * - Layer 1 (Z-far):  City skyline visible through cut-out window panes (slowest parallax)
 * - Layer 2 (Z-mid):  Bedroom & subject with bedside lamp glow & unobstructed right wall for copy
 * - Layer 3 (Z-near): Half-open foreground door & dresser edge (fastest parallax + scroll doorway push)
 * - Full 60fps GSAP quickTo mouse interaction + Volumetric Night->Dawn light sweep transition
 * - Ready for instant drop-in of Scene 2 illuminated 3-layer assets & optional Depth Map
 */
export function CinematicDoorHero({ onOpenRequest }: CinematicDoorHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Parallax & entrance refs for the 3 Z-depth layers
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const wallCopyRef = useRef<HTMLDivElement>(null);
  const cursorAuraRef = useRef<HTMLDivElement>(null);
  const dawnSweepRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  const [activeScene, setActiveScene] = useState<HeroSceneKey>("night");
  const [autoPlay, setAutoPlay] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  const scene = HERO_SCENES[activeScene];
  const nightLayers = HERO_SCENES.night.layers;
  const dawnConfig = HERO_SCENES.dawn;
  const isDawn = activeScene === "dawn";

  // Trigger volumetric sunrise sweep animation when switching scenes
  const switchScene = useCallback((next: HeroSceneKey) => {
    setActiveScene((prev) => {
      if (prev === next) return prev;
      if (dawnSweepRef.current) {
        gsap.fromTo(
          dawnSweepRef.current,
          { opacity: 0, xPercent: -35 },
          {
            opacity: next === "dawn" ? 0.72 : 0.25,
            xPercent: 45,
            duration: 1.7,
            ease: "power2.inOut",
            onComplete: () => {
              if (dawnSweepRef.current) {
                gsap.to(dawnSweepRef.current, {
                  opacity: 0,
                  duration: 0.75,
                  ease: "power2.out",
                });
              }
            },
          }
        );
      }
      return next;
    });
  }, []);

  // Auto-transition timeline from Scene 1 (Night) -> Scene 2 (Dawn)
  useEffect(() => {
    if (!autoPlay) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    if (progressFillRef.current) {
      gsap.killTweensOf(progressFillRef.current);
      gsap.fromTo(
        progressFillRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: SCENE_AUTO_TRANSITION_MS / 1000,
          ease: "none",
        }
      );
    }

    const timer = window.setTimeout(() => {
      switchScene(activeScene === "night" ? "dawn" : "night");
    }, SCENE_AUTO_TRANSITION_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [activeScene, autoPlay, switchScene]);

  // Opening Doorway Push-In Choreography + ScrollTrigger "Step Through the Door" Exit
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Opening Cinema Push-In (viewer leans in behind the half-open door)
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (fgLayerRef.current) {
        intro.fromTo(
          fgLayerRef.current,
          { scale: 1.16, x: 32, opacity: 0.7 },
          { scale: 1.06, x: 0, opacity: 1, duration: 1.9 },
          0
        );
      }

      if (midLayerRef.current) {
        intro.fromTo(
          midLayerRef.current,
          { scale: 1.09, opacity: 0.85 },
          { scale: 1.04, opacity: 1, duration: 2.1 },
          0
        );
      }

      if (bgLayerRef.current) {
        intro.fromTo(
          bgLayerRef.current,
          { scale: 1.12 },
          { scale: 1.06, duration: 2.3 },
          0
        );
      }

      if (wallCopyRef.current) {
        intro.fromTo(
          wallCopyRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2 },
          0.55
        );
      }

      // 2. ScrollTrigger: Stepping through the doorway into the rest of the site
      if (fgLayerRef.current) {
        gsap.to(fgLayerRef.current, {
          xPercent: 8,
          scale: 1.2,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (midLayerRef.current) {
        gsap.to(midLayerRef.current, {
          scale: 1.12,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      if (bgLayerRef.current) {
        gsap.to(bgLayerRef.current, {
          yPercent: 10,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // 60fps GSAP quickTo Multi-Layer 3D Mouse Parallax ("Peeking Behind the Door")
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isCoarse || prefersReduced) return;

    const bgX = bgLayerRef.current
      ? gsap.quickTo(bgLayerRef.current, "x", { duration: 1.1, ease: "power3.out" })
      : null;
    const bgY = bgLayerRef.current
      ? gsap.quickTo(bgLayerRef.current, "y", { duration: 1.1, ease: "power3.out" })
      : null;

    const midX = midLayerRef.current
      ? gsap.quickTo(midLayerRef.current, "x", { duration: 0.9, ease: "power3.out" })
      : null;
    const midY = midLayerRef.current
      ? gsap.quickTo(midLayerRef.current, "y", { duration: 0.9, ease: "power3.out" })
      : null;
    const midRotY = midLayerRef.current
      ? gsap.quickTo(midLayerRef.current, "rotateY", { duration: 0.95, ease: "power3.out" })
      : null;
    const midRotX = midLayerRef.current
      ? gsap.quickTo(midLayerRef.current, "rotateX", { duration: 0.95, ease: "power3.out" })
      : null;

    const wallX = wallCopyRef.current
      ? gsap.quickTo(wallCopyRef.current, "x", { duration: 0.9, ease: "power3.out" })
      : null;
    const wallY = wallCopyRef.current
      ? gsap.quickTo(wallCopyRef.current, "y", { duration: 0.9, ease: "power3.out" })
      : null;

    const fgX = fgLayerRef.current
      ? gsap.quickTo(fgLayerRef.current, "x", { duration: 0.72, ease: "power3.out" })
      : null;
    const fgY = fgLayerRef.current
      ? gsap.quickTo(fgLayerRef.current, "y", { duration: 0.72, ease: "power3.out" })
      : null;
    const fgRotY = fgLayerRef.current
      ? gsap.quickTo(fgLayerRef.current, "rotateY", { duration: 0.78, ease: "power3.out" })
      : null;

    const auraX = cursorAuraRef.current
      ? gsap.quickTo(cursorAuraRef.current, "x", { duration: 0.55, ease: "power2.out" })
      : null;
    const auraY = cursorAuraRef.current
      ? gsap.quickTo(cursorAuraRef.current, "y", { duration: 0.55, ease: "power2.out" })
      : null;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      // Normalized -1 .. +1 from viewport center
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      setHasInteracted(true);

      // Layer 1 (Distant City behind Window): subtle counter-depth for true window optics
      bgX?.(-nx * 14);
      bgY?.(-ny * 8);

      // Layer 2 (Main Bedroom & Subject): grounded mid-depth 3D perspective
      midX?.(-nx * 28);
      midY?.(-ny * 14);
      midRotY?.(nx * 1.5);
      midRotX?.(-ny * 0.9);

      // Wall editorial copy rides subtly on the same Z-plane as the room wall
      wallX?.(-nx * 24);
      wallY?.(-ny * 12);

      // Layer 3 (Foreground Half-Open Door): strongest foreground shift + subtle door hinge perspective
      fgX?.(-nx * 62);
      fgY?.(-ny * 26);
      fgRotY?.(nx * 3.2);

      // Soft ambient lamp/gaze aura following the viewer's focus
      auraX?.(e.clientX - rect.left);
      auraY?.(e.clientY - rect.top);
    };

    const handleMouseLeave = () => {
      bgX?.(0);
      bgY?.(0);
      midX?.(0);
      midY?.(0);
      midRotY?.(0);
      midRotX?.(0);
      wallX?.(0);
      wallY?.(0);
      fgX?.(0);
      fgY?.(0);
      fgRotY?.(0);
    };

    section.addEventListener("mousemove", handleMouseMove, { passive: true });
    section.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="The Real Islam — Interactive Visual Prologue"
      className="relative h-screen min-h-[680px] max-h-[1080px] w-full overflow-hidden bg-[#011224] text-alabaster select-none"
    >
      {/* ====================================================================
          3D PERSPECTIVE STAGE (3 PHYSICAL ALPHA DEPTH LAYERS)
         ==================================================================== */}
      <div
        ref={stageRef}
        className="relative h-full w-full [perspective:1400px] [transform-style:preserve-3d]"
      >
        {/* ------------------------------------------------------------------
            LAYER 1 (Z-FAR): CITY SKYLINE VISIBLE THROUGH CUT-OUT WINDOWS
           ------------------------------------------------------------------ */}
        <div
          ref={bgLayerRef}
          className="pointer-events-none absolute -inset-[7%] z-10 will-change-transform"
        >
          <Image
            src={nightLayers.background}
            alt="Nighttime western city skyline visible through bedroom windows"
            fill
            priority
            sizes="115vw"
            className={cn(
              "object-cover object-left transition-all duration-[1800ms] ease-out",
              isDawn && !dawnConfig.hasCustomLayers
                ? "brightness-[1.35] contrast-[1.04] saturate-[1.12] sepia-[0.28]"
                : "brightness-[0.95] contrast-[1.06]"
            )}
          />

          {/* Scene 2 Custom Background Crossfade (activates automatically once scene-2 assets exist) */}
          {dawnConfig.hasCustomLayers && (
            <Image
              src={dawnConfig.layers.background}
              alt="Golden sunrise over the city skyline"
              fill
              sizes="115vw"
              className={cn(
                "object-cover object-left transition-opacity duration-[1800ms] ease-out",
                isDawn ? "opacity-100" : "opacity-0"
              )}
            />
          )}

          {/* 60-30-10 Midnight Navy / Dawn Golden Horizon Atmospheric Wash on Skyline */}
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 transition-all duration-[1800ms] ease-out",
              isDawn
                ? "bg-[radial-gradient(ellipse_at_24%_30%,rgba(253,154,1,0.58)_0%,rgba(248,247,244,0.34)_38%,rgba(1,26,51,0.22)_100%)]"
                : "bg-[linear-gradient(180deg,rgba(1,26,51,0.36)_0%,rgba(1,26,51,0.12)_55%,rgba(1,26,51,0.45)_100%)]"
            )}
          />
        </div>

        {/* ------------------------------------------------------------------
            VOLUMETRIC DAWN SUNLIGHT SHAFTS (POURING THROUGH LEFT WINDOWS)
           ------------------------------------------------------------------ */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-[18] transition-opacity duration-[1900ms] ease-out",
            isDawn ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="absolute -left-[10%] top-[6%] h-[92%] w-[78%] -rotate-[12deg] bg-[radial-gradient(ellipse_at_12%_24%,rgba(253,154,1,0.42)_0%,rgba(248,247,244,0.2)_34%,transparent_72%)] blur-2xl" />
          <div className="absolute left-[4%] top-[14%] h-[70%] w-[62%] -rotate-[16deg] bg-[linear-gradient(108deg,rgba(253,154,1,0.32)_0%,rgba(248,247,244,0.12)_42%,transparent_74%)] blur-xl" />
        </div>

        {/* ------------------------------------------------------------------
            LAYER 2 (Z-MID): MAIN ROOM, SUBJECT, LAMP & UNOBSTRUCTED RIGHT WALL
           ------------------------------------------------------------------ */}
        <div
          ref={midLayerRef}
          className="pointer-events-none absolute -inset-[5.5%] z-20 will-change-transform [transform-style:preserve-3d]"
        >
          <Image
            src={nightLayers.midground}
            alt="Quiet dimly lit room with a woman sitting in silent reflection beside a bedside lamp and window"
            fill
            priority
            sizes="112vw"
            className={cn(
              "object-cover object-[28%_center] sm:object-center transition-all duration-[1800ms] ease-out",
              isDawn && !dawnConfig.hasCustomLayers
                ? "brightness-[1.32] contrast-[1.02] saturate-[1.06]"
                : "brightness-100"
            )}
          />

          {/* Scene 2 Custom Illuminated Room Crossfade (plug-and-play ready) */}
          {dawnConfig.hasCustomLayers && (
            <Image
              src={dawnConfig.layers.midground}
              alt="Warm sunlit peaceful room illuminated by morning light"
              fill
              sizes="112vw"
              className={cn(
                "object-cover object-[28%_center] sm:object-center transition-opacity duration-[1800ms] ease-out",
                isDawn ? "opacity-100" : "opacity-0"
              )}
            />
          )}

          {/* Living Bedside Lamp Warm Breathing Glow (10% Solar Amber #FD9A01) */}
          <div
            aria-hidden="true"
            className={cn(
              "absolute left-[54%] top-[53%] hidden h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(253,154,1,0.34)_0%,rgba(253,154,1,0.08)_48%,transparent_72%)] blur-xl transition-opacity duration-1000 md:block",
              isDawn ? "opacity-45" : "animate-[pulse_4.8s_ease-in-out_infinite] opacity-95"
            )}
          />

          {/* Ambient Floating Dust / Dawn Light Motes */}
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden"
          >
            {AMBIENT_MOTES.map((mote, i) => (
              <span
                key={i}
                style={{
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  animationDelay: mote.delay,
                  animationDuration: mote.duration,
                }}
                className={cn(
                  "absolute rounded-full transition-colors duration-1000 animate-[heroMote_10s_ease-in-out_infinite]",
                  isDawn
                    ? "bg-solar/85 shadow-[0_0_10px_rgba(253,154,1,0.8)]"
                    : "bg-alabaster/45 shadow-[0_0_6px_rgba(248,247,244,0.4)]"
                )}
              />
            ))}
          </div>
        </div>

        {/* Interactive Cursor Gaze Ambient Glow (Responsive to Viewer's Mouse) */}
        <div
          ref={cursorAuraRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-[22] hidden h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(253,154,1,0.12)_0%,rgba(248,247,244,0.03)_42%,transparent_70%)] blur-2xl lg:block"
        />

        {/* Volumetric Transition Light-Sweep Curtain (runs during Night <-> Dawn change) */}
        <div
          ref={dawnSweepRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 z-[24] w-[85%] skew-x-[-14deg] bg-[linear-gradient(90deg,transparent_0%,rgba(253,154,1,0.45)_45%,rgba(248,247,244,0.5)_58%,transparent_100%)] opacity-0 blur-2xl"
        />

        {/* Subtle Top Scrim (keeps transparent navbar crisp) + Mobile Bottom Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[23] h-36 bg-gradient-to-b from-[#011224]/80 via-[#011224]/30 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[23] h-64 bg-gradient-to-t from-[#011224]/92 via-[#011224]/55 to-transparent lg:h-40 lg:via-[#011224]/25"
        />

        {/* ------------------------------------------------------------------
            EDITORIAL WALL COPY & CTA (Z-25 — INSIDE THE CLEAN RIGHT DARK WALL,
            BEHIND THE FOREGROUND DOOR FRAME SO ZERO SUBJECT IS COVERED!)
           ------------------------------------------------------------------ */}
        <div
          ref={wallCopyRef}
          className="pointer-events-none absolute inset-x-0 bottom-20 z-[25] px-6 sm:px-10 lg:inset-auto lg:bottom-auto lg:left-[63%] lg:right-[11.5%] lg:top-[26%] lg:px-0"
        >
          <div className="pointer-events-auto max-w-md lg:max-w-[360px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.key}
                initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-solar">
                  <span className="h-1.5 w-1.5 rounded-full bg-solar" />
                  {scene.eyebrow}
                </span>

                <h1 className="mt-3.5 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-alabaster sm:text-4xl lg:text-[2.65rem]">
                  {scene.headline}{" "}
                  <span className="italic text-solar">{scene.highlight}</span>
                </h1>

                <p className="mt-4 text-sm leading-relaxed text-alabaster/78 sm:text-[15px]">
                  {scene.subline}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <MagneticButton
                    type="button"
                    onClick={onOpenRequest}
                    className="group inline-flex items-center gap-2 rounded-full bg-solar px-6 py-3.5 text-xs font-semibold text-navy shadow-[0_12px_32px_-8px_rgba(253,154,1,0.55)] transition-colors duration-300 hover:bg-[#ffa926] sm:text-sm cursor-pointer"
                  >
                    <span>{scene.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </MagneticButton>
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-[11px] tracking-wide text-alabaster/55">
                  <Lock className="h-3 w-3 text-solar/90" />
                  Private, invitation-only conversation groups
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ------------------------------------------------------------------
            LAYER 3 (Z-NEAR): FOREGROUND HALF-OPEN DOOR & DEPTH CORNER
            (pointer-events-none so it frames the room in 3D without blocking clicks!)
           ------------------------------------------------------------------ */}
        <div
          ref={fgLayerRef}
          className="pointer-events-none absolute -inset-[8%] z-30 origin-right will-change-transform"
        >
          <Image
            src={nightLayers.foreground}
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="118vw"
            className={cn(
              "object-cover object-right drop-shadow-[-18px_0_32px_rgba(1,14,28,0.85)] transition-all duration-[1800ms] ease-out",
              isDawn && !dawnConfig.hasCustomLayers
                ? "brightness-[1.28] sepia-[0.18]"
                : "brightness-100"
            )}
          />

          {dawnConfig.hasCustomLayers && (
            <Image
              src={dawnConfig.layers.foreground}
              alt=""
              aria-hidden="true"
              fill
              sizes="118vw"
              className={cn(
                "object-cover object-right drop-shadow-[-18px_0_32px_rgba(1,14,28,0.45)] transition-opacity duration-[1800ms] ease-out",
                isDawn ? "opacity-100" : "opacity-0"
              )}
            />
          )}
        </div>
      </div>

      {/* ====================================================================
          BOTTOM CINEMA HUD: SCENE SWITCHER (NIGHT -> DAWN) + CURSOR HINT
         ==================================================================== */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-[35] px-5 sm:bottom-6 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {/* Scene 1 <-> Scene 2 Interactive Timeline Control */}
          <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-alabaster/15 bg-navy/70 p-1.5 backdrop-blur-xl">
            <button
              type="button"
              onClick={() => switchScene("night")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wide transition-all cursor-pointer",
                activeScene === "night"
                  ? "bg-alabaster text-navy"
                  : "text-alabaster/70 hover:text-alabaster"
              )}
            >
              <Moon className="h-3 w-3" />
              <span>01 Night</span>
            </button>

            {/* Solar Auto-Transition Progress Track */}
            <div
              aria-hidden="true"
              className="hidden h-[2px] w-12 overflow-hidden rounded-full bg-alabaster/20 sm:block"
            >
              <div
                ref={progressFillRef}
                className="h-full w-full origin-left bg-solar"
              />
            </div>

            <button
              type="button"
              onClick={() => switchScene("dawn")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wide transition-all cursor-pointer",
                activeScene === "dawn"
                  ? "bg-solar text-navy"
                  : "text-alabaster/70 hover:text-alabaster"
              )}
            >
              <Sun className="h-3 w-3" />
              <span>02 Dawn</span>
            </button>

            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              aria-label={autoPlay ? "Pause scene transition" : "Resume scene transition"}
              title={autoPlay ? "Pause auto-transition" : "Play auto-transition"}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-alabaster/70 transition hover:bg-alabaster/10 hover:text-solar cursor-pointer"
            >
              {autoPlay ? (
                <Pause className="h-3 w-3" />
              ) : (
                <Play className="h-3 w-3" />
              )}
            </button>
          </div>

          {/* Subtle Mouse Perspective Discovery Hint (fades out once viewer explores) */}
          <div
            className={cn(
              "hidden items-center gap-2 rounded-full border border-alabaster/15 bg-navy/55 px-3.5 py-1.5 text-[11px] tracking-wider uppercase text-alabaster/75 backdrop-blur-md transition-opacity duration-700 lg:inline-flex",
              hasInteracted ? "opacity-0" : "opacity-100"
            )}
          >
            <Eye className="h-3.5 w-3.5 text-solar" />
            <span>Move cursor to look inside</span>
          </div>

          {/* Scroll Cue */}
          <a
            href="#visual-language"
            className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-alabaster/15 bg-navy/60 px-3.5 py-2 text-[11px] font-medium tracking-wider uppercase text-alabaster/80 backdrop-blur-md transition hover:border-solar hover:text-solar"
          >
            <span className="hidden sm:inline">Scroll</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-solar" />
          </a>
        </div>
      </div>
    </section>
  );
}
