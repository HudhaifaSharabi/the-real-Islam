import Image from "next/image";
import { cn } from "@/lib/utils";

export type BrandLogoVariant = "horizontal" | "stacked" | "emblem";

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
  priority?: boolean;
  /** Force a specific contrast surface regardless of current page theme */
  surface?: "auto" | "light" | "dark";
}

const VARIANT_CONFIG: Record<
  BrandLogoVariant,
  {
    lightSrc: string;
    darkSrc: string;
    width: number;
    height: number;
    defaultClass: string;
  }
> = {
  horizontal: {
    lightSrc: "/brand/logo-horizontal-light.png",
    darkSrc: "/brand/logo-horizontal-dark.png",
    width: 1024,
    height: 341,
    defaultClass: "h-9 w-auto",
  },
  stacked: {
    lightSrc: "/brand/logo-stacked-light.png",
    darkSrc: "/brand/logo-stacked-dark.png",
    width: 1024,
    height: 682,
    defaultClass: "h-24 w-auto",
  },
  emblem: {
    lightSrc: "/brand/logo-emblem-light.png",
    darkSrc: "/brand/logo-emblem-dark.png",
    width: 1024,
    height: 1024,
    defaultClass: "h-10 w-10",
  },
};

/**
 * Renders The Real Islam official logo with zero hydration flash
 * by switching CSS visibility between pre-rendered Light and Dark PNG assets.
 */
export function BrandLogo({
  variant = "horizontal",
  className,
  priority = false,
  surface = "auto",
}: BrandLogoProps) {
  const cfg = VARIANT_CONFIG[variant];

  if (surface === "light") {
    return (
      <Image
        src={cfg.lightSrc}
        alt="The Real Islam"
        width={cfg.width}
        height={cfg.height}
        priority={priority}
        className={cn(cfg.defaultClass, "select-none object-contain", className)}
      />
    );
  }

  if (surface === "dark") {
    return (
      <Image
        src={cfg.darkSrc}
        alt="The Real Islam"
        width={cfg.width}
        height={cfg.height}
        priority={priority}
        className={cn(cfg.defaultClass, "select-none object-contain", className)}
      />
    );
  }

  return (
    <span className="inline-flex items-center">
      <Image
        src={cfg.lightSrc}
        alt="The Real Islam"
        width={cfg.width}
        height={cfg.height}
        priority={priority}
        className={cn(
          cfg.defaultClass,
          "block select-none object-contain dark:hidden",
          className
        )}
      />
      <Image
        src={cfg.darkSrc}
        alt="The Real Islam"
        width={cfg.width}
        height={cfg.height}
        priority={priority}
        className={cn(
          cfg.defaultClass,
          "hidden select-none object-contain dark:block",
          className
        )}
      />
    </span>
  );
}
