"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { HERO_SCENES, type HeroSceneKey } from "@/lib/hero-scenes";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface CinematicDoorHeroProps {
  /** Target element selector for Scene 2 button scroll (defaults to the section right after Hero) */
  nextSectionSelector?: string;
}

/**
 * Psychological 3-Layer POV Doorway Hero ("Seeing Yourself From Behind the Door"):
 * - Exact 16:9 fitted cinema stage on desktop so 100% of artwork details stay visible & uncropped
 * - Choreographed 3-layer opening entrance (City -> Room -> Foreground Door sweeping into POV -> Copy)
 * - Fast, responsive ScrollTrigger pinned scrub (+=65%) OR instant 1.25s CTA click transition
 * - Inverse radial sunrise masks prevent any Night-to-Dawn window ghosting
 * - Symmetric psychological Before/After ALL-CAPS framing (Right Center -> Left Center)
 */
export function CinematicDoorHero({
  nextSectionSelector,
}: CinematicDoorHeroProps = {}) {
  const sectionRef = useRef<HTMLElement>(null);

  // 3 Z-depth container refs (entrance + mouse parallax)
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const fgLayerRef = useRef<HTMLDivElement>(null);
  const wallCopyRef = useRef<HTMLDivElement>(null);
  const introLine1Ref = useRef<HTMLSpanElement>(null);
  const introLine2Ref = useRef<HTMLSpanElement>(null);
  const introCtaRef = useRef<HTMLDivElement>(null);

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
    const lenis = (
      window as Window & {
        __lenis?: {
          scrollTo: (
            target: number | HTMLElement,
            opts?: { duration?: number; easing?: (t: number) => number }
          ) => void;
        };
      }
    ).__lenis;

    if (activeScene === "dawn") {
      const nextSection = (
        nextSectionSelector
          ? document.querySelector<HTMLElement>(nextSectionSelector)
          : (sectionRef.current?.closest(".pin-spacer")
              ?.nextElementSibling as HTMLElement | null) ??
            (sectionRef.current?.nextElementSibling as HTMLElement | null)
      ) as HTMLElement | null;

      if (nextSection) {
        if (lenis) {
          lenis.scrollTo(nextSection, {
            duration: 1.35,
            easing: (t) =>
              t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
          });
        } else {
          nextSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      return;
    }

    const st = scrollTriggerRef.current;
    if (!st) {
      setActiveScene("dawn");
      return;
    }

    if (lenis) {
      lenis.scrollTo(st.end, {
        duration: 1.25,
        easing: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
      });
      return;
    }

    const proxy = { y: window.scrollY };
    gsap.to(proxy, {
      y: st.end,
      duration: 1.2,
      ease: "power2.inOut",
      onUpdate: () => {
        window.scrollTo(0, proxy.y);
      },
    });
  }, [activeScene, nextSectionSelector]);

  // 1. Choreographed 3-Layer Psychological Opening + Fast Pinned Sunrise Scrub
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      // Staggered 3-Layer Opening Choreography (City -> Room -> Door POV -> Whispered Copy)
      if (!prefersReduced) {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Beat 1: Distant Night City emerges from quiet darkness
        if (bgLayerRef.current) {
          intro.fromTo(
            bgLayerRef.current,
            { opacity: 0, scale: 1.045, filter: "blur(6px)" },
            {
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
              duration: 1.15,
              clearProps: "filter",
            },
            0
          );
        }

        // Beat 2: Quiet Room & Solitude settles into focus
        if (midLayerRef.current) {
          intro.fromTo(
            midLayerRef.current,
            { opacity: 0, scale: 1.03, y: 12 },
            { opacity: 1, scale: 1, y: 0, duration: 1.15 },
            0.28
          );
        }

        // Beat 3: Half-Open Door glides into foreground POV (viewer stands behind the doorway)
        if (fgLayerRef.current) {
          intro.fromTo(
            fgLayerRef.current,
            { opacity: 0, x: 85, rotateY: -7, scale: 1.04 },
            { opacity: 1, x: 0, rotateY: 0, scale: 1, duration: 1.25 },
            0.58
          );
        }

        // Beat 4: Masked editorial headline reveal + CTA
        const lines = [introLine1Ref.current, introLine2Ref.current].filter(
          Boolean
        );
        if (lines.length > 0) {
          intro.fromTo(
            lines,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.14,
              ease: "power4.out",
            },
            1.05
          );
        }
        if (introCtaRef.current) {
          intro.fromTo(
            introCtaRef.current,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
            1.35
          );
        }
      }

      // Initialize Scene 2 masks completely hidden at progress 0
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

      // Fast, responsive Pinned ScrollTrigger (+=65% => ~1.5-2 smooth scrolls!)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=65%",
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          onUpdate: (self) => {
            const nextKey: HeroSceneKey =
              self.progress >= 0.48 ? "dawn" : "night";
            setActiveScene((prev) => (prev === nextKey ? prev : nextKey));
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      // Stage 1 (0.00 -> 0.42): Distant Skyline breaks into sunrise
      if (dawnCityRef.current) {
        tl.to(
          dawnCityRef.current,
          { "--city-r": 155, duration: 0.42, ease: "power1.inOut" },
          0
        );
      }

      // Stage 2 (0.10 -> 0.85): Morning light wave sweeps from left window across room
      // while Night Room inverse-masks cleanly away (zero window ghosting!)
      if (dawnRoomRef.current) {
        tl.to(
          dawnRoomRef.current,
          { "--dawn-r": 158, duration: 0.75, ease: "power1.inOut" },
          0.1
        );
      }
      if (nightRoomRef.current) {
        tl.to(
          nightRoomRef.current,
          { "--night-r": 158, duration: 0.75, ease: "power1.inOut" },
          0.1
        );
        tl.to(
          nightRoomRef.current,
          { opacity: 0, duration: 0.12, ease: "none" },
          0.74
        );
      }

      // Delicate traveling Solar Amber light frontier (invisible at 0% & 100%)
      if (dawnRimRef.current) {
        tl.to(
          dawnRimRef.current,
          { "--rim-r": 148, duration: 0.75, ease: "power1.inOut" },
          0.1
        );
        tl.to(
          dawnRimRef.current,
          { opacity: 0.52, duration: 0.16, ease: "power2.out" },
          0.1
        );
        tl.to(
          dawnRimRef.current,
          { opacity: 0, duration: 0.22, ease: "power2.in" },
          0.64
        );
      }

      // Stage 3 (0.48 -> 1.00): Foreground Half-Open Door & Flowers catch morning light
      if (dawnDoorRef.current) {
        tl.to(
          dawnDoorRef.current,
          { opacity: 1, duration: 0.48, ease: "power2.inOut" },
          0.48
        );
      }
      if (nightDoorRef.current) {
        tl.to(
          nightDoorRef.current,
          { opacity: 0, duration: 0.48, ease: "power2.inOut" },
          0.48
        );
      }
    }, section);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, []);

  // 2. 60fps GSAP quickTo 3-Layer Mouse Parallax ("Peeking Behind the Door")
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

      bgX?.(-nx * 9);
      bgY?.(-ny * 5);

      midX?.(-nx * 16);
      midY?.(-ny * 9);
      midRotY?.(nx * 1.1);
      midRotX?.(-ny * 0.6);

      wallX?.(-nx * 14);
      wallY?.(-ny * 8);

      fgX?.(-nx * 32);
      fgY?.(-ny * 14);
      fgRotY?.(nx * 2.2);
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
      "radial-gradient(circle at 18% 28%, transparent calc(var(--rim-r, -18) * 1% - 12%), rgba(253, 154, 1, 0.32) calc(var(--rim-r, -18) * 1%), rgba(248, 247, 244, 0.2) calc(var(--rim-r, -18) * 1% + 4%), transparent calc(var(--rim-r, -18) * 1% + 14%))",
  } as React.CSSProperties;

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="The Real Islam — Opening Scene"
      className="relative flex h-screen min-h-[600px] w-full items-center justify-center overflow-hidden bg-[#04070d] text-alabaster select-none"
    >
      {/* Full-bleed edge-to-edge 3D Perspective Stage */}
      <div className="relative h-full w-full overflow-hidden [perspective:1400px] [transform-style:preserve-3d]">
        {/* LAYER 1 (Z-FAR): City Skyline behind Cut-Out Windows */}
        <div
          ref={bgLayerRef}
          className="pointer-events-none absolute -inset-[1.8%] z-10 will-change-transform"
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

        {/* LAYER 2 (Z-MID): Main Room & Subject (Full 1672x941 Original PNGs) */}
        <div
          ref={midLayerRef}
          className="pointer-events-none absolute -inset-[1.8%] z-20 will-change-transform [transform-style:preserve-3d]"
        >
          {/* Scene 1 Night Room — inverse-masked cleanly with zero window ghosting */}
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

          {/* Subtle Traveling Solar Amber Light Edge */}
          <div
            ref={dawnRimRef}
            aria-hidden="true"
            style={rimGlowStyle}
            className="pointer-events-none absolute inset-0 mix-blend-screen"
          />
        </div>

        {/* Minimal Top Gradient strictly behind Navbar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[22] h-28 bg-gradient-to-b from-[#011224]/70 to-transparent"
        />

        {/* Localized Left-Side Contrast Gradient ONLY during Scene 2 */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 z-[23] w-[46%] bg-gradient-to-r from-[#011224]/70 via-[#011224]/35 to-transparent transition-opacity duration-700",
            isDawn ? "opacity-100" : "opacity-0"
          )}
        />

        {/* SYMMETRIC PSYCHOLOGICAL BEFORE / AFTER CINEMA DISPLAY + BESPOKE LUXURY CTA
            - Scene 1 (Night): Right Center Wall ("A RESTLESS / HEART")
            - Scene 2 (Dawn):  Left Center Side  ("FINALLY / AT REST") */}
        <div
          ref={wallCopyRef}
          className={cn(
            "pointer-events-none absolute z-[25] inset-x-0 bottom-10 px-6 sm:px-10 md:inset-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:px-0",
            isDawn
              ? "md:left-[5.5%] md:right-auto"
              : "md:left-[61%] md:right-[10%]"
          )}
        >
          <div className="pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.key}
                initial={{ opacity: 0, x: isDawn ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isDawn ? 16 : -16 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-7"
              >
                <div className="space-y-4">
                  {/* Refined 10% Solar Amber Architectural Hairline */}
                  <div
                    aria-hidden="true"
                    className="h-[1.5px] w-14 bg-gradient-to-r from-solar via-solar/80 to-transparent"
                  />

                  <h1 className="font-display text-4xl font-semibold uppercase leading-[1.06] tracking-[0.1em] text-alabaster drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-5xl md:text-[clamp(2.35rem,3.8vw,4.15rem)]">
                    <span className="block overflow-hidden pb-1">
                      <span
                        ref={introLine1Ref}
                        className="block whitespace-nowrap"
                      >
                        {scene.lineOne}
                      </span>
                    </span>
                    <span className="mt-1 block overflow-hidden pb-1">
                      <span
                        ref={introLine2Ref}
                        className="block whitespace-nowrap text-solar drop-shadow-[0_4px_26px_rgba(253,154,1,0.35)]"
                      >
                        {scene.lineTwo}
                      </span>
                    </span>
                  </h1>
                </div>

                {/* Bespoke Luxury Architectural CTA Button (Liquid Solar Sweep + Corner Accents) */}
                <div ref={introCtaRef}>
                  <MagneticButton
                    type="button"
                    onClick={handleHeroCta}
                    className="group relative inline-flex items-center overflow-hidden rounded-[3px] border border-solar/80 bg-navy/60 text-alabaster shadow-[0_18px_40px_-14px_rgba(0,0,0,0.75)] backdrop-blur-md transition-colors duration-500 hover:border-solar hover:text-navy cursor-pointer"
                  >
                    {/* Liquid Solar Amber Fill Sweep on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-solar transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                    />

                    {/* Quiet Periodic Light Sheen Glint */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-alabaster/25 to-transparent animate-[ctaSheen_5.5s_ease-in-out_infinite] group-hover:opacity-0"
                    />

                    {/* Subtle Architectural Corner Ticks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0 h-2 w-2 border-l-2 border-t-2 border-solar"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-solar"
                    />

                    <span className="relative z-10 px-7 py-4 font-sans text-xs font-semibold uppercase tracking-[0.22em] sm:text-[13px]">
                      {scene.ctaLabel}
                    </span>

                    <span className="relative z-10 flex h-full items-center border-l border-solar/40 px-4 py-4 transition-colors duration-500 group-hover:border-navy/25">
                      {isDawn ? (
                        <ArrowDown className="h-4 w-4 text-solar transition-all duration-300 group-hover:translate-y-1 group-hover:text-navy" />
                      ) : (
                        <ArrowRight className="h-4 w-4 text-solar transition-all duration-300 group-hover:translate-x-1 group-hover:text-navy" />
                      )}
                    </span>
                  </MagneticButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* LAYER 3 (Z-NEAR): Foreground Half-Open Door */}
        <div
          ref={fgLayerRef}
          className="pointer-events-none absolute -inset-[2.8%] z-30 origin-right will-change-transform"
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
