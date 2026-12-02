"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";

const joinRequestSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "Please share a first name or preferred alias."),
  email: z.string().trim().email("Please enter a valid email address."),
  topic: z.string().min(1, "Please select a conversation group topic."),
  question: z
    .string()
    .max(600, "Please keep your note under 600 characters.")
    .optional(),
});

type JoinRequestValues = z.infer<typeof joinRequestSchema>;

const GROUP_TOPICS = [
  "Jesus in Islam & The Gospel — Honest Q&A",
  "Understanding One God (Tawhid) & Scripture",
  "Historical Evidence & The Quran",
  "Private First-Time Seeker Conversation",
];

interface JoinRequestModalProps {
  open: boolean;
  onClose: () => void;
}

export function JoinRequestModal({ open, onClose }: JoinRequestModalProps) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<JoinRequestValues>({
    resolver: zodResolver(joinRequestSchema),
    defaultValues: {
      displayName: "",
      email: "",
      topic: GROUP_TOPICS[0],
      question: "",
    },
  });

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      setSubmittedRef(null);
      setServerError(null);
      reset();
    }, 250);
  };

  const onSubmit = async (values: JoinRequestValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/join-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await res.json()) as {
        referenceId?: string;
        error?: string;
      };

      if (!res.ok || !data.referenceId) {
        throw new Error(data.error || "Unable to submit your request right now.");
      }

      setSubmittedRef(data.referenceId);
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="join-request-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-navy/70 backdrop-blur-sm"
          />

          {/* Modal Surface (60% Canvas, 30% Ink/Structure, 10% Solar Accent) */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-border-subtle bg-canvas p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close dialog"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-ink-muted transition hover:border-accent hover:text-accent cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {submittedRef ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3
                  id="join-request-title"
                  className="font-serif text-3xl font-semibold text-ink"
                >
                  Request Received with Care
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
                  Our moderation team reviews every request personally to keep
                  each conversation calm, sincere, and respectful. You will
                  receive your private invite link by email shortly.
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-subtle px-4 py-1.5 text-xs font-medium text-ink">
                  <span>Reference:</span>
                  <span className="font-mono text-accent">{submittedRef}</span>
                </div>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 text-sm font-semibold text-ink-on-solar transition hover:bg-accent-hover cursor-pointer"
                  >
                    Return to Platform
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6 pr-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-accent">
                    <Lock className="h-3 w-3" />
                    Private & Moderated Access
                  </span>
                  <h3
                    id="join-request-title"
                    className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink"
                  >
                    Request to Join a Private Conversation
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    No pressure, no public posting. Every group is small,
                    respectful, and entry is by personal approval.
                  </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label
                      htmlFor="displayName"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                    >
                      First Name or Alias
                    </label>
                    <input
                      id="displayName"
                      type="text"
                      placeholder="e.g., David or Anonymous Seeker"
                      {...register("displayName")}
                      className={cn(
                        "w-full rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none",
                        errors.displayName && "border-accent"
                      )}
                    />
                    {errors.displayName && (
                      <p className="mt-1 text-xs text-accent">
                        {errors.displayName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                    >
                      Private Email (for your invite link only)
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      {...register("email")}
                      className={cn(
                        "w-full rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none",
                        errors.email && "border-accent"
                      )}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-accent">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="topic"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                    >
                      Conversation Group Focus
                    </label>
                    <select
                      id="topic"
                      {...register("topic")}
                      className="w-full rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      {GROUP_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="question"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
                    >
                      What question is on your heart? (Optional)
                    </label>
                    <textarea
                      id="question"
                      rows={3}
                      placeholder="Share anything you would like to explore..."
                      {...register("question")}
                      className="w-full resize-none rounded-xl border border-border-subtle bg-elevated px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                    />
                  </div>

                  {serverError && (
                    <p className="rounded-xl border border-accent/40 bg-accent-soft px-4 py-2.5 text-xs font-medium text-ink">
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-ink-on-solar transition-all duration-300 hover:bg-accent-hover disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {isSubmitting
                        ? "Sending Request..."
                        : "Submit Private Access Request"}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] text-ink-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                    100% confidential. Never shared with third parties.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
