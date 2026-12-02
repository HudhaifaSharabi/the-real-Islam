"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ThemeToggle } from "@/components/brand/theme-toggle";

interface NavbarProps {
  onOpenRequest: () => void;
}

export function Navbar({ onOpenRequest }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/80 backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          aria-label="The Real Islam — Home"
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <BrandLogo variant="horizontal" priority className="h-9 sm:h-10" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-medium text-ink-secondary md:flex"
        >
          <a
            href="#journey"
            className="transition-colors hover:text-ink"
          >
            The Journey
          </a>
          <a
            href="#visual-language"
            className="transition-colors hover:text-ink"
          >
            Visual Sanctuary
          </a>
          <a
            href="#private-groups"
            className="transition-colors hover:text-ink"
          >
            Private Groups
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={onOpenRequest}
            className="group inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-ink-on-solar transition-all duration-300 hover:bg-accent-hover sm:px-5 sm:text-sm cursor-pointer"
          >
            <span>Request Access</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
