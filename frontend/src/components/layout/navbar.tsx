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
  overDarkHero?: boolean;
}

/**
 * Clean, Practical Editorial Navigation:
 * - Stays 100% consistent, spacious, and transparent throughout the ENTIRE Hero
 *   (including during the pinned Night -> Dawn transition) so nothing distracts the viewer.
 * - Transitions smoothly into a sleek frosted sticky bar ONLY once the user reaches
 *   the section AFTER the Hero (#visual-language), with a fine Solar Amber progress line.
 * - Retains the Editorial Fullscreen Curtain Menu with 60-30-10 hover previews.
 */
export function Navbar({ onOpenRequest, overDarkHero = true }: NavbarProps) {
  const [isPastHero, setIsPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState<string>(
    NAV_CHAPTERS[0].id
  );
  const [hoveredChapter, setHoveredChapter] = useState<NavChapter>(
    NAV_CHAPTERS[0]
  );

  const progressBarRef = useRef<HTMLDivElement>(null);

  const activeChapter =
    NAV_CHAPTERS.find((c) => c.id === activeChapterId) ?? NAV_CHAPTERS[0];
  const isOverDarkHero = overDarkHero && !isPastHero && !menuOpen;

  // Trigger navbar surface transition ONLY when entering the section AFTER the Hero
  useEffect(() => {
    const checkPastHero = () => {
      const nextSection = document.getElementById("visual-language");
      if (!nextSection) {
        setIsPastHero(window.scrollY > window.innerHeight * 1.5);
        return;
      }
      const rect = nextSection.getBoundingClientRect();
      setIsPastHero(rect.top <= 84);
    };

    checkPastHero();
    window.addEventListener("scroll", checkPastHero, { passive: true });
    window.addEventListener("resize", checkPastHero, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkPastHero);
      window.removeEventListener("resize", checkPastHero);
    };
  }, []);

  // GPU-composited Solar Amber reading progress hairline (visible only after Hero)
  useEffect(() => {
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
    });

    return () => ctx.revert();
  }, []);

  // Track active section for clean underline/dot indicator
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

  // Lock page scroll while fullscreen curtain menu is open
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
          CONSISTENT, PRACTICAL FULL-WIDTH EDITORIAL NAVBAR
          (Never shrinks or distorts inside the Hero; adopts frosted theme bar after Hero)
         ==================================================================== */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-400",
          isPastHero && !menuOpen
            ? "border-b border-border-subtle bg-canvas/88 backdrop-blur-xl shadow-[0_6px_28px_-14px_rgba(1,26,51,0.18)] dark:shadow-[0_10px_32px_-12px_rgba(0,0,0,0.5)]"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Left: Full Crisp Brand Logo (always single-line, zero wrapping) */}
          <Link
            href="/"
            aria-label="The Real Islam — Home"
            onClick={() => setMenuOpen(false)}
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <BrandLogo
              variant="horizontal"
              surface={isOverDarkHero ? "dark" : "auto"}
              priority
              className="h-8 sm:h-9"
            />
          </Link>

          {/* Center: Clear Direct Navigation Links */}
          <nav
            aria-label="Primary sections"
            className={cn(
              "hidden items-center gap-8 text-sm font-medium transition-opacity duration-300 md:flex",
              isOverDarkHero ? "text-alabaster/80" : "text-ink-secondary",
              menuOpen && "pointer-events-none opacity-0"
            )}
          >
            {NAV_CHAPTERS.slice(1).map((chapter) => {
              const isActive = activeChapterId === chapter.id && isPastHero;
              return (
                <a
                  key={chapter.id}
                  href={chapter.href}
                  className={cn(
                    "group relative whitespace-nowrap py-1 transition-colors",
                    isOverDarkHero ? "hover:text-alabaster" : "hover:text-ink",
                    isActive && (isOverDarkHero ? "text-alabaster" : "text-ink")
                  )}
                >
                  <span>{chapter.label}</span>
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-1 mx-auto h-1 w-1 rounded-full bg-accent transition-all duration-300",
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-80"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + Menu Button + Primary Solar CTA */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <ThemeToggle
              className={cn(
                "h-9 w-9 sm:h-10 sm:w-10",
                isOverDarkHero &&
                  "border-alabaster/20 bg-navy/45 text-alabaster hover:border-solar hover:text-solar"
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
                  ? "border-alabaster/20 bg-navy/45 text-alabaster"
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
              className="group hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-ink-on-solar transition-colors duration-300 hover:bg-accent-hover md:inline-flex cursor-pointer"
            >
              <span>Request Access</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Fine 10% Solar Amber Reading Progress Bar (only visible after leaving Hero) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden transition-opacity duration-300",
            isPastHero && !menuOpen ? "opacity-100" : "opacity-0"
          )}
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-accent will-change-transform"
          />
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
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,var(--accent-solar-glow)_0%,transparent_70%)] blur-2xl"
            />

            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-10 pt-28 lg:px-10">
              <div className="grid items-center gap-12 lg:grid-cols-12">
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
    </>
  );
}
