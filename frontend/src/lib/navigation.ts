export interface NavChapter {
  id: string;
  number: string;
  label: string;
  href: string;
  summary: string;
  previewImage: string;
  previewAlt: string;
  previewBadge: string;
}

export const NAV_CHAPTERS: NavChapter[] = [
  {
    id: "hero",
    number: "01",
    label: "Beginning",
    href: "#hero",
    summary:
      "Step beyond the headlines into a calm, dignified space built for honest inquiry.",
    previewImage: "/media/sanctuary-dawn.svg",
    previewAlt: "Daylight sanctuary horizon in 60-30-10 alabaster, navy, and solar amber",
    previewBadge: "Chapter 01 · Prologue",
  },
  {
    id: "visual-language",
    number: "02",
    label: "Visual Sanctuary",
    href: "#visual-language",
    summary:
      "Strict 60-30-10 visual serenity across light mode, dark mode, and editorial imagery.",
    previewImage: "/media/contemplation-arch.svg",
    previewAlt: "Midnight contemplation arch in 60-30-10 midnight navy, alabaster, and solar amber",
    previewBadge: "Chapter 02 · Craft & Calm",
  },
  {
    id: "journey",
    number: "03",
    label: "How It Works",
    href: "#journey",
    summary:
      "Three respectful steps from submitting a private request to entering a guided conversation.",
    previewImage: "/media/sanctuary-dawn.svg",
    previewAlt: "Guided dawn journey composition",
    previewBadge: "Chapter 03 · The Process",
  },
  {
    id: "private-groups",
    number: "04",
    label: "Private Groups",
    href: "#private-groups",
    summary:
      "Small, invitation-only circles reviewed personally so every sincere question is heard.",
    previewImage: "/media/contemplation-arch.svg",
    previewAlt: "Quiet sanctuary lantern illumination",
    previewBadge: "Chapter 04 · Invitation",
  },
];
