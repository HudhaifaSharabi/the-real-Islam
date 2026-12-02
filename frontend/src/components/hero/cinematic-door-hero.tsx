"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { HERO_SCENES, type HeroSceneKey } from "@/lib/hero-scenes";

gsap.registerPlugin(ScrollTrigger);

interface CinematicDoorHeroProps {
  onOpenRequest: () => void;
}

/**
 * Awwwards 3-Layer POV Doorway Hero with Interactive Window-Origin Sunrise Wave:
 * - Zero timers: transitions from Scene 1 (Darkness) -> Scene 2 (Light) ONLY via
 *   Scroll (GSAP ScrollTrigger pinned scrub) OR clicking the Scene 1 button.
 * - Staggered Optical Light Physics:
 *     1. Distant City outside the windows brightens into golden dawn first (0% -> 45%)
 *     2. Soft-feathered Radial Sunlight Mask expands from the left windows across the room (12% -> 86%)
 *        with a subtle traveling Solar Amber leading rim that vanishes cleanly at 100%
 *     3. Foreground Half-Open Door catches morning light last and eases slightly open (52% -> 100%)
 * - Original full-HD assets (`unoptimized`), scale 1.0 resting (zero zoom/crop), zero bottom clutter.
 */
export function CinematicDoorHero({ onOpenRequest }: CinematicDoorHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // 3 Z-depth container refs (mouse parallax)
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const wallCopyRef = useRef<HTMLDivElement>(null);

  // Scene 2 staggered sunrise wave refs (driven by GSAP ScrollTrigger timeline)
  const dawnCityRef = useRef<HTMLDivElement>(null);
  const dawnRoomRef = useRef<HTMLDivElement>(null);
  const dawnRimRef = useRef<HTMLDivElement>(null);
  const nightDoorRef = useRef<HTMLDivElement>(null);
  const dawnDoorRef = useRef<HTMLDivElement>(null);

  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeScene, setActiveScene] = useState<HeroSceneKey>("night");

  const scene = HERO_SCENES[activeScene];
  const nightLayers = HERO_SCENES.night.layers;
  const dawnLayers = HERO_SCENES.dawn.layers;

  // Triggered when clicking the wall CTA button:
  // - In Scene 1 (Night): smoothly drives the pinned scroll through the Sunrise Wave into Scene 2
  // - In Scene 2 (Dawn): opens the Private Group Access request modal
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

  // 1. Opening Doorway Entrance + Pinned ScrollTrigger Staggered 3-Layer Sunrise Wave
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // Subtle opening settle to exact scale 1.0 (zero crop/zoom)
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

      // Initialize Scene 2 masks completely hidden at progress 0
      if (dawnCityRef.current) {
        gsap.set(dawnCityRef.current, { "--city-r": -22 });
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

      // Master Pinned Timeline: Scroll (or CTA Click) sweeps real morning light from the left windows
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
              self.progress >= 0.56 ? "dawn" : "night";
            setActiveScene((prev) => (prev === nextKey ? prev : nextKey));
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      // Stage 1 (0.00 -> 0.48): City Skyline outside the left windows breaks into golden morning first
      if (dawnCityRef.current) {
        tl.to(
          dawnCityRef.current,
          {
            "--city-r": 155,
            duration: 0.48,
            ease: "power1.inOut",
          },
          0
        );
      }

      // Stage 2 (0.12 -> 0.88): Soft-feathered Sunlight Wave pours out of the left windows across the room
      if (dawnRoomRef.current) {
        tl.to(
          dawnRoomRef.current,
          {
            "--dawn-r": 158,
            duration: 0.76,
            ease: "power1.inOut",
          },
          0.12
        );
      }

      // Traveling Solar Amber (#FD9A01) leading edge riding the sunrise frontier (vanishes at 0% & 100%)
      if (dawnRimRef.current) {
        tl.to(
          dawnRimRef.current,
          {
            "--rim-r": 148,
            duration: 0.76,
            ease: "power1.inOut",
          },
          0.12
        );
        tl.to(
          dawnRimRef.current,
          { opacity: 0.65, duration: 0.18, ease: "power2.out" },
          0.12
        );
        tl.to(
          dawnRimRef.current,
          { opacity: 0, duration: 0.24, ease: "power2.in" },
          0.66
        );
      }

      // Stage 3 (0.52 -> 1.00): Foreground Half-Open Door & Morning Flowers catch the light last
      if (dawnDoorRef.current) {
        tl.to(
          dawnDoorRef.current,
          { opacity: 1, duration: 0.46, ease: "power2.inOut" },
          0.52
        );
      }
      if (nightDoorRef.current) {
        tl.to(
          nightDoorRef.current,
          { opacity: 0, duration: 0.46, ease: "power2.inOut" },
          0.52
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

  const roomMaskStyle = {
    WebkitMaskImage:
      "radial-gradient(circle at 18% 28%, #000 calc(var(--dawn-r, -22) * 1% - 18%), transparent calc(var(--dawn-r, -22) * 1% + 18%))",
    maskImage:
      "radial-gradient(circle at 18% 28%, #000 calc(var(--dawn-r, -22) * 1% - 18%), transparent calc(var(--dawn-r, -22) * 1% + 18%))",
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
          <Image
            src={nightLayers.midground}
            alt="Quiet dark room with a woman in reflection"
            fill
            priority
            unoptimized
            className="object-cover object-center"
          />

          {/* Scene 2 Sunlit Room revealed by the Window-Origin Sunrise Wave */}
          <div
            ref={dawnRoomRef}
            style={roomMaskStyle}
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

          {/* Crisp Traveling Solar Amber Light Edge (only visible mid-sweep, zero haze at rest) */}
          <div
            ref={dawnRimRef}
            aria-hidden="true"
            style={rimGlowStyle}
            className="pointer-events-none absolute inset-0 mix-blend-screen"
          />
        </div>

        {/* Minimal Top Gradient strictly behind Navbar for contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[22] h-28 bg-gradient-to-b from-[#011224]/70 to-transparent"
        />

        {/* MINIMAL 4-WORD PHRASE + SINGLE INTERACTIVE BUTTON
            Placed in the clean upper-right walnut wall above the subject in both scenes */}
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
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                <h1 className="font-serif text-4xl font-medium leading-[1.06] tracking-tight text-alabaster drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)] sm:text-[2.75rem]">
                  {scene.phrase}{" "}
                  <span className="italic text-solar">{scene.accentWord}</span>
                </h1>

                <MagneticButton
                  type="button"
                  onClick={handleHeroCta}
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
