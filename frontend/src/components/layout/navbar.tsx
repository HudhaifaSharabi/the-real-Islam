"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Lock, Sparkles } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeToggle } from "@/components/brand/theme-toggle";
import { BrandMedia } from "@/components/media/brand-media";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { NAV_CHAPTERS, type NavChapter } from "@/lib/navigation";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  onOpenRequest: () => void;
  /** Keeps the top transparent navbar high-contrast over full-bleed dark hero imagery */
  overDarkHero?: boolean;
}

/**
 * Awwwards-Inspired Hybrid Editorial Navigation for The Real Islam:
 * 1. Morphs on scroll into a detached frosted Floating Pill with a live chapter
 *    indicator, GPU-composited Solar Amber progress line, and scroll-synced rotating emblem.
 * 2. Opens an Editorial Fullscreen Curtain Menu with staggered serif typography
 *    and live 60-30-10 media previews on hover.
 * 3. Includes a Mobile Thumb-Zone floating CTA pill for effortless one-hand access.
 */
export function Navbar({ onOpenRequest, overDarkHero = true }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState<string>(
    NAV_CHAPTERS[0].id
  );
  const [hoveredChapter, setHoveredChapter] = useState<NavChapter>(
    NAV_CHAPTERS[0]
  );

  const emblemRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const activeChapter =
    NAV_CHAPTERS.find((c) => c.id === activeChapterId) ?? NAV_CHAPTERS[0];
  const isOverDarkHero = overDarkHero && !isScrolled && !menuOpen;

  // Track scroll thresholds for pill morph & mobile thumb dock
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 48);
      setShowMobileDock(y > 240);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // GSAP ScrollTrigger: GPU-composited Solar progress line + scroll-synced emblem rotation
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.documentElement,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.25,
            },
          }
        );
      }

      if (emblemRef.current && !prefersReduced) {
        gsap.to(emblemRef.current, {
          rotation: 360,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  // Observe sections to update Live Chapter Indicator in the floating pill
  useEffect(() => {
    const elements = NAV_CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Sync hovered preview when menu opens + lock scroll + Escape key handling
  useEffect(() => {
    if (menuOpen) {
      setHoveredChapter(activeChapter);
      document.documentElement.classList.add("lenis-stopped");
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.classList.remove("lenis-stopped");
      document.body.style.overflow = "";
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("lenis-stopped");
      document.body.style.overflow = "";
    };
  }, [menuOpen, activeChapter]);

  const handleNavigate = (href: string) => {
    setMenuOpen(false);
    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 320);
  };

  const handleCtaFromMenu = () => {
    setMenuOpen(false);
    window.setTimeout(() => {
      onOpenRequest();
    }, 280);
  };

  return (
    <>
      {/* ====================================================================
          TOP MORPHING FLOATING PILL NAVBAR
         ==================================================================== */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 sm:px-6">
        <div
          className={cn(
            "pointer-events-auto relative flex w-full items-center justify-between overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isScrolled && !menuOpen
              ? "mt-3.5 max-w-4xl rounded-full border border-border-subtle bg-canvas/82 px-3.5 py-2 shadow-[0_14px_40px_-14px_rgba(1,26,51,0.22)] backdrop-blur-xl dark:shadow-[0_18px_46px_-14px_rgba(0,0,0,0.55)] sm:px-5"
              : "mt-0 max-w-7xl rounded-none border-b border-transparent bg-transparent px-1 py-4 sm:px-4"
          )}
        >
          {/* Left: Full Logo at Top -> Morphs into Scroll-Synced Rotating Emblem in Floating Pill */}
          <Link
            href="/"
            aria-label="The Real Islam — Home"
            onClick={() => setMenuOpen(false)}
            className="relative flex h-10 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <div
              className={cn(
                "flex items-center transition-all duration-500",
                isScrolled && !menuOpen
                  ? "pointer-events-none -translate-x-2 opacity-0"
                  : "translate-x-0 opacity-100"
              )}
            >
              <BrandLogo
                variant="horizontal"
                surface={isOverDarkHero ? "dark" : "auto"}
                priority
                className="h-8 sm:h-9"
              />
            </div>

            <div
              className={cn(
                "absolute left-0 flex items-center gap-2.5 transition-all duration-500",
                isScrolled && !menuOpen
                  ? "translate-x-0 opacity-100"
                  : "pointer-events-none translate-x-2 opacity-0"
              )}
            >
              <div ref={emblemRef} className="shrink-0 will-change-transform">
                <BrandLogo variant="emblem" className="h-8 w-8" />
              </div>
              <span className="hidden whitespace-nowrap font-serif text-lg font-semibold tracking-tight text-ink sm:inline">
                The Real <span className="text-accent">Islam</span>
              </span>
            </div>
          </Link>

          {/* Center: Clean Links at Top -> Morphs into Live Storytelling Chapter Indicator */}
          <div className="hidden items-center justify-center md:flex">
            {isScrolled && !menuOpen ? (
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open chapter index"
                className="group flex items-center gap-2.5 rounded-full border border-border-subtle bg-elevated/70 px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent cursor-pointer"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <div className="relative h-4 w-36 overflow-hidden text-left">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeChapter.id}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 flex items-center gap-1.5 truncate"
                    >
                      <span className="font-mono text-[11px] font-semibold text-accent">
                        {activeChapter.number}
                      </span>
                      <span className="text-ink-muted">/</span>
                      <span className="truncate text-ink">
                        {activeChapter.label}
                      </span>
                    </motion.span>
                  </AnimatePresence>
                </div>
              </button>
            ) : (
              <nav
                aria-label="Primary sections"
                className={cn(
                  "flex items-center gap-7 text-sm font-medium transition-opacity duration-300",
                  isOverDarkHero
                    ? "text-alabaster/80"
                    : "text-ink-secondary",
                  menuOpen && "pointer-events-none opacity-0"
                )}
              >
                {NAV_CHAPTERS.slice(1).map((chapter) => {
                  const isActive = activeChapterId === chapter.id;
                  return (
                    <a
                      key={chapter.id}
                      href={chapter.href}
                      className={cn(
                        "group relative py-1 transition-colors",
                        isOverDarkHero
                          ? "hover:text-alabaster"
                          : "hover:text-ink",
                        isActive && (isOverDarkHero ? "text-alabaster" : "text-ink")
                      )}
                    >
                      <span>{chapter.label}</span>
                      <span
                        className={cn(
                          "absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-accent transition-all duration-300",
                          isActive
                            ? "scale-100 opacity-100"
                            : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-80"
                        )}
                      />
                    </a>
                  );
                })}
              </nav>
            )}
          </div>

          {/* Right: Theme Toggle + Editorial Menu Trigger + Magnetic 10% Solar CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <ThemeToggle
              className={cn(
                "h-9 w-9 sm:h-10 sm:w-10",
                isOverDarkHero &&
                  "border-alabaster/20 bg-navy/55 text-alabaster hover:border-solar hover:text-solar"
              )}
            />

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="editorial-curtain-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-semibold tracking-wider uppercase backdrop-blur-md transition-all duration-300 hover:border-accent hover:text-accent sm:h-10 sm:px-4 cursor-pointer",
                isOverDarkHero
                  ? "border-alabaster/20 bg-navy/55 text-alabaster"
                  : "border-border-subtle bg-elevated/80 text-ink",
                menuOpen && "border-accent text-accent"
              )}
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <span className="relative flex h-3 w-4 flex-col items-center justify-center">
                <span
                  className={cn(
                    "absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300",
                    menuOpen ? "rotate-45" : "-translate-y-1"
                  )}
                />
                <span
                  className={cn(
                    "absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300",
                    menuOpen ? "-rotate-45" : "translate-y-1"
                  )}
                />
              </span>
            </button>

            <MagneticButton
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenRequest();
              }}
              className="group hidden items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-ink-on-solar shadow-md shadow-accent/15 transition-colors duration-300 hover:bg-accent-hover md:inline-flex cursor-pointer"
            >
              <span>Request Access</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>

          {/* 10% Solar Amber Reading Progress Hairline along the Floating Pill */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-6 bottom-0 h-[2px] overflow-hidden rounded-full transition-opacity duration-300",
              isScrolled && !menuOpen ? "opacity-100" : "opacity-0"
            )}
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-accent will-change-transform"
            />
          </div>
        </div>
      </header>

      {/* ====================================================================
          FULLSCREEN EDITORIAL CURTAIN MENU (WITH LIVE 60-30-10 MEDIA PREVIEW)
         ==================================================================== */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="editorial-curtain-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Platform chapters and private invitation menu"
            data-lenis-prevent
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-canvas text-ink"
          >
            {/* Subtle 10% Solar Glow in Curtain Corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,var(--accent-solar-glow)_0%,transparent_70%)] blur-2xl"
            />

            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-10 pt-28 lg:px-10">
              <div className="grid items-center gap-12 lg:grid-cols-12">
                {/* Left Column: Staggered Editorial Serif Index */}
                <div className="lg:col-span-7">
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.45 }}
                    className="mb-6 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Chapter Index
                  </motion.p>

                  <ul className="divide-y divide-border-subtle border-y border-border-subtle">
                    {NAV_CHAPTERS.map((chapter, index) => {
                      const isCurrent = activeChapterId === chapter.id;
                      const isHovered = hoveredChapter.id === chapter.id;

                      return (
                        <motion.li
                          key={chapter.id}
                          initial={{ opacity: 0, y: 26 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.22 + index * 0.065,
                            duration: 0.55,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <button
                            type="button"
                            onMouseEnter={() => setHoveredChapter(chapter)}
                            onFocus={() => setHoveredChapter(chapter)}
                            onClick={() => handleNavigate(chapter.href)}
                            className="group flex w-full items-center justify-between py-5 text-left transition-colors sm:py-6 cursor-pointer"
                          >
                            <div className="flex items-baseline gap-4 sm:gap-6">
                              <span
                                className={cn(
                                  "font-mono text-xs font-semibold transition-colors",
                                  isHovered || isCurrent
                                    ? "text-accent"
                                    : "text-ink-muted"
                                )}
                              >
                                {chapter.number}
                              </span>
                              <div>
                                <span
                                  className={cn(
                                    "block font-serif text-3xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl",
                                    isHovered || isCurrent
                                      ? "text-ink"
                                      : "text-ink-secondary"
                                  )}
                                >
                                  {chapter.label}
                                </span>
                                <span className="mt-1 block text-xs text-ink-muted sm:hidden">
                                  {chapter.summary}
                                </span>
                              </div>
                            </div>

                            <span
                              className={cn(
                                "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                                isHovered
                                  ? "border-accent bg-accent text-ink-on-solar"
                                  : "border-border-subtle text-ink-muted group-hover:border-accent"
                              )}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </span>
                          </button>
                        </motion.li>
                      );
                    })}
                  </ul>

                  {/* Mobile Direct CTA inside Menu */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.48, duration: 0.45 }}
                    className="mt-8 lg:hidden"
                  >
                    <button
                      type="button"
                      onClick={handleCtaFromMenu}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-semibold text-ink-on-solar transition hover:bg-accent-hover cursor-pointer"
                    >
                      <span>Request Private Group Access</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                </div>

                {/* Right Column (Desktop): Live 60-30-10 Hover Media Preview + Private CTA Card */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.55 }}
                  className="hidden space-y-6 lg:col-span-5 lg:block"
                >
                  <div className="relative overflow-hidden rounded-2xl">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={hoveredChapter.id}
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.32, ease: "easeOut" }}
                      >
                        <BrandMedia
                          src={hoveredChapter.previewImage}
                          alt={hoveredChapter.previewAlt}
                          width={1200}
                          height={900}
                          aspect="landscape"
                          grade="editorial"
                          badge={hoveredChapter.previewBadge}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="rounded-2xl border border-border-subtle bg-elevated p-6">
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      {hoveredChapter.summary}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-border-subtle pt-5">
                      <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <Lock className="h-3.5 w-3.5 text-accent" />
                        Moderated &amp; private
                      </span>
                      <button
                        type="button"
                        onClick={handleCtaFromMenu}
                        className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-ink-on-solar transition hover:bg-accent-hover cursor-pointer"
                      >
                        <span>Request Access</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Curtain Footer */}
            <div className="border-t border-border-subtle px-6 py-5 lg:px-10">
              <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
                <span>
                  100% confidential conversations · Reviewed personally by our
                  hosts
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                  ESC to close
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          MOBILE THUMB-ZONE FLOATING CTA DOCK (VISIBLE ON SCROLL)
         ==================================================================== */}
      <AnimatePresence>
        {showMobileDock && !menuOpen && (
          <motion.div
            initial={{ y: 84, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 84, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 md:hidden"
          >
            <div className="pointer-events-auto flex w-full max-w-sm items-center justify-between gap-3 rounded-full border border-border-subtle bg-canvas/90 p-2 pl-4 shadow-[0_14px_36px_-10px_rgba(1,26,51,0.32)] backdrop-blur-xl">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="flex min-w-0 items-center gap-2 text-left cursor-pointer"
              >
                <span className="font-mono text-[11px] font-semibold text-accent">
                  {activeChapter.number}
                </span>
                <span className="truncate text-xs font-medium text-ink">
                  {activeChapter.label}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenRequest}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-ink-on-solar transition hover:bg-accent-hover cursor-pointer"
              >
                <span>Request Access</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
