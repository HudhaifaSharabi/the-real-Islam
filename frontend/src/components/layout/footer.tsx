import { BrandLogo } from "@/components/brand/brand-logo";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-subtle/60">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-12 sm:flex-row sm:items-center lg:px-10">
        <div className="space-y-3">
          <BrandLogo variant="horizontal" className="h-8" />
          <p className="max-w-md text-xs leading-relaxed text-ink-muted">
            A quiet, respectful digital sanctuary built for honest inquiry,
            clarity, and private moderated conversation.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 text-xs text-ink-muted sm:items-end">
          <p className="font-medium text-ink-secondary">
            60-30-10 Design Architecture · Headless Frappe + Next.js
          </p>
          <p>© {new Date().getFullYear()} The Real Islam. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
