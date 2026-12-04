# Design references: Elyon Legal

Captured 2026-12-04 from https://www.elyon.legal/ at 1440 px (desktop) and 390 px (mobile). Use these for **layout, spacing and feel only**. Don't copy their text, photos or logo (PLAN.md, Design direction).

The PNGs are git-ignored because they contain another firm's photos and branding. Re-create them with the script described at the bottom.

| File | Section | Use for our homepage |
| --- | --- | --- |
| `elyon-01-header-hero.png` | Header + side-photo hero | **Header only.** The plan replaces this hero with a full-width, text-led one |
| `elyon-02-impact-stats.png` | "Our impact" stat band | **Proof strip** (section 2) and the feel of the experience numbers |
| `elyon-03-services-cards.png` | "What we do" card carousel | **Practice areas** grid (section 4). We use a grid, not a carousel |
| `elyon-04-team-band.png` | "The people behind the firm" | **Meet your attorneys** (section 3), adapted to two portraits |
| `elyon-05-reviews.png` | Reviews + Google rating | **Client stories** (section 7) |
| `elyon-06-blog.png` | "Legal insights" post cards | **Immigration updates** (section 8) |
| `elyon-07-closing-cta.png` | Photo with a "Take the first step" card | **Closing CTA** (section 9). The plan calls for an accent band; this is the photo alternative |
| `elyon-08-footer.png` | Dark rounded footer | **Footer** (section 10) |
| `elyon-full-desktop.png`, `elyon-full-mobile.png` | Whole page | Overall rhythm; mobile stacking |

## Measured values (computed styles)

| Thing | Elyon | Our token now (`src/app.css`) |
| --- | --- | --- |
| Body | DM Sans 17px / 1.6, `#4C4C4C` | Inter 18px / 1.6, `--color-ink #1C2430` |
| Headings | Playfair, weight 400, `#1E3533` (dark green-teal); h1 55px, h2 48px, card title 24px | Source Serif 4, weight 500; `--text-display` up to 72px |
| Accent (buttons, footer) | `#1E3533` | `--color-accent #1F4D3A` |
| Warm accent (stats, hero sub-line) | `#BD6909` (burnt orange) | `--color-gold #A8854F` |
| Page background | off-white, about `#FAF8F5` | `--color-bg-warm #FAF9F6` |
| Tinted section bands | `#F4F0E9` (stats), `#ECE5D6` (team) | not yet; add in phase 3/4 |
| Primary button | Pill (radius 50px), 56px tall, padding 16×28, 16px/500, white on accent | `--radius-sm 6px`. **Switch to pill buttons** in phase 3 |
| Secondary button | Pill, 1px outline `#4C4C4C`, transparent | |
| Cards | White, radius 24px, 1px `#EAEAEA` border, shadow `0 4px 20px rgb(0 0 0 / .03)`, padding 16px, image radius about 16px | `--radius-lg 20px`, `--shadow-card` |
| Section bands | Rounded panels inset 24px from the viewport edge: radius 24px (stats) and 44px (team, CTA); padding 100×64 / 64 | |
| Footer | Dark accent panel, radius 32px top, padding 60×20 | |
| Eyebrow labels | Small caps-spaced label above each h2 ("OUR IMPACT", "SERVICES") | |

**What gives it the feel:** warm off-white instead of pure white; rounded panels inset from the edge rather than full-bleed bands; a light-weight (400) serif in dark green-teal; one warm accent used only for numbers and a sub-line; pill buttons; lots of air (around 100px of panel padding).

## What not to copy

- "Your case deserves **expert** attention" and "90% **Case Approval Rate**" are exactly the claims our Decisions log rules out (NY 7.1 / 7.4).
- The side-photo hero (the plan replaces it).
- The services carousel: hidden cards and arrow controls are worse on mobile and for accessibility than a plain grid.

## Re-capturing

The screenshots came from a Playwright script driving the locally installed Edge browser: scroll the page to trigger lazy loading, then clip each section by its y-range at 1440 px. Ask Claude Code to "re-capture design-refs from elyon.legal" if the site changes.
