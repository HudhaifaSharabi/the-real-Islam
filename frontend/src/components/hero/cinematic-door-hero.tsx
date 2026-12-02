"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { HERO_SCENES, type HeroSceneKey } from "@/lib/hero-scenes";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface CinematicDoorHeroProps {
  onOpenRequest: () => void;
}

/**
 * Awwwards 3-Layer POV Doorway Hero with Symmetric Before/After Storytelling:
 * - Zero timers: transforms from Night (Lost) -> Dawn (Found/Peace) ONLY on Scroll or Button Click.
 * - Inverse Window-Origin Radial Masks ensure the Night Room (including the seated silhouette
 *   overlapping the window pane) disappears cleanly wherever the Dawn Room enters — ZERO ghosting.
 * - Symmetric Editorial Composition:
 *     Scene 1 (Night): Subject on Left -> BIG ALL-CAPS "LOST IN THE DARK" on Right Center.
 *     Scene 2 (Dawn):  Subject on Right -> BIG ALL-CAPS "FOUND IN THE LIGHT" on Left Center.
 */
export function CinematicDoorHero({ onOpenRequest }: CinematicDoorHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // 3 Z-depth parallax refs
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const wallCopyRef = useRef<HTMLDivElement>(null);

  // Synchronized Night <-> Dawn mask refs
  const dawnCityRef = useRef<HTMLDivElement>(null);
  const nightRoomRef = useRef<HTMLDivElement>(null);
  const dawnRoomRef = useRef<HTMLDivElement>(null);
  const dawnRimRef = useRef<HTMLDivElement>(null);
  const nightDoorRef = useRef<HTMLDivElement>(null);
  const dawnDoorRef = useRef<HTMLDivElement>(null);

  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeScene, setActiveScene] = useState<HeroSceneKey>("night");

  const scene = HERO_SCENES[activeScene];
  const isDawn = activeScene === "dawn";
  const nightLayers = HERO_SCENES.night.layers;
  const dawnLayers = HERO_SCENES.dawn.layers;

  const handleHeroCta = useCallback(() => {
    if (activeScene === "dawn") {
      onOpenRequest();
      return;
    }

    const st = scrollTriggerRef.current;
    if (!st) {
      setActiveScene("dawn");
      return;
    }

    const lenis = (
      window as Window & {
        __lenis?: {
          scrollTo: (
            target: number,
            opts?: { duration?: number; easing?: (t: number) => number }
          ) => void;
        };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(st.end, {
        duration: 1.8,
        easing: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
      });
      return;
    }

    const proxy = { y: window.scrollY };
    gsap.to(proxy, {
      y: st.end,
      duration: 1.75,
      ease: "power2.inOut",
      onUpdate: () => {
        window.scrollTo(0, proxy.y);
      },
    });
  }, [activeScene, onOpenRequest]);

  // 1. Opening Doorway Entrance + Pinned ScrollTrigger Window-Origin Sunrise Wave
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (fgLayerRef.current) {
          intro.fromTo(
            fgLayerRef.current,
            { x: 20, scale: 1.03 },
            { x: 0, scale: 1, duration: 1.4 },
            0
          );
        }

        if (midLayerRef.current) {
          intro.fromTo(
            midLayerRef.current,
            { scale: 1.02 },
            { scale: 1, duration: 1.5 },
            0
          );
        }

        if (wallCopyRef.current) {
          intro.fromTo(
            wallCopyRef.current,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9 },
            0.35
          );
        }
      }

      // Initialize masks cleanly at progress 0 (100% crisp Night Scene, 0% Dawn)
      if (dawnCityRef.current) {
        gsap.set(dawnCityRef.current, { "--city-r": -22 });
      }
      if (nightRoomRef.current) {
        gsap.set(nightRoomRef.current, { "--night-r": -22, opacity: 1 });
      }
      if (dawnRoomRef.current) {
        gsap.set(dawnRoomRef.current, { "--dawn-r": -22 });
      }
      if (dawnRimRef.current) {
        gsap.set(dawnRimRef.current, { "--rim-r": -18, opacity: 0 });
      }
      if (dawnDoorRef.current) {
        gsap.set(dawnDoorRef.current, { opacity: 0 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=145%",
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          onUpdate: (self) => {
            const nextKey: HeroSceneKey =
              self.progress >= 0.52 ? "dawn" : "night";
            setActiveScene((prev) => (prev === nextKey ? prev : nextKey));
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      // Stage 1 (0.00 -> 0.45): City Skyline outside the left windows brightens into morning
      if (dawnCityRef.current) {
        tl.to(
          dawnCityRef.current,
          { "--city-r": 155, duration: 0.45, ease: "power1.inOut" },
          0
        );
      }

      // Stage 2 (0.12 -> 0.86): Dawn Room expands from the left window while the Night Room
      // is masked out cleanly along the exact same wavefront (eliminating window ghosting!)
      if (dawnRoomRef.current) {
        tl.to(
          dawnRoomRef.current,
          { "--dawn-r": 158, duration: 0.74, ease: "power1.inOut" },
          0.12
        );
      }
      if (nightRoomRef.current) {
        tl.to(
          nightRoomRef.current,
          { "--night-r": 158, duration: 0.74, ease: "power1.inOut" },
          0.12
        );
        tl.to(
          nightRoomRef.current,
          { opacity: 0, duration: 0.12, ease: "none" },
          0.76
        );
      }

      // Subtle traveling Solar Amber leading light frontier (0 opacity at start & end)
      if (dawnRimRef.current) {
        tl.to(
          dawnRimRef.current,
          { "--rim-r": 148, duration: 0.74, ease: "power1.inOut" },
          0.12
        );
        tl.to(
          dawnRimRef.current,
          { opacity: 0.58, duration: 0.16, ease: "power2.out" },
          0.12
        );
        tl.to(
          dawnRimRef.current,
          { opacity: 0, duration: 0.22, ease: "power2.in" },
          0.66
        );
      }

      // Stage 3 (0.50 -> 1.00): Foreground Half-Open Door & Morning Flowers illuminate last
      if (dawnDoorRef.current) {
        tl.to(
          dawnDoorRef.current,
          { opacity: 1, duration: 0.46, ease: "power2.inOut" },
          0.5
        );
      }
      if (nightDoorRef.current) {
        tl.to(
          nightDoorRef.current,
          { opacity: 0, duration: 0.46, ease: "power2.inOut" },
          0.5
        );
      }
    }, section);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  // 2. 60fps GSAP quickTo 3-Layer 3D Mouse Parallax ("Peeking Behind the Door")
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

      bgX?.(-nx * 10);
      bgY?.(-ny * 6);

      midX?.(-nx * 18);
      midY?.(-ny * 10);
      midRotY?.(nx * 1.15);
      midRotX?.(-ny * 0.65);

      wallX?.(-nx * 16);
      wallY?.(-ny * 9);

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

  const cityMaskStyle = {
    WebkitMaskImage:
      "radial-gradient(circle at 18% 28%, #000 calc(var(--city-r, -22) * 1% - 16%), transparent calc(var(--city-r, -22) * 1% + 16%))",
    maskImage:
      "radial-gradient(circle at 18% 28%, #000 calc(var(--city-r, -22) * 1% - 16%), transparent calc(var(--city-r, -22) * 1% + 16%))",
  } as React.CSSProperties;

  // Exact inverse mask on Night Room so zero pixels (like the head overlapping the window) remain behind Dawn Room
  const nightRoomMaskStyle = {
    WebkitMaskImage:
      "radial-gradient(circle at 18% 28%, transparent calc(var(--night-r, -22) * 1% - 16%), #000 calc(var(--night-r, -22) * 1% + 16%))",
    maskImage:
      "radial-gradient(circle at 18% 28%, transparent calc(var(--night-r, -22) * 1% - 16%), #000 calc(var(--night-r, -22) * 1% + 16%))",
  } as React.CSSProperties;

  const dawnRoomMaskStyle = {
    WebkitMaskImage:
      "radial-gradient(circle at 18% 28%, #000 calc(var(--dawn-r, -22) * 1% - 16%), transparent calc(var(--dawn-r, -22) * 1% + 16%))",
    maskImage:
      "radial-gradient(circle at 18% 28%, #000 calc(var(--dawn-r, -22) * 1% - 16%), transparent calc(var(--dawn-r, -22) * 1% + 16%))",
  } as React.CSSProperties;

  const rimGlowStyle = {
    background:
      "radial-gradient(circle at 18% 28%, transparent calc(var(--rim-r, -18) * 1% - 12%), rgba(253, 154, 1, 0.34) calc(var(--rim-r, -18) * 1%), rgba(248, 247, 244, 0.22) calc(var(--rim-r, -18) * 1% + 4%), transparent calc(var(--rim-r, -18) * 1% + 14%))",
  } as React.CSSProperties;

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

          <div
            ref={dawnCityRef}
            style={cityMaskStyle}
            className="absolute inset-0 will-change-[mask-image]"
          >
            <Image
              src={dawnLayers.background}
              alt="Golden morning city skyline beyond the window"
              fill
              priority
              unoptimized
              className="object-cover object-left-top"
            />
          </div>
        </div>

        {/* LAYER 2 (Z-MID): Main Room & Subject (1672x941 Original PNGs) */}
        <div
          ref={midLayerRef}
          className="pointer-events-none absolute -inset-[2%] z-20 will-change-transform [transform-style:preserve-3d]"
        >
          {/* Scene 1 Night Room — inverse-masked cleanly as the Sunrise Wave expands */}
          <div
            ref={nightRoomRef}
            style={nightRoomMaskStyle}
            className="absolute inset-0 will-change-[mask-image,opacity]"
          >
            <Image
              src={nightLayers.midground}
              alt="Quiet dark room with a woman in reflection"
              fill
              priority
              unoptimized
              className="object-cover object-center"
            />
          </div>

          {/* Scene 2 Sunlit Room revealed by the Window-Origin Sunrise Wave */}
          <div
            ref={dawnRoomRef}
            style={dawnRoomMaskStyle}
            className="absolute inset-0 will-change-[mask-image]"
          >
            <Image
              src={dawnLayers.midground}
              alt="Warm sunlit room with a serene woman in prayer"
              fill
              priority
              unoptimized
              className="object-cover object-center"
            />
          </div>

          {/* Crisp Traveling Solar Amber Light Edge (vanishes cleanly at 0% & 100%) */}
          <div
            ref={dawnRimRef}
            aria-hidden="true"
            style={rimGlowStyle}
            className="pointer-events-none absolute inset-0 mix-blend-screen"
          />
        </div>

        {/* Minimal Top Gradient strictly behind Navbar for readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[22] h-28 bg-gradient-to-b from-[#011224]/70 to-transparent"
        />

        {/* Subtle Left-Side Readability Scrim ONLY in Scene 2 so the left ALL-CAPS phrase pops sharply */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 z-[23] w-[46%] bg-gradient-to-r from-[#011224]/65 via-[#011224]/30 to-transparent transition-opacity duration-700",
            isDawn ? "opacity-100" : "opacity-0"
          )}
        />

        {/* SYMMETRIC BEFORE / AFTER BIG ALL-CAPS PHRASE + SINGLE CTA BUTTON
            - Scene 1 (Night): Right Center Wall (subject is on the left)
            - Scene 2 (Dawn):  Left Center Side  (subject is praying on the right) */}
        <div
          ref={wallCopyRef}
          className={cn(
            "pointer-events-none absolute z-[25] inset-x-0 bottom-12 px-6 sm:px-10 lg:inset-auto lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:px-0",
            isDawn
              ? "lg:left-[5.5%] lg:right-auto"
              : "lg:left-[62.5%] lg:right-[10.5%]"
          )}
        >
          <div className="pointer-events-auto max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.key}
                initial={{ opacity: 0, x: isDawn ? -22 : 22 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isDawn ? 18 : -18 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <h1 className="font-serif text-5xl font-semibold uppercase leading-[0.98] tracking-[0.06em] text-alabaster drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)] sm:text-6xl lg:text-[4rem]">
                  <span className="block">{scene.lineOne}</span>
                  <span className="mt-1 block text-solar">{scene.lineTwo}</span>
                </h1>

                <MagneticButton
                  type="button"
                  onClick={handleHeroCta}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-solar px-8 py-4 text-xs font-bold uppercase tracking-[0.12em] text-navy shadow-[0_14px_34px_-8px_rgba(253,154,1,0.6)] transition-colors duration-300 hover:bg-[#ffa926] sm:text-sm cursor-pointer"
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
          <div ref={nightDoorRef} className="absolute inset-0">
            <Image
              src={nightLayers.foreground}
              alt=""
              aria-hidden="true"
              fill
              priority
              unoptimized
              className="object-cover object-right"
            />
          </div>

          <div ref={dawnDoorRef} className="absolute inset-0">
            <Image
              src={dawnLayers.foreground}
              alt=""
              aria-hidden="true"
              fill
              priority
              unoptimized
              className="object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
