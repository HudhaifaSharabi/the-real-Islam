import Image, { type ImageProps } from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type MediaGradeMode = "editorial" | "tritone" | "raw";

interface BrandMediaProps extends Omit<ImageProps, "className"> {
  /**
   * 60-30-10 color grading treatment:
   * - "editorial": Preserves natural skin/scene realism while harmonizing shadows (#011A33),
   *   highlights (#F8F7F4), and a 10% warm solar rim (#FD9A01).
   * - "tritone": Locks luminance strictly to the 3 brand colors via SVG color mapping.
   * - "raw": Unmodified source for pre-graded studio imagery.
   */
  grade?: MediaGradeMode;
  aspect?: "landscape" | "portrait" | "square" | "wide";
  caption?: string;
  badge?: string;
  className?: string;
  imageClassName?: string;
  children?: ReactNode;
}

const ASPECT_MAP = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  wide: "aspect-[16/9]",
};

/**
 * Mount once inside RootLayout so any <BrandMedia grade="tritone" /> can reference
 * the strict 3-color luminance gradient (#011A33 -> #F8F7F4 -> #FD9A01).
 */
export function BrandMediaFilters() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 overflow-hidden"
    >
      <defs>
        <filter id="tri-tone-60-30-10" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.2126 0.7152 0.0722 0 0
                    0.2126 0.7152 0.0722 0 0
                    0.2126 0.7152 0.0722 0 0
                    0      0      0      1 0"
          />
          <feComponentTransfer>
            {/* Maps luminance stops: 0.0=#011A33 | 0.65=#F8F7F4 | 1.0=#FD9A01 */}
            <feFuncR type="table" tableValues="0.004 0.14 0.973 0.992" />
            <feFuncG type="table" tableValues="0.102 0.24 0.969 0.604" />
            <feFuncB type="table" tableValues="0.200 0.36 0.957 0.004" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Enforces the 60-30-10 visual harmony system on all photographic and editorial media.
 */
export function BrandMedia({
  grade = "editorial",
  aspect = "landscape",
  caption,
  badge,
  className,
  imageClassName,
  alt,
  children,
  ...props
}: BrandMediaProps) {
  return (
    <figure className={cn("group relative", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-2xl border border-border-subtle bg-subtle",
          ASPECT_MAP[aspect]
        )}
      >
        <Image
          alt={alt}
          className={cn(
            "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
            grade === "editorial" && "media-grade-editorial",
            grade === "tritone" && "media-grade-tritone",
            imageClassName
          )}
          {...props}
        />

        {grade !== "raw" && (
          <>
            {/* 60% Dominant + 30% Secondary atmospheric harmonizing wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--media-secondary-shadow)] via-[var(--media-dominant-tint)] to-transparent mix-blend-multiply dark:mix-blend-normal"
            />
            {/* 10% Solar Amber subtle golden-hour rim light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,var(--media-accent-rim),transparent_48%)]"
            />
          </>
        )}

        {badge && (
          <span className="absolute left-4 top-4 rounded-full border border-border-subtle bg-canvas/85 px-3 py-1 text-[11px] font-medium tracking-wider uppercase text-ink backdrop-blur-md">
            {badge}
          </span>
        )}

        {children}
      </div>

      {caption && (
        <figcaption className="mt-3 text-xs leading-relaxed text-ink-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
