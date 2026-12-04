# The Katz Law Group: website

SvelteKit 2 + Svelte 5 (TypeScript), prerendered to static HTML. English at `/`, Hebrew at `/he/`.

Start every work session by reading [PLAN.md](PLAN.md). Its **Decisions log** overrides the rest of the plan. Copy from the old site lives in [content-inventory.md](content-inventory.md). The old code is at git tag `legacy-site`.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run check     # type check
npm run build     # production static site in ./build (fails on any broken internal link)
npm run build:review  # same, plus the Design options panel and outlined placeholders, for preview deploys
npm run preview   # serve the build
```

Node 22.12+ is required. 22.17+ is recommended: the Svelte CLI warns below it, and SvelteKit 3 needs it.

## Where things live

| Path | What |
| --- | --- |
| `src/app.css` | Design tokens by role (heading, button, footer...) and base styles. Logical CSS properties only, so RTL works |
| `src/themes.css`, `src/lib/themes.ts` | Brand options (classic navy, KLG lime light/bold) and which one is the default |
| `src/lib/site.ts` | Firm facts and proof numbers; `confirmed: false` placeholders never ship |
| `content/{en,he}/` | Editable copy: `practice-areas/*.md` (card text, icon, homepage `order` per variant, full guide below the frontmatter), `attorneys/*.md`, `posts/*.md` (`status: "draft"` never ships), `pages/*.md` (About, Contact, Startups, legal), `testimonials.json` (`confirmed: false` never ships) |
| `placeholder/index.html` | Single-file "new website on the way" page for the live domain until launch |
| `src/lib/content.ts` | Reads `/content`; components never hard-code copy |
| `src/lib/variants.ts` | Homepage practice-area variants A/B and which one is the default |
| `messages/en.json`, `messages/he.json` | UI strings (Paraglide). Use them in components as `m.key()` |
| `src/lib/i18n.ts` | `pathFor(path, locale)`: the link to the same page in another language |
| `project.inlang/settings.json` | Locale list. Spanish is parked; add `"es"` here and `messages/es.json` to enable it |
| `src/hooks.server.ts` | Sets `<html lang dir>` per locale |
| `src/hooks.ts` | Maps `/he/...` URLs onto the same routes |
