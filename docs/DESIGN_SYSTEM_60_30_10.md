# The Real Islam — 60-30-10 Design System & Visual Art Direction

This document defines the strict **3-color, 60-30-10 visual system** for **The Real Islam** across UI components, Light & Dark themes, motion/3D scenes, and **all photographic & visual media**.

---

## 1. Exact Brand Palette (Sampled Directly from Official Logo)

Our entire platform uses **3 foundational colors** derived straight from the official brand mark:

| Role | Token Name | Exact HEX | Essence & Emotion |
|---|---|---|---|
| **Daylight Canvas** | `Alabaster` | `#F8F7F4` | Warmth, clarity, editorial serenity, intellectual openness |
| **Deep Structure** | `Midnight Navy` | `#011A33` | Depth, reflection, trust, dignity, night sky before dawn |
| **Solar Accent** | `Solar Amber` | `#FD9A01` | Guidance, warmth, dawn light, focal CTAs |

> **Strict Rule:** Do not introduce unrelated fourth accent colors (no random purples, greens, or bright blues). Semantic feedback states (errors/warnings) stay muted and appear only inside form validation or admin alerts.

---

## 2. The 60-30-10 Ratio in Light Mode & Dark Mode

### Light Mode (`data-theme="light"` — *Daylight Sanctuary*)
| Ratio | Brand Color | CSS Tokens | Where It Is Used |
|---|---|---|---|
| **60% Dominant** | **Alabaster `#F8F7F4`** | `--surface-canvas`, `--surface-elevated (#FFFFFF)`, `--surface-subtle (#F1EFEA)` | Page backgrounds, reading space, breathing room, open canvas |
| **30% Secondary** | **Midnight Navy `#011A33`** | `--ink-primary`, `--ink-secondary`, `--surface-contrast`, `--border-subtle` | Editorial headlines, body text, cards/contrast sections, navigation structure, footer |
| **10% Accent** | **Solar Amber `#FD9A01`** | `--accent-solar`, `--accent-solar-hover (#E38900)` | Primary CTAs (*Request to Join*), active indicators, key typographic highlights, subtle solar glow |

### Dark Mode (`data-theme="dark"` — *Midnight Reflection*)
| Ratio | Brand Color | CSS Tokens | Where It Is Used |
|---|---|---|---|
| **60% Dominant** | **Midnight Navy `#011A33`** | `--surface-canvas`, `--surface-deep (#011224)`, `--surface-elevated (#052545)` | Page backgrounds, contemplative space, elevated cards |
| **30% Secondary** | **Alabaster `#F8F7F4`** | `--ink-primary`, `--ink-secondary`, `--border-subtle` | Crisp readable typography, icons, refined hairline borders, structural cards |
| **10% Accent** | **Solar Amber `#FD9A01`** | `--accent-solar`, `--accent-solar-hover (#FFA926)` | Primary CTAs, luminous focus accents, subtle dawn radiance (mirroring the logo) |

---

## 3. Enforcing 60-30-10 on Images, Photography & 3D Scenes

Every photograph, editorial illustration, video frame, and Three.js / Rive scene on **The Real Islam** must strictly harmonize with the 60-30-10 palette so the platform feels like one cohesive, museum-grade experience.

### A. Visual Composition Ratios for Media
- **For Light Mode Hero / Editorial Photos:**
  - **60%** clean warm alabaster/sandstone/daylight negative space (`#F8F7F4` tonal range)
  - **30%** deep navy shadows, architecture, silhouettes, or calm water/night-blue tones (`#011A33` tonal range)
  - **10%** a single warm golden light source — sunrise rim light, lantern glow, or warm amber reflection (`#FD9A01` tonal range)
- **For Dark Mode / Contemplative Scenes:**
  - **60%** deep midnight sky, quiet shadow, or navy architectural depth (`#011A33`)
  - **30%** soft alabaster mist, silver-warm moonlight, or crisp stone highlights (`#F8F7F4`)
  - **10%** warm golden dawn horizon or focal amber glow (`#FD9A01`)

### B. Engineering Enforcement (`<BrandMedia />` Component)
All platform images should render through `src/components/media/brand-media.tsx`:
- **`grade="editorial"` (Default for Photography):** Keeps skin tones and natural scenes authentic while applying subtle CSS/SVG color temperature harmonizing (`#011A33` shadow tint + soft `#FD9A01` 10% warm solar sheen + clean vignette).
- **`grade="tritone"` (Strict Graphic / Background Art):** Maps luminance strictly through the SVG `<feComponentTransfer>` tri-tone filter (`#011A33` → `#F8F7F4` → `#FD9A01`) for 100% locked 3-color editorial graphics.
- **`grade="raw"`:** For brand marks or pre-graded studio photography already exported to our exact LUT.

### C. Ready-to-Use AI / Studio Art Direction Prompt Suffix
Append this standard style block when commissioning or generating images for the platform:
```text
Editorial fine-art photography, calm contemplative atmosphere, strict 60-30-10 color palette:
60% warm alabaster ivory (#F8F7F4) negative space [or 60% deep midnight navy (#011A33) for dark sections],
30% deep midnight navy (#011A33) architectural shadows [or 30% soft alabaster highlights],
10% single warm solar amber (#FD9A01) golden hour light accent.
Clean composition, natural lighting, no text, no clutter, museum-grade editorial look.
```

---

## 4. Typography Pairing (Western Editorial Credibility)

- **Display / Headings:** `Cormorant Garamond` (Serif — dignified, timeless, reflective, echoes the serif craft of *The Real Islam* wordmark).
- **Body / UI / Chat:** `Plus Jakarta Sans` (Geometric Humanist Sans — effortless legibility on desktop and mobile screens).

---

## 5. Brand Logo Assets & Dark-Mode Usage

| Variant | File Path | Usage |
|---|---|---|
| Horizontal (Light Mode) | `/brand/logo-horizontal-light.png` | Primary Navbar & Header in Light Mode |
| Horizontal (Dark Mode) | `/brand/logo-horizontal-dark.png` | Primary Navbar & Header in Dark Mode (Alabaster text/crescent + Solar Amber rays) |
| Stacked (Light / Dark) | `/brand/logo-stacked-light.png` & `-dark.png` | Hero intros, Auth/Invite emails, Footer |
| Emblem Only (Light / Dark) | `/brand/logo-emblem-light.png` & `-dark.png` | Favicon, mobile compact mark, loading transitions, 3D accent reference |
