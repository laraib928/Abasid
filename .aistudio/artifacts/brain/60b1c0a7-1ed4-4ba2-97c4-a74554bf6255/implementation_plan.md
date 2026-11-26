# Abbasid Property — Hero, Manifesto & Floating Navigator Restoration Plan

This plan reverts the previous 2-column left-rail layout and copy changes on the homepage back to the full-bleed video hero and light scroll-highlighted Manifesto gallery, while restoring the floating bottom-left section navigator with dedicated clearance so it never overlaps hero typography or clips at the bottom edge.

## User Review & Critical Decisions

> [!IMPORTANT]
> All core direction choices were confirmed in your clarifying answers. Please review this blueprint and click **Proceed** to execute the restoration, or share any adjustments before we touch code.

- **Confirmed Decision 1 (Revert Hero & Manifesto)**: Undo all layout and copy changes from the previous turn, restoring the original full-bleed dark video Hero copy (`"Property, considered."`, right-aligned contrast statement, `"See Our Pricing"`, `"Our Commitment"`, and `"Scroll to Explore"`) and the `768px` (`md`) header breakpoint.
- **Confirmed Decision 2 (Light Scroll-Highlighted Manifesto)**: Restore the crisp off-white gallery band (`#F6F6F5`) directly beneath the Hero with word-by-word scroll illumination and bracketed discipline markers.
- **Confirmed Decision 3 (Overlap-Free Floating Navigator)**: Restore the floating bottom-left section navigator with automatic dark/light contrast inversion, paired with desktop gutter clearance and `min-h-screen` hero framing so headlines and paragraphs never collide with the navigator or clip at the bottom of shorter viewports.

---

## 1. Overview & Core Concept

- **What It Does**: Restores the signature opening cadence of the Abbasid Property homepage—moving smoothly from a dark, full-bleed sculptural monochrome video Hero directly into a crisp light-gallery Manifesto band, followed by the sticky 4-spline convergence showcase, animated wireframe division cards, pixel-block wipe, interactive opportunities index, founder spotlight, pricing tiers, charter, wider group, and closing horizon-arc CTA.
- **Target Audience / Persona**: UK residential landlords, commercial property owners, tenants, and investors evaluating Abbasid Property’s services and staged transparent pricing.
- **Key Value**: Preserves the cohesive reference-video animation rhythm and high-contrast monochrome gallery aesthetic while eliminating text collision on standard laptop and wide desktop screens.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Arrival (Hero)**: Visitors land on a full-viewport obsidian stage animated by the looping dark monochrome swirl video (untouched). The right-upper editorial statement frames the consultancy proposition, while the bottom-left block presents `"Property, considered."`, primary `"See Our Pricing"` CTA, `"Our Commitment"` link, and bottom-right `"Scroll to Explore"` cue.
  2. **Scroll Transition into Manifesto**: Scrolling down (or clicking `"Scroll to Explore"`) enters the crisp `#F6F6F5` gallery Manifesto band where each word illuminates sequentially from muted grey to deep obsidian black, keeping the opening rhythm bright and sculptural before descending into the sticky 4-spline philosophy showcase.
  3. **Persistent Section Navigation**: On desktop viewports, the floating bottom-left navigator highlights the currently visible section (`Overview`, `Manifesto`, `Philosophy`, `Divisions`, `Opportunities`, `Founder`, `Pricing`, `Contact`) with an animated monochrome highlight block that automatically flips between dark-on-light and light-on-dark surfaces. Clicking any label smooth-scrolls directly to that band.

- **Visual Identity & Theme**:
  - *Aesthetic Direction*: Strictly monochrome luxury architectural gallery (White, Black, and Grey only—zero chromatic accents).
  - *Color Palette & Mood*: Obsidian hero & structural contrast bands (`#0A0A0A`, `#111111`), crisp pure white canvas (`#FFFFFF`), architectural off-white gallery surface (`#F6F6F5`), muted neutral grey metadata (`#737373` / `#A3A3A3`), and hairline monochrome dividers (`#E5E5E5` / `#262626`).
  - *Typography & Hierarchy*: `Cormorant Garamond` display serif for monumental headings and scroll-illuminated manifesto copy, `Plus Jakarta Sans` for crisp body prose, and `IBM Plex Mono` for tabular numerals, indices, and floating section labels.
  - *Component Styling & Spatial Math*: Single-row three-zone header (`Logo` — `5 single-line nav links` — `Enquire`), zero static pill badges on metadata, and measured gradient scrims over the background video ensuring $\ge 4.5:1$ text contrast across every frame.

- **Interactive Feedback & Motion**:
  - Masked slide-up headline entry (`cubic-bezier(0.22, 1, 0.36, 1)`), subtle looping scroll-arrow motion, scroll-linked word opacity progression in the Manifesto, and spring-gliding highlight bar inside the floating section navigator.
  - Respects `prefers-reduced-motion` and retains full `.motion-print-safe` compatibility for PDF dossier exports.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Overlap-Free Floating Bottom-Left Navigator Clearance**
  - *Chosen Approach*: Keep the floating bottom-left navigator fixed at `bottom-8 left-6` on desktop (`xl` and above), and add responsive left-gutter clearance (`xl:pl-44 2xl:pl-10`) to the Hero content container while keeping the Hero `min-h-screen` (no rigid `max-h` clipping) with generous bottom padding.
  - *Why*: At `1280px–1535px` laptop widths (`xl`), a centered `1400px` container touches the left viewport edge, which previously caused the floating navigator to sit directly over `"Property, considered."`. Giving the Hero container left-side clearance at `xl`—and releasing it at `2xl` (`>= 1536px`) where outer gutters naturally exist—keeps the floating navigator visible across all desktop sizes with zero text overlap.
  - *Alternatives Considered*: Hiding the navigator below `1680px` would make it invisible on common `1440px` laptops; locking it into a permanent 220px left rail altered the full-bleed visual balance you preferred to revert.

- **Decision 2: Unclipped Full-Viewport Hero Framing**
  - *Chosen Approach*: Use `min-h-screen` (without a rigid `h-screen` / `max-h` clamp) with `pt-[72px]` and `pb-12 sm:pb-16`, keeping the full-bleed looping `<video>` pinned with `absolute inset-0 object-cover`.
  - *Why*: Guarantees the bottom-left headline, supporting line, and action buttons always have clean breathing room even on shorter laptop viewports while preserving the full-bleed cinematic impact.

---

## 4. Technical Architecture & Data Strategy

- **Architecture & Component Diagram**:

```
┌──────────────────────────────────────────────────────────────────────┐
│                        Application Shell                             │
│  ┌──────────────────────────┐    ┌────────────────────────────────┐  │
│  │ Three-Zone Top Header    │    │ Reading Progress Hairline      │  │
│  │ (Logo | 5 Links | CTA)   │    │ + Staggered Pixel Page Shutter │  │
│  └──────────────────────────┘    └────────────────────────────────┘  │
└────────────────────────────────┬─────────────────────────────────────┘
                                 │
                                 ▼
┌──────────────────────────────────────────────────────────────────────┐
│                         Homepage Experience                          │
│                                                                      │
│  ┌───────────────────────┐   ┌────────────────────────────────────┐  │
│  │ Floating Bottom-Left  │   │ 1. Full-Bleed Dark Video Hero      │  │
│  │ Section Navigator     │   │    • Existing looping swirl video  │  │
│  │ (IntersectionObserver │   │    • Top-right contrast statement  │  │
│  │  + Dark/Light Auto    │   │    • Bottom-left headline & CTAs   │  │
│  │  Contrast Inversion)  │   │    • xl left-gutter clearance      │  │
│  └───────────┬───────────┘   └─────────────────┬──────────────────┘  │
│              │ smooth scroll                   │                     │
│              ▼                                 ▼                     │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ 2. Light Gallery Manifesto (#section-statement, #F6F6F5)       │  │
│  │    • Scroll-driven word-by-word opacity illumination           │  │
│  │    • Discipline markers: Residential / Commercial / etc.       │  │
│  └─────────────────────────────────┬──────────────────────────────┘  │
│                                    ▼                                 │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ 3–10. Existing Sections (Unchanged)                            │  │
│  │    Convergence Splines → Wireframe Divisions → Pixel Wipe →    │  │
│  │    Hover-Preview Index → Founder → Pricing → Charter →         │  │
│  │    Wider Group & Platform → Closing Horizon-Arc CTA            │  │
│  └────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────┘
```

- **Data Model & State**:
  - Uses the existing static asset registry for the uploaded looping hero background video (`heroVideo`) and brand logo (`brandLogo`) with zero new assets or API calls.
  - Preserves existing interactive state across the Founder portrait uploader, Wider Group `+ Add Venture` form, Enquiry drawer, Property detail calculator modal, Phase 3 Client Portal preview, and PDF export modal.

- **Interactive Component & State Mapping**:
  - **Floating Section Navigator**: Subscribes an `IntersectionObserver` to the 8 homepage section anchors (`section-overview`, `section-statement`, `section-philosophy`, `section-divisions`, `section-opportunities`, `section-founder`, `section-pricing`, `section-contact`), updating `activeId` and inverting text/highlight contrast automatically based on each section's `dark` flag.
  - **Hero Action Controls**: `"See Our Pricing"` navigates to the Residential pricing page; `"Our Commitment"` navigates to the Charter page; `"Scroll to Explore"` smooth-scrolls to `#section-statement`.
  - **Hero Video Playback**: Programmatic muted autoplay hook ensures immediate looping playback across desktop, mobile, and embedded iframe previews.
