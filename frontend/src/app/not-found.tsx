import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeToggle } from "@/components/brand/theme-toggle";

/**
 * Editorial 404 Not Found Page for The Real Islam:
 * Restrained, human, magazine-grade composition using real doorway photography
 * and strictly obeying the 3-color 60-30-10 Light/Dark system.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col justify-between bg-canvas text-ink">
      {/* Top Bar */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 lg:px-10">
        <Link
          href="/"
          aria-label="The Real Islam — Home"
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <BrandLogo variant="horizontal" priority className="h-8 sm:h-9" />
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Asymmetric Editorial Composition */}
      <section className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 py-10 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: Restrained Editorial Copy */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[1.5px] w-10 bg-accent" />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.26em] text-accent">
              404 · Unopened Door
            </span>
          </div>

          <h1 className="mt-7 font-display text-4xl font-semibold uppercase leading-[1.08] tracking-[0.08em] text-ink sm:text-5xl lg:text-6xl">
            <span className="block">This Door</span>
            <span className="mt-1 block text-accent">Is Not Open</span>
          </h1>

          <p className="mt-6 max-w-md font-serif text-xl leading-relaxed text-ink-secondary sm:text-2xl">
            The page you were looking for has moved or was never placed here.
            Let us guide you quietly back to the beginning.
          </p>

          <div className="mt-10">
            <Link
              href="/"
              className="group relative inline-flex items-center overflow-hidden rounded-[3px] border border-accent bg-transparent text-ink transition-colors duration-500 hover:text-navy"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
              />
              <span className="relative z-10 flex items-center border-r border-accent/40 px-4 py-3.5 transition-colors duration-500 group-hover:border-navy/25">
                <ArrowLeft className="h-4 w-4 text-accent transition-all duration-300 group-hover:-translate-x-1 group-hover:text-navy" />
              </span>
              <span className="relative z-10 px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.22em]">
                Return Home
              </span>
            </Link>
          </div>
        </div>

        {/* Right: Real Framed Photography Print (Morning in Light Mode / Night in Dark Mode) */}
        <div className="lg:col-span-6">
          <figure>
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-subtle bg-[#06090f]">
              {/* City layer */}
              <Image
                src="/hero/scene-2/03-City.png"
                alt="Morning sky beyond the doorway"
                fill
                unoptimized
                className="block object-cover object-left-top dark:hidden"
              />
              <Image
                src="/hero/scene-1/city-night.jpg"
                alt="Night sky beyond the doorway"
                fill
                unoptimized
                className="hidden object-cover object-left-top dark:block"
              />

              {/* Room layer */}
              <Image
                src="/hero/scene-2/02-Room.png"
                alt="Quiet sunlit sanctuary"
                fill
                unoptimized
                className="block object-cover object-center dark:hidden"
              />
              <Image
                src="/hero/scene-1/Midtown-Room-Night.png"
                alt="Quiet midnight room"
                fill
                unoptimized
                className="hidden object-cover object-center dark:block"
              />

              {/* Door foreground */}
              <Image
                src="/hero/scene-2/01-Foreground.png"
                alt=""
                aria-hidden="true"
                fill
                unoptimized
                className="block object-cover object-right dark:hidden"
              />
              <Image
                src="/hero/scene-1/door-foreground.webp"
                alt=""
                aria-hidden="true"
                fill
                unoptimized
                className="hidden object-cover object-right dark:block"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              <span>The Real Islam</span>
              <span>Page Not Found</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-border-subtle px-6 py-6 text-[11px] text-ink-muted lg:px-10">
        <span>© {new Date().getFullYear()} The Real Islam</span>
        <span>Clarity · Reflection · Peace</span>
      </footer>
    </main>
  );
}
