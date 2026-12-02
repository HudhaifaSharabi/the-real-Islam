"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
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

/**
 * Pure, distraction-free 3-Layer POV Doorway Hero (Scene 1 Night -> Scene 2 Dawn):
 * - Full-HD original PNG/JPG assets with `unoptimized` (zero double-compression, zero haze filters)
 * - Uncropped framing (scale 1.0 resting, tight 2% parallax overscan)
 * - 60fps GSAP quickTo 3-layer mouse depth ("looking into the room from behind the door")
 * - Minimal 4-word phrase + single CTA placed in the upper-right clean wall above the praying figure
 * - Clean one-way cinematic crossfade from Night (lost/searching) -> Dawn (peaceful/Muslim)
 */
export function CinematicDoorHero({ onOpenRequest }: CinematicDoorHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const wallCopyRef = useRef<HTMLDivElement>(null);

  const [activeScene, setActiveScene] = useState<HeroSceneKey>("night");

  const scene = HERO_SCENES[activeScene];
  const nightLayers = HERO_SCENES.night.layers;
  const dawnLayers = HERO_SCENES.dawn.layers;
  const isDawn = activeScene === "dawn";

  // Smooth one-way story progression: Scene 1 (Dark Room) -> Scene 2 (Sunlit Peaceful Room)
  useEffect(() => {
    if (!HERO_SCENES.dawn.hasCustomLayers) return;

    const timer = window.setTimeout(() => {
      setActiveScene("dawn");
    }, SCENE_AUTO_TRANSITION_MS);

    return () => window.clearTimeout(timer);
  }, []);

  // Subtle opening entrance (settles cleanly at scale 1.0 — zero zoom/crop) + ScrollTrigger depth
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (fgLayerRef.current) {
        intro.fromTo(
          fgLayerRef.current,
          { x: 22, scale: 1.03 },
          { x: 0, scale: 1, duration: 1.5 },
          0
        );
      }

      if (midLayerRef.current) {
        intro.fromTo(
          midLayerRef.current,
          { scale: 1.02 },
          { scale: 1, duration: 1.6 },
          0
        );
      }

      if (wallCopyRef.current) {
        intro.fromTo(
          wallCopyRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0 },
          0.45
        );
      }

      // Gently step through the doorway on scroll
      if (fgLayerRef.current) {
        gsap.to(fgLayerRef.current, {
          xPercent: 7,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      if (midLayerRef.current) {
        gsap.to(midLayerRef.current, {
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // 60fps GSAP quickTo 3-Layer 3D Mouse Parallax ("Peeking Behind the Door")
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isCoarse || prefersReduced) return;

    const bgX = bgLayerRef.current
      ? gsap.quickTo(bgLayerRef.current, "x", { duration: 1.0, ease: "power3.out" })
      : null;
    const bgY = bgLayerRef.current
      ? gsap.quickTo(bgLayerRef.current, "y", { duration: 1.0, ease: "power3.out" })
      : null;

    const midX = midLayerRef.current
      ? gsap.quickTo(midLayerRef.current, "x", { duration: 0.85, ease: "power3.out" })
      : null;
    const midY = midLayerRef.current
      ? gsap.quickTo(midLayerRef.current, "y", { duration: 0.85, ease: "power3.out" })
      : null;
    const midRotY = midLayerRef.current
      ? gsap.quickTo(midLayerRef.current, "rotateY", { duration: 0.9, ease: "power3.out" })
      : null;
    const midRotX = midLayerRef.current
      ? gsap.quickTo(midLayerRef.current, "rotateX", { duration: 0.9, ease: "power3.out" })
      : null;

    const wallX = wallCopyRef.current
      ? gsap.quickTo(wallCopyRef.current, "x", { duration: 0.85, ease: "power3.out" })
      : null;
    const wallY = wallCopyRef.current
      ? gsap.quickTo(wallCopyRef.current, "y", { duration: 0.85, ease: "power3.out" })
      : null;

    const fgX = fgLayerRef.current
      ? gsap.quickTo(fgLayerRef.current, "x", { duration: 0.65, ease: "power3.out" })
      : null;
    const fgY = fgLayerRef.current
      ? gsap.quickTo(fgLayerRef.current, "y", { duration: 0.65, ease: "power3.out" })
      : null;
    const fgRotY = fgLayerRef.current
      ? gsap.quickTo(fgLayerRef.current, "rotateY", { duration: 0.72, ease: "power3.out" })
      : null;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      // Layer 1 (Distant City behind Window)
      bgX?.(-nx * 10);
      bgY?.(-ny * 6);

      // Layer 2 (Main Room & Subject)
      midX?.(-nx * 18);
      midY?.(-ny * 10);
      midRotY?.(nx * 1.15);
      midRotX?.(-ny * 0.65);

      // Minimal wall phrase moves with the room wall
      wallX?.(-nx * 16);
      wallY?.(-ny * 9);

      // Layer 3 (Foreground Half-Open Door)
      fgX?.(-nx * 36);
      fgY?.(-ny * 15);
      fgRotY?.(nx * 2.4);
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
      aria-label="The Real Islam — Opening Scene"
      className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#06090f] text-alabaster select-none"
    >
      {/* 3D Perspective Stage */}
      <div className="relative h-full w-full [perspective:1400px] [transform-style:preserve-3d]">
        {/* LAYER 1 (Z-FAR): City Skyline behind Cut-Out Windows */}
        <div
          ref={bgLayerRef}
          className="pointer-events-none absolute -inset-[2%] z-10 will-change-transform"
        >
          <Image
            src={nightLayers.background}
            alt="Nighttime city skyline beyond the window"
            fill
            priority
            unoptimized
            className="object-cover object-left-top"
          />

          <Image
            src={dawnLayers.background}
            alt="Golden morning city skyline beyond the window"
            fill
            priority
            unoptimized
            className={cn(
              "object-cover object-left-top transition-opacity duration-[2200ms] ease-in-out",
              isDawn ? "opacity-100" : "opacity-0"
            )}
          />
        </div>

        {/* LAYER 2 (Z-MID): Main Room & Subject (1672x941 Original PNGs) */}
        <div
          ref={midLayerRef}
          className="pointer-events-none absolute -inset-[2%] z-20 will-change-transform [transform-style:preserve-3d]"
        >
          <Image
            src={nightLayers.midground}
            alt="Quiet dark room with a woman in reflection"
            fill
            priority
            unoptimized
            className="object-cover object-center"
          />

          <Image
            src={dawnLayers.midground}
            alt="Warm sunlit room with a serene woman in prayer"
            fill
            priority
            unoptimized
            className={cn(
              "object-cover object-center transition-opacity duration-[2200ms] ease-in-out",
              isDawn ? "opacity-100" : "opacity-0"
            )}
          />
        </div>

        {/* Minimal Top Gradient strictly behind Navbar for readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[22] h-28 bg-gradient-to-b from-[#011224]/70 to-transparent"
        />

        {/* MINIMAL 4-WORD PHRASE + SINGLE CTA BUTTON
            Placed on the clean upper-right wood wall (clear of cross/art, woman in both scenes, and door!) */}
        <div
          ref={wallCopyRef}
          className="pointer-events-none absolute inset-x-0 bottom-10 z-[25] px-6 sm:px-10 lg:inset-auto lg:bottom-auto lg:left-[63.5%] lg:right-[11.5%] lg:top-[15.5%] lg:px-0"
        >
          <div className="pointer-events-auto max-w-[320px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <h1 className="font-serif text-4xl font-medium leading-[1.06] tracking-tight text-alabaster drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)] sm:text-[2.75rem]">
                  {scene.phrase}{" "}
                  <span className="italic text-solar">{scene.accentWord}</span>
                </h1>

                <MagneticButton
                  type="button"
                  onClick={onOpenRequest}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-solar px-7 py-3.5 text-sm font-semibold text-navy shadow-[0_12px_30px_-8px_rgba(253,154,1,0.55)] transition-colors duration-300 hover:bg-[#ffa926] cursor-pointer"
                >
                  <span>{scene.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* LAYER 3 (Z-NEAR): Foreground Half-Open Door (Night -> Sunlit Morning) */}
        <div
          ref={fgLayerRef}
          className="pointer-events-none absolute -inset-[3%] z-30 origin-right will-change-transform"
        >
          <Image
            src={nightLayers.foreground}
            alt=""
            aria-hidden="true"
            fill
            priority
            unoptimized
            className={cn(
              "object-cover object-right transition-opacity duration-[2200ms] ease-in-out",
              isDawn ? "opacity-0" : "opacity-100"
            )}
          />

          <Image
            src={dawnLayers.foreground}
            alt=""
            aria-hidden="true"
            fill
            priority
            unoptimized
            className={cn(
              "object-cover object-right transition-opacity duration-[2200ms] ease-in-out",
              isDawn ? "opacity-100" : "opacity-0"
            )}
          />
        </div>
      </div>
    </section>
  );
}
