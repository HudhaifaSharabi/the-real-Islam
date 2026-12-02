"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Check } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeToggle } from "@/components/brand/theme-toggle";
import { MagneticButton } from "@/components/motion/magnetic-button";

/**
 * Editorial Coming Soon / Waitlist Page for The Real Islam:
 * - Zero generic SaaS/AI patterns (no neon blobs, no fake countdown clocks, no emojis)
 * - Asymmetric museum-editorial layout with real high-res multi-layer photography
 * - Light Mode reveals the Morning Sunlit Room; Dark Mode reveals the Quiet Night Room
 * - Subtle 60fps GSAP depth parallax on the photograph plate + clean Frappe-ready waitlist form
 */
export function ComingSoonExperience() {
  const plateRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const roomRef = useRef<HTMLDivElement>(null);
  const doorRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Subtle editorial entrance choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
          }
        );
      }
      if (plateRef.current) {
        gsap.fromTo(
          plateRef.current,
          { opacity: 0, scale: 1.03 },
          { opacity: 1, scale: 1, duration: 1.25, ease: "power3.out" }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  // Gentle 60fps depth parallax inside the photography plate
  useEffect(() => {
    const plate = plateRef.current;
    if (!plate) return;

    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bgX = bgRef.current
      ? gsap.quickTo(bgRef.current, "x", { duration: 1.0, ease: "power3.out" })
      : null;
    const bgY = bgRef.current
      ? gsap.quickTo(bgRef.current, "y", { duration: 1.0, ease: "power3.out" })
      : null;
    const roomX = roomRef.current
      ? gsap.quickTo(roomRef.current, "x", { duration: 0.85, ease: "power3.out" })
      : null;
    const roomY = roomRef.current
      ? gsap.quickTo(roomRef.current, "y", { duration: 0.85, ease: "power3.out" })
      : null;
    const doorX = doorRef.current
      ? gsap.quickTo(doorRef.current, "x", { duration: 0.65, ease: "power3.out" })
      : null;
    const doorY = doorRef.current
      ? gsap.quickTo(doorRef.current, "y", { duration: 0.65, ease: "power3.out" })
      : null;

    const onMove = (e: MouseEvent) => {
      const rect = plate.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      bgX?.(-nx * 7);
      bgY?.(-ny * 4);
      roomX?.(-nx * 14);
      roomY?.(-ny * 8);
      doorX?.(-nx * 24);
      doorY?.(-ny * 10);
    };

    const onLeave = () => {
      bgX?.(0);
      bgY?.(0);
      roomX?.(0);
      roomY?.(0);
      doorX?.(0);
      doorY?.(0);
    };

    plate.addEventListener("mousemove", onMove, { passive: true });
    plate.addEventListener("mouseleave", onLeave);
    return () => {
      plate.removeEventListener("mousemove", onMove);
      plate.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("done");
      setEmail("");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Unable to subscribe right now."
      );
      setStatus("error");
    }
  };

  return (
    <main className="grid min-h-screen w-full bg-canvas text-ink lg:grid-cols-12">
      {/* ====================================================================
          LEFT EDITORIAL COLUMN (60% Dominant Surface | 30% Ink | 10% Solar)
         ==================================================================== */}
      <div className="flex flex-col justify-between px-7 py-8 sm:px-12 lg:col-span-5 lg:px-14 lg:py-11">
        {/* Top Row: Official Logo + Light/Dark Switch */}
        <header className="flex items-center justify-between gap-4">
          <BrandLogo variant="horizontal" priority className="h-8 sm:h-9" />
          <ThemeToggle />
        </header>

        {/* Center Editorial Statement & Minimalist Waitlist Form */}
        <div ref={contentRef} className="my-14 max-w-md lg:my-0">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1.5px] w-10 bg-accent"
            />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-ink-muted">
              Opening Soon
            </span>
          </div>

          <h1 className="mt-7 font-display text-4xl font-semibold uppercase leading-[1.08] tracking-[0.08em] text-ink sm:text-5xl">
            <span className="block">A Quiet Place</span>
            <span className="mt-1 block text-accent">Is Opening</span>
          </h1>

          <p className="mt-6 font-serif text-xl leading-relaxed text-ink-secondary sm:text-[1.35rem]">
            We are preparing a calm, private sanctuary for honest questions and
            sincere conversation. Leave your email and we will write to you
            personally the day the doors open.
          </p>

          {/* Minimalist Architectural Waitlist Form */}
          <div className="mt-10">
            {status === "done" ? (
              <div className="border-l-2 border-accent pl-5 py-1">
                <p className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  <Check className="h-4 w-4" />
                  Invitation Reserved
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Thank you. We will send you a quiet, personal note the day the
                  doors open.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <label
                    htmlFor="waitlist-email"
                    className="sr-only"
                  >
                    Email address
                  </label>
                  <input
                    id="waitlist-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="Enter your email address"
                    className="w-full border-b border-border-strong bg-transparent pb-3.5 pt-2 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-accent focus:outline-none sm:text-base"
                  />
                  {errorMessage && (
                    <p className="mt-2 text-xs text-accent">{errorMessage}</p>
                  )}
                </div>

                <div>
                  <MagneticButton
                    type="submit"
                    disabled={status === "submitting"}
                    className="group relative inline-flex items-center overflow-hidden rounded-[3px] border border-accent bg-transparent text-ink transition-colors duration-500 hover:text-navy disabled:opacity-60 cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                    />
                    <span className="relative z-10 px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.22em]">
                      {status === "submitting" ? "Saving..." : "Notify Me"}
                    </span>
                    <span className="relative z-10 flex items-center border-l border-accent/40 px-4 py-3.5 transition-colors duration-500 group-hover:border-navy/25">
                      <ArrowRight className="h-4 w-4 text-accent transition-all duration-300 group-hover:translate-x-1 group-hover:text-navy" />
                    </span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Editorial Colophon */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-5 text-[11px] tracking-wide text-ink-muted">
          <span>Private · One email at launch</span>
          <span>© {new Date().getFullYear()} The Real Islam</span>
        </footer>
      </div>

      {/* ====================================================================
          RIGHT REAL PHOTOGRAPHY PLATE
          - Light Mode: Real Sunlit Morning Room (Scene 2)
          - Dark Mode:  Real Quiet Midnight Room (Scene 1)
         ==================================================================== */}
      <div
        ref={plateRef}
        className="relative min-h-[420px] overflow-hidden bg-[#06090f] lg:col-span-7 lg:min-h-screen"
      >
        {/* Layer 1: City Skyline behind Window */}
        <div
          ref={bgRef}
          className="pointer-events-none absolute -inset-[2.5%] z-10 will-change-transform"
        >
          <Image
            src="/hero/scene-2/03-City.png"
            alt="Morning sunrise skyline"
            fill
            priority
            unoptimized
            className="block object-cover object-left-top dark:hidden"
          />
          <Image
            src="/hero/scene-1/city-night.jpg"
            alt="Midnight city skyline"
            fill
            priority
            unoptimized
            className="hidden object-cover object-left-top dark:block"
          />
        </div>

        {/* Layer 2: Real Room Photography */}
        <div
          ref={roomRef}
          className="pointer-events-none absolute -inset-[2.5%] z-20 will-change-transform"
        >
          <Image
            src="/hero/scene-2/02-Room.png"
            alt="Sunlit room in morning peace"
            fill
            priority
            unoptimized
            className="block object-cover object-[62%_center] dark:hidden lg:object-center"
          />
          <Image
            src="/hero/scene-1/Midtown-Room-Night.png"
            alt="Quiet midnight room"
            fill
            priority
            unoptimized
            className="hidden object-cover object-[34%_center] dark:block lg:object-center"
          />
        </div>

        {/* Layer 3: Foreground Half-Open Door */}
        <div
          ref={doorRef}
          className="pointer-events-none absolute -inset-[3%] z-30 will-change-transform"
        >
          <Image
            src="/hero/scene-2/01-Foreground.png"
            alt=""
            aria-hidden="true"
            fill
            priority
            unoptimized
            className="block object-cover object-right dark:hidden"
          />
          <Image
            src="/hero/scene-1/door-foreground.webp"
            alt=""
            aria-hidden="true"
            fill
            priority
            unoptimized
            className="hidden object-cover object-right dark:block"
          />
        </div>

        {/* Subtle Editorial Plate Label */}
        <div className="pointer-events-none absolute bottom-6 left-6 z-40">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-alabaster/75 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
            <span className="inline dark:hidden">Plate 01 · Morning Light</span>
            <span className="hidden dark:inline">Plate 01 · Quiet Night</span>
          </p>
        </div>
      </div>
    </main>
  );
}
