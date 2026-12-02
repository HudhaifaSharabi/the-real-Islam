"use client";

import { useState } from "react";
import { ArrowRight, Lock, MessageSquareHeart, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SolarHorizon } from "@/components/canvas/solar-horizon";
import { Reveal } from "@/components/motion/reveal";
import { BrandMedia } from "@/components/media/brand-media";
import { JoinRequestModal } from "@/components/cta/join-request-modal";

const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Request Private Access",
    description:
      "Share a first name or alias and the question closest to your heart. No public profile required.",
  },
  {
    step: "02",
    title: "Personal Review & Care",
    description:
      "Our moderation team reviews each request in our private desk to ensure every circle remains calm, sincere, and troll-free.",
  },
  {
    step: "03",
    title: "Enter a Quiet Conversation",
    description:
      "Receive a private invitation link to a small, respectful group guided by knowledgeable hosts who listen first.",
  },
];

const PALETTE_SWATCHES = [
  {
    ratio: "60%",
    role: "Dominant Canvas",
    lightLabel: "Alabaster Ivory (#F8F7F4)",
    darkLabel: "Midnight Navy (#011A33)",
    swatchClass: "bg-canvas border border-border-strong",
  },
  {
    ratio: "30%",
    role: "Secondary Structure & Ink",
    lightLabel: "Midnight Navy (#011A33)",
    darkLabel: "Alabaster Ivory (#F8F7F4)",
    swatchClass: "bg-ink",
  },
  {
    ratio: "10%",
    role: "Solar Focal Accent & CTA",
    lightLabel: "Solar Amber (#FD9A01)",
    darkLabel: "Solar Amber (#FD9A01)",
    swatchClass: "bg-accent",
  },
];

export function HomeExperience() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Navbar onOpenRequest={() => setModalOpen(true)} />

      <main className="flex-1">
        {/* ================================================================
            HERO SECTION — 60% Canvas | 30% Deep Editorial Ink | 10% Solar CTA
           ================================================================ */}
        <section
          id="hero"
          className="relative flex min-h-screen items-center overflow-hidden border-b border-border-subtle pt-20"
        >
          <SolarHorizon />

          <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
            <div className="max-w-2xl">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-elevated/80 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-ink-secondary backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  A Quiet Space for Honest Questions
                </span>
              </Reveal>

              <Reveal delay={0.1}>
                <h1 className="mt-8 font-serif text-5xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                  Beyond the headlines lies{" "}
                  <span className="text-accent">a story of light</span> worth
                  hearing yourself.
                </h1>
              </Reveal>

              <Reveal delay={0.2}>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                  Explore the real message of Islam with clarity, dignity, and
                  openness—from the place of Jesus and scripture to life&apos;s
                  deepest questions—then join a private, moderated conversation
                  at your own pace.
                </p>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-4 text-sm font-semibold text-ink-on-solar shadow-lg shadow-accent/20 transition-all duration-300 hover:bg-accent-hover cursor-pointer"
                  >
                    <span>Request Private Group Access</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  <a
                    href="#journey"
                    className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-elevated/60 px-7 py-4 text-sm font-medium text-ink backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>How Conversations Work</span>
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.38}>
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-accent" />
                    Invitation-only groups
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                    Respectful, zero-pressure dialogue
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-accent" />
                    Light &amp; Dark editorial modes
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================================================================
            60-30-10 VISUAL ARCHITECTURE & MEDIA SYSTEM FOUNDATION
           ================================================================ */}
        <section
          id="visual-language"
          className="border-b border-border-subtle py-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent">
                  Brand &amp; Media Foundation
                </p>
                <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                  Disciplined 60-30-10 harmony across UI, Light/Dark themes, and
                  imagery.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                  Every surface, typographic layer, 3D horizon accent, and
                  curated photograph shares the exact three colors of The Real
                  Islam brand mark—creating immediate visual calm and trust.
                </p>
              </div>
            </Reveal>

            {/* 3-Color Ratio Swatches */}
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {PALETTE_SWATCHES.map((item, idx) => (
                <Reveal key={item.ratio} delay={idx * 0.08}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-6 transition-colors hover:border-border-strong">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-4xl font-semibold text-ink">
                        {item.ratio}
                      </span>
                      <span
                        className={`h-9 w-9 rounded-full ${item.swatchClass}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-6">
                      <h3 className="text-sm font-semibold text-ink">
                        {item.role}
                      </h3>
                      <p className="mt-1.5 text-xs text-ink-muted">
                        Light: {item.lightLabel}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        Dark: {item.darkLabel}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* 60-30-10 Media System Showcase */}
            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              <Reveal>
                <BrandMedia
                  src="/media/sanctuary-dawn.svg"
                  alt="Daylight sanctuary editorial composition following 60% alabaster, 30% midnight navy, 10% solar amber"
                  width={1200}
                  height={900}
                  grade="editorial"
                  badge="60-30-10 · Daylight Editorial"
                  caption="Light-balanced imagery: 60% warm alabaster space, 30% deep navy architecture, and a 10% solar golden horizon."
                />
              </Reveal>

              <Reveal delay={0.12}>
                <BrandMedia
                  src="/media/contemplation-arch.svg"
                  alt="Midnight reflection architectural composition following 60% midnight navy, 30% alabaster light lines, 10% solar amber"
                  width={1200}
                  height={900}
                  grade="editorial"
                  badge="60-30-10 · Midnight Contemplation"
                  caption="Dark-balanced imagery: 60% deep midnight navy serenity, 30% alabaster architectural lines, and 10% warm lantern radiance."
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================================================================
            PRIVATE REQUEST-BASED CONVERSATION GROUPS (THE CORE CTA)
           ================================================================ */}
        <section id="journey" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent">
                    Private Moderated Groups
                  </p>
                  <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                    Built for genuine dialogue, protected by personal approval.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
                  Every group entry is reviewed through our Frappe moderation
                  desk so seekers can ask real questions without noise or
                  judgment.
                </p>
              </div>
            </Reveal>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {JOURNEY_STEPS.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.1}>
                  <div className="flex h-full flex-col rounded-2xl border border-border-subtle bg-elevated p-7">
                    <span className="font-serif text-3xl font-semibold text-accent">
                      {item.step}
                    </span>
                    <h3 className="mt-5 font-serif text-2xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Signature Contrast CTA Banner (30% Deep Contrast Surface + 10% Solar Action) */}
            <Reveal delay={0.15}>
              <div
                id="private-groups"
                className="relative mt-16 overflow-hidden rounded-3xl border border-border-subtle bg-contrast px-8 py-14 text-ink-on-contrast sm:px-14 sm:py-16"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(253,154,1,0.34)_0%,transparent_70%)]"
                />

                <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                  <div className="max-w-2xl">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-accent">
                      <MessageSquareHeart className="h-4 w-4" />
                      Your Seat at the Table
                    </span>
                    <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                      Have a sincere question you&apos;ve never had a safe place
                      to ask?
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-80 sm:text-base">
                      Submit a private request in 30 seconds. A real host will
                      review it and welcome you into a respectful conversation
                      group tailored to your questions.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-ink-on-solar transition-all duration-300 hover:bg-accent-hover cursor-pointer"
                  >
                    <span>Request to Join a Group</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />

      <JoinRequestModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
