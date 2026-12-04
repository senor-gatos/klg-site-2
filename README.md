# The Katz Law Group: website

SvelteKit 2 + Svelte 5 (TypeScript), prerendered to static HTML. English at `/`, Hebrew at `/he/`.

Start every work session by reading [PLAN.md](PLAN.md). Its **Decisions log** overrides the rest of the plan. Copy from the old site lives in [content-inventory.md](content-inventory.md). The old code is at git tag `legacy-site`.

## Commands

```bash
npm install
npm run dev       # local dev server
npm run check     # type check
npm run build     # static site in ./build (fails on any broken internal link)
npm run preview   # serve the build
```

Node 22.12+ is required. 22.17+ is recommended: the Svelte CLI warns below it, and SvelteKit 3 needs it.

## Where things live

| Path | What |
| --- | --- |
| `src/app.css` | Design tokens (colors, fonts, spacing) and base styles. Logical CSS properties only, so RTL works |
| `messages/en.json`, `messages/he.json` | UI strings (Paraglide). Use them in components as `m.key()` |
| `src/lib/i18n.ts` | `pathFor(path, locale)`: the link to the same page in another language |
| `project.inlang/settings.json` | Locale list. Spanish is parked; add `"es"` here and `messages/es.json` to enable it |
| `src/hooks.server.ts` | Sets `<html lang dir>` per locale |
| `src/hooks.ts` | Maps `/he/...` URLs onto the same routes |
