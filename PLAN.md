# Immigration Firm Website Redesign Plan

Dec 4, 2026 · @Senor G

## Decisions log

These override anything below that disagrees with them. Add to this list as decisions are made.

| Date | Decision |
| --- | --- |
| 2026-12-04 | **Practice-area emphasis is A/B.** Build two homepage variants and let the firm choose: **A, business-led** (startups, E-2, L-1, O-1, H-1B, PERM/EB green cards, mergers-and-acquisitions relocations), which matches the old site and Ira's background, and **B, broad/family-led**, the list in "Page structure" below. The order is driven by config, so the same components serve both. The firm previews both at `/preview/a` and `/preview/b`. |
| 2026-12-04 | **Experience numbers come from the bios:** Zila Katz has 25+ years practicing law, the last 20+ devoted to immigration. The old site's "2,000 approvals" stays out until the firm confirms it. |
| 2026-12-04 | **Compliance wording.** Drop "specialize / specialist / expert / special expertise", "high success rate", "incredible track record" and similar claims. Say what the firm does and for how long instead. The firm is in NY, so NY Rules of Professional Conduct 7.1 and 7.4 apply (Zila: NY; Ira: CT and Israel). |
| 2026-12-04 | **Phone stays (212) 537-6714 for now**, to be revisited. |
| 2026-12-04 | **Spanish is parked.** Launch in English and Hebrew. Keep the i18n setup able to add `es` later without restructuring. |
| 2026-12-04 | **Upgrade in place, no `/legacy` folder.** The old site is preserved at git tag `legacy-site`, and its copy lives in `content-inventory.md`. |
| 2026-12-04 | **Drop Tailwind and Flowbite.** Use design tokens plus scoped CSS with logical properties (the plan already marks Tailwind optional, and logical properties make RTL simpler). |
| 2026-12-04 | **SvelteKit 2, not 3.** Kit 3 was released but needs Node 22.17+ (the dev machine has 22.13). The plan specifies Kit 2. Revisit after launch. Stack: Kit 2.70, Svelte 5, Vite 8, TypeScript 6, Paraglide 3 (URL strategy), mdsvex, enhanced-img, adapter-static. |
| 2026-12-04 | **Fonts and accent:** Source Serif 4 (headings) + Inter (body); Frank Ruhl Libre + Heebo for Hebrew. ~~Deep green~~ **Accent is the brand navy from the KLG logo, `#202046`** (changed in phase 3 so the site matches the logo), with gold `#9A7440` for proof numbers. All are tokens in `src/app.css`. |
| 2026-12-04 | **Logo in the header and footer** is a mark-only version of the existing logo (`klg-mark.svg`, the slogan script removed because it is illegible at small sizes) next to the firm name set in Source Serif. The original files are untouched. A logo refresh is still the firm's call. |
| 2026-12-04 | **Placeholders never ship.** Any number or fact in `src/lib/site.ts` with `confirmed: false` shows with a dashed outline in `npm run dev` and is left out of production builds. |
| 2026-12-04 | **Phones get a fixed bottom bar** with Call and Book a consultation (below 640px), to satisfy "one clear action, visible on every screen". |
| 2026-12-04 | **Hero copy:** say "New York–based"; **don't mention the two-attorney size in the hero**; **don't say "families"** (it implies a family-immigration practice). Current hero: "Over 20 years guiding individuals and companies through U.S. immigration." The same wording applies to the footer tagline and the meta description. This overrides the hero example text and the "make the small size a selling point" goal below, for the hero. Note: the old site did list family-based immigration as a service, so the firm should say whether variant B (broad) still includes it. |
| 2026-12-04 | **Three brand options for the firm to choose from**, switchable on review builds: **Classic navy** (current circle logo, serif), **KLG lime, light** and **KLG lime, bold** (the newer KLG badge logo: black, lime `#9AC90B`, grey; Saira headings; squarer corners; "bold" gives the hero a black background). Styles are in `src/themes.css`; the default is `defaultTheme` in `src/lib/themes.ts`. Reviewers use the "Design options" button, or a link like `/?theme=lime-dark`. The button only appears in `npm run dev` and `npm run build:review`, never in `npm run build`. Once the firm picks one, set the default and delete the others. |
| 2026-12-04 | **Serif headings in every brand option.** The firm liked the Classic navy headline font, so Source Serif 4 (Frank Ruhl Libre in Hebrew) is used for headings and the firm name in all three options; the lime options change colors, logo and corners only. |
| 2026-12-04 | **The A/B practice-area choice is a switch in the review panel**, not separate `/preview/a` and `/preview/b` routes. The panel's "Homepage practice areas" setting reorders the homepage cards; production shows only `defaultVariant` from `src/lib/variants.ts`. Each card's position per variant is the `order` field in its `content/*/practice-areas/*.md` file. |
| 2026-12-04 | **Copy lives in `/content`** (Markdown with frontmatter for practice areas, attorneys and posts; JSON for testimonials), read through `src/lib/content.ts`. Posts with `status: "draft"` and testimonials with `confirmed: false` appear only in review builds. mdsvex 1.x is configured as a Vite plugin in `vite.config.ts`. |
| 2026-12-04 | **Phase 5 pages:** About, Contact, Startups, Privacy and Disclaimer read their copy from `content/{en,he}/pages/*.md`; every practice area now has a full guide. Notes for the firm ("For review" boxes) appear only in review builds. Privacy and Disclaimer are drafts that the attorneys must approve. Old-URL redirects (`/e2`, `/l1`, `/zila`, `/ira`, `/immigration`) are set at the host at launch (see `content-inventory.md`). |
| 2026-12-04 | **Temporary page for the live domain:** `placeholder/index.html` is a single self-contained file (logo inlined, no external requests) to upload while the new site is finished. |
| 2026-12-04 | **Hosting is Netlify; form email goes through Resend.** `adapter-netlify`: every page is still prerendered, and only `POST /api/consultation` runs as a function. Form fields: name, email, phone, preferred language, case type (optional), message. Spam defence: Cloudflare Turnstile (required in production), a hidden honeypot field, a minimum fill time, and a per-visitor limit of 5 messages an hour (kept in function memory, so best-effort). Nothing is stored. Netlify deploy previews and branch deploys use `build:review`; old-site redirects live in `netlify.toml`. |
| 2026-12-04 | **Production bundles carry no review-only content.** A Vite plugin replaces draft posts with empty stubs and drops unconfirmed testimonials in `npm run build`, so they aren't even in the JavaScript. |
| 2026-12-04 | **Main button says "Contact us" (Hebrew: "צרו קשר")**, not "Book a consultation", everywhere on the site. The consultation itself is still described on the Contact page. |
| 2026-12-04 | **Main nav has no Contact link;** the "Contact us" button next to it goes to /contact. |
| 2026-12-04 | **Phase 6 SEO and analytics.** One `<Seo>` component per page (canonical, absolute hreflang, Open Graph, noindex), structured data from `src/lib/seo.ts` (LegalService, Person, Service, Article; confirmed facts only), generated `sitemap.xml` and `robots.txt`. Review builds are noindex and block all crawlers. Live address `https://thekatzlawgroup.com` (no www; change with `PUBLIC_SITE_URL`). Plausible loads only in production when `PUBLIC_PLAUSIBLE_DOMAIN` is set; custom events: Contact form sent, Call click, Email click, Contact us click (language only, no personal details). The form posts to an API endpoint, not a form action, because every page is prerendered. |
| 2026-12-04 | **Dark mode is parked** until the firm picks a design option. Plan and estimate are under "Later (parked)". |

## Goals

Rebuild the firm's site in Svelte so a two-lawyer firm reads as a seasoned practice with 20+ years of immigration work, and turns anxious visitors into booked consultations.

- **Lead with experience, not headcount.** Years practicing, cases handled, and languages spoken appear in the first screen.
- **Make the small size a selling point.** Message: every client works directly with an experienced attorney.
- **Calm and trustworthy.** A clean, airy look in the style of Elyon Legal, written so non-lawyers and non-native English speakers can follow it.
- **One clear action.** "Book a consultation" is visible on every screen and works well on a phone.
- **Keep what works.** Reuse the existing Svelte project and the parts of its content that still hold up.

* **Serve Israeli tech founders.** A full Hebrew version and a dedicated page for Israeli startups and companies bringing founders and teams to the U.S.

Success = more consultation requests per month than the old site, a mobile PageSpeed score of 90+, and a site the lawyers are proud to send people to.

## Design direction

Take the feel of Elyon Legal's lower sections ([elyon.legal](https://www.elyon.legal/)): mostly white, one green accent, modern family photography, generous spacing. Replace its side-by-side photo hero with a full-width, text-led hero built around the firm's experience.

**Reference for Claude Code:** take full-page screenshots of the Elyon sections you like and save them in the repo as `design-refs/elyon-*.png`. Claude Code can see images, and a screenshot carries the spacing and proportions better than any description. Use them for layout and feel only. Write your own copy and use your own photos.

### New hero (replaces the side-photo layout)

**Recommended: a full-width, text-led hero.**

- A large serif headline centered or left-aligned across the full width, e.g. "Over 20 years guiding families and businesses through U.S. immigration."
- One supporting line: "Two attorneys, decades of experience, and every case handled personally."
- Primary button **Book a consultation**, and a secondary text link **Call (xxx) xxx-xxxx**.
- A **proof strip** of 3 or 4 numbers along the bottom edge of the hero: years practicing · cases handled · countries clients came from · languages spoken.
- Background: a soft off-white or a very light tint of the accent color, optionally with a faint texture or a muted wide photo (a city skyline, or hands on documents) under a light overlay. No person cut out at the side.
- The attorney portraits move to their own section directly below the hero. They get more space there, and the hero stays clean.

**Alternative if the firm wants a photo up top:** a full-bleed wide photo with a dark gradient and the same text over it. Choose it only if they have a strong professional photo of the two lawyers together.

### Visual system

| Element | Direction |
| --- | --- |
| Palette | White and warm off-white (#FAF9F6) backgrounds, deep ink text (#1C2430), one accent (a deep green like Elyon, or navy), and a sparing gold or sand tone for the proof numbers |
| Type | Serif for headings (Fraunces, Source Serif 4, or Libre Caslon) to signal authority; clean sans for body text (Inter or Source Sans 3). Hebrew pages use Frank Ruhl Libre (serif) and Heebo or Assistant (sans), since the Latin fonts have no Hebrew letters. Body text is at 17–18 px |
| Spacing | Generous: 96–128 px between sections on desktop, max content width about 1200 px |
| Photography | Real photos of the lawyers and office. Stock only for neutral scenes (families, documents, the city), never posed "lawyer handshake" shots |
| Icons | One thin-line icon set (Lucide or Phosphor) for practice areas |
| Motion | Subtle fade-and-rise on scroll and a count-up on the proof numbers; respect reduced-motion settings |
| Tone | Calm, plain-spoken, reassuring. Short sentences that a non-native English reader can follow |

## Page structure

The homepage has ten sections, top to bottom. Its order puts experience first, the people second, and the booking action at every turn.

### Homepage

1. **Header**: logo, nav (Services, About, Resources, Contact), a language switch (English / Español / עברית), the phone number, and a **Book a consultation** button. It stays fixed at the top on scroll and collapses to a menu on mobile.
2. **Hero**: the text-led hero with the proof strip (see Design direction).
3. **Meet your attorneys**: two large portraits side by side, each with name, years practicing, bar admissions, languages, and a one-line personal note. A link to each full bio.
4. **Practice areas**: a grid of 6 to 8 cards in the Elyon style (icon, title, two lines, "Learn more"). Likely set: family-based visas, marriage green cards, naturalization, employment visas, DACA and TPS, removal defense, asylum, waivers, plus a highlighted card "For startups and companies" that links to /startups.
5. **Why a two-attorney firm**: three columns. You work with a lawyer, not a call center · 20+ years of filings and outcomes · clear, flat-fee pricing (if true).
6. **How it works**: a 3 or 4 step strip. Book a consultation → review your case → we prepare and file → we stay with you to the decision.
7. **Client stories**: 3 testimonials in cards with first name and case type, plus the Google rating, with the disclaimer your state requires.
8. **Immigration updates**: the latest 3 posts on policy changes. This shows the firm is current.
9. **Closing call to action**: an accent-colored band with "Talk to an experienced immigration attorney", the button, and the phone number.
10. **Footer**: address, hours, map link, phone, email, languages, AILA and bar memberships, the attorney-advertising disclaimer, and a privacy link.

### Other pages

| Page | What it holds |
| --- | --- |
| /services/\[slug\] | One page per practice area: who it's for, eligibility in plain words, process and timeline, documents to gather, FAQs, call to action |
| /about | Firm story with founding year, both attorney bios, values, memberships, a photo of the office |
| /attorneys/\[name\] | Full bio, education, admissions, languages, publications or talks |
| /resources | Blog of immigration updates and guides, filterable by topic |
| /contact | Consultation form, phone, office address with map, hours, what to bring |
| /es/... | The same pages in Spanish. /he/... holds the same pages in Hebrew, laid out right to left |
| /privacy, /disclaimer | Required legal pages |

### New page: /startups (and /he/startups)

This page is for Israeli founders and tech companies sending people to the U.S. It should feel closer to a B2B tech site than a consumer law page: concise, specific, and fast to book.

- **Visa routes to cover** (confirm the list with the attorneys): E-2 treaty investor and E-1 treaty trader, both available to Israeli nationals since May 1, 2019 ([source](https://natlawreview.com/node/110426/printable/pdf)); L-1 for transferring team members from the Israeli company; O-1 for founders with standout achievements; H-1B; and green card routes such as EB-1 and EB-2 NIW.
- **"Which visa fits?" guide**: a short decision table by situation (opening a U.S. office, relocating the founder, hiring for the U.S. team).
- **Proof**: Israeli companies served (logos only with written permission), founder testimonials, and the number of business cases handled.
- **Booking across time zones**: show availability in Israel time as well as U.S. time, and offer video calls.
- **For HR and investors**: a short section for companies managing several employees' visas at once.

## Content

Claude Code first inventories the old Svelte site's text into one content file, then you mark what to keep. Every gap goes on the list below for the firm.

### From the old Svelte site

- **Likely keep:** practice area descriptions, attorney bios, contact details, office hours, and any testimonials the firm has permission to use.
- **Likely rewrite:** the homepage headline and intro, and anything vague ("we fight for you") or out of date on policy.
- **Likely drop:** stock-photo captions, outdated news posts, and broken links.

### To gather from the firm

- [ ] Founding year, and each attorney's year of bar admission
- [ ] Approximate number of cases handled, and the countries clients came from
- [ ] Languages spoken by the attorneys and staff, and who will review the Hebrew and Spanish copy
- [ ] Final list of practice areas, in priority order
- [ ] Pricing approach (flat fee, consultation fee) and whether to publish it
- [ ] 3 to 6 client testimonials with written permission, plus the Google Business profile link
- [ ] Memberships, awards, and press mentions (AILA, state bar sections, local media)
- [ ] A professional photo shoot: individual portraits, the two together, and the office
- [ ] Logo files, or agreement to refresh the logo
- [ ] The state(s) where the lawyers are licensed, to apply that state's advertising rules
- [ ] How consultations are booked today (phone, Calendly, Clio, etc.)

### Writing rules

- Plain English at roughly an 8th-grade reading level. Short sentences, no legal jargon without a definition.
- Name the experience in specifics ("since 2004", "over 3,000 cases"), never empty adjectives.
- Each practice page answers: Is this for me? What happens? How long? What do I need? What does it cost?
- Spanish and Hebrew pages are translated by fluent people, not machine translation alone. On Hebrew startup pages, keep the English tech terms Israeli founders already use (seed round, SaaS, U.S. entity).

## Technical plan

Stay in Svelte but move to current SvelteKit with Svelte 5. An old project is probably on Svelte 3 or Sapper, and starting clean while copying content across is faster than upgrading in place.

| Area | Choice | Notes |
| --- | --- | --- |
| Framework | SvelteKit 2 + Svelte 5 (runes), TypeScript | New project via `npx sv create`; old repo kept in `/legacy` for reference until launch |
| Rendering | Prerendered static pages | Fast, cheap, secure; only the contact form needs a server endpoint |
| Styling | Design tokens as CSS custom properties in `app.css` + scoped component styles (Tailwind optional) | Colors, fonts, spacing, and radius defined once |
| Content | Markdown files with mdsvex for practice areas, bios, and posts; a `content/` folder per language | The firm, or you, can edit text without touching components |
| Languages | Paraglide JS for UI strings in English, Spanish, and Hebrew, `/es/` routes, `hreflang` tags | Language switch keeps the user on the same page |
| Forms | SvelteKit form action → email via Resend or Postmark; Cloudflare Turnstile for spam | Or embed the firm's existing booking tool (Calendly, Clio Grow) |
| Images | `@sveltejs/enhanced-img` for responsive AVIF/WebP | Portraits and hero images sized per screen |
| SEO | Per-page title and description, JSON-LD `LegalService` + `Attorney` schema, sitemap.xml, robots.txt | Local SEO: name, address and phone identical everywhere |
| Accessibility | WCAG 2.2 AA: contrast, focus states, keyboard nav, alt text, `prefers-reduced-motion` | Run axe or Lighthouse on every page |
| Analytics | Plausible or Fathom (no cookie banner needed) | Track consultation clicks and form submits |
| Hosting | Vercel, Netlify, or Cloudflare Pages with the matching adapter | Preview deploy per branch to show the firm |

### Hebrew and right-to-left layout

Plan for Hebrew from the first line of CSS. Retrofitting right-to-left support later is the main way this kind of build goes wrong.

- Set `lang="he"` and `dir="rtl"` on `<html>` for Hebrew routes (in `hooks.server.ts` with `transformPageChunk`).
- Use CSS logical properties everywhere (`margin-inline-start`, `padding-inline-end`, `text-align: start`, `inset-inline-start`) instead of left and right, so one stylesheet works in both directions.
- Mirror directional icons (arrows, chevrons, the "how it works" flow) in right-to-left; never mirror logos, photos, or numbers.
- Wrap phone numbers, emails, visa codes (E-2, O-1) and English terms inside Hebrew text in `<bdi>` or `dir="ltr"` so they don't scramble.
- Load Hebrew fonts only on Hebrew pages to keep the other pages fast.
- In forms, text fields follow the page direction; email and phone fields stay left to right.
- Have a Hebrew speaker test every page on a phone before launch.

### Components to build

`Header`, `LanguageSwitch`, `Hero`, `ProofStrip`, `AttorneyCard`, `PracticeAreaCard`, `ValueColumns`, `ProcessSteps`, `TestimonialCard`, `PostCard`, `CtaBand`, `Footer`, `ConsultationForm`, `Seo`.

### Privacy on the form

Ask only for name, contact, preferred language, and case type. Add a line telling people not to send sensitive immigration details through the form. Don't store submissions in a database, just send them by email.

## Build phases

Run these seven phases in order, one Claude Code session each, and review the preview between them. Before phase 1, export this doc as Markdown and save it in the repo as `PLAN.md`. Add the Elyon screenshots to `design-refs/`.

1. **Audit the old site.** Prompt: "Read PLAN.md. Then review the existing Svelte project in this repo: which Svelte version, routes, components, and all page text. Write `content-inventory.md` listing every piece of copy by page, and mark each keep, rewrite, or drop using the Content section of the plan. Don't change any code yet."
2. **Set up the new project.** Prompt: "Move the old project into `/legacy`. Create a new SvelteKit 2 + Svelte 5 TypeScript project at the root per the Technical plan in PLAN.md. Add the static adapter, mdsvex, Paraglide with EN, ES, and HE, with right-to-left support set up per the Hebrew section of PLAN.md, and enhanced-img. Put design tokens from the Visual system table in `src/app.css`. Commit."
3. **Build the layout and hero.** Prompt: "Build Header, LanguageSwitch, Footer, Hero, and ProofStrip per PLAN.md. The hero is full-width and text-led, with no side photo. Use placeholder numbers I can edit in one config file. Make it responsive at 375, 768, and 1280 px."
4. **Build the lower homepage sections.** Prompt: "Build homepage sections 3 to 9 from PLAN.md. Match the spacing, card style, and feel of the screenshots in `design-refs/`, but don't copy their text or images. Pull text from content files, not hard-coded strings."
5. **Build the inner pages.** Prompt: "Create the routes in the Other pages table. Practice area and attorney pages come from Markdown in `content/en` and `content/es`. Add content/he for Hebrew the same way, and build /startups in all three languages. Migrate the copy marked keep in `content-inventory.md`."
6. **Add the form, SEO, and analytics.** Prompt: "Add ConsultationForm with a SvelteKit form action, Turnstile, and email sending through an env-configured provider. Add the Seo component, JSON-LD, sitemap, robots.txt, hreflang, and Plausible. Follow the privacy rules in PLAN.md."
7. **Polish and check.** Prompt: "Run Lighthouse and axe on every page and fix issues until mobile performance and accessibility are 90+. Add reduced-motion support. Check every Hebrew page at 375 and 1280 px for right-to-left layout bugs. Check every link. List anything that still needs real content from the firm."

Tip: start each session with "Read PLAN.md first." That way Claude Code always works from the same brief.

## Later (parked)

### Dark mode

Do this only after the firm picks a design option, so there is one dark palette to design instead of three.

- **Approach:** follow the visitor's device setting (`prefers-color-scheme: dark`) with no toggle. Most law-firm sites don't have one, so this is polish, not an expectation. A manual toggle adds about an hour: it needs a small inline script in `app.html` that sets the theme before first paint, so pages don't flash white.
- **Already in place:** colors are role tokens in `src/app.css` (the themes in `src/themes.css` override the same tokens), so dark mode is one more override block. A white logo exists (`src/lib/images/logo-white.svg`).
- **Work to do:**
  - Move the roughly 30 hard-coded colors in components into tokens. Most are in ConsultationForm (borders, error red, input backgrounds), the translucent Header and MobileActionBar backgrounds, and card shadows (which need a different treatment on dark).
  - Pick the dark values: warm charcoal for the off-white sections, a lighter tint of the heading color, and readable shades for the gold proof numbers and the error red.
  - Switch to the white logo in dark mode. Set the Turnstile widget's `theme` option to `auto`.
  - Check contrast on every page in EN and HE.
- **Estimate:** about half a day, including the contrast pass.

## Compliance and launch checklist

Have the attorneys approve all copy against their state bar's advertising rules before launch. They are responsible for the site's claims, and rules vary by state.

### Compliance

- [ ] Avoid "expert" and "specialist" unless the state allows it and the attorney is certified
- [ ] Disclaimer near testimonials and case results: past results don't guarantee future outcomes
- [ ] Footer: "Attorney Advertising" where required, plus "This site is not legal advice and doesn't create an attorney-client relationship"
- [ ] Statistics on the site (cases handled, years) are accurate and can be backed up
- [ ] Client permission on file for every testimonial and photo
- [ ] Privacy policy covers the form, analytics, and email handling

### Launch

- [ ] Firm reviews the preview site in English, Spanish, and Hebrew
- [ ] Contact form tested end to end on phone and desktop
- [ ] Redirects from old URLs to new ones, so search rankings carry over
- [ ] Google Business profile, Google Search Console, and Bing Webmaster set up with the new sitemap
- [ ] Name, address and phone match across the site, Google, Avvo, and AILA directory listings
- [ ] Lighthouse 90+ on mobile, axe shows no serious issues
- [ ] DNS switched, HTTPS confirmed, old host kept for one week as a fallback
