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

## Deploying (Netlify)

`netlify.toml` holds the build settings and the old-site redirects. Production runs `npm run build`; deploy previews and branch deploys run `npm run build:review`.

The consultation form needs these environment variables (see `.env.example`):

| Variable | What |
| --- | --- |
| `RESEND_API_KEY` | Resend API key. Verify `thekatzlawgroup.com` in Resend first (it gives you DNS records to add) |
| `CONTACT_FROM_EMAIL` | Sender on the verified domain, e.g. `The Katz Law Group website <website@thekatzlawgroup.com>` |
| `CONTACT_TO_EMAIL` | Where requests go (default `info@thekatzlawgroup.com`) |
| `PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (public; needed at build time) |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key |

Optional, for search and analytics:

| Variable | What |
| --- | --- |
| `PUBLIC_SITE_URL` | The live address, used in canonical links, the sitemap and share previews. Default `https://thekatzlawgroup.com`; set it if the site lives at `www.` instead |
| `PUBLIC_PLAUSIBLE_DOMAIN` | Turns on Plausible Analytics in production (e.g. `thekatzlawgroup.com`, as registered in Plausible). Never loads in review builds. In Plausible, add the custom-event goals `Contact form sent`, `Call click`, `Email click` and `Contact us click` |

Without the form variables, review and dev builds still work: Turnstile uses Cloudflare's test keys and the email is printed to the dev server's console instead of sent. A production build without them shows the form but answers "please call or email us".

### Placeholder, then launch

Until launch, Netlify's production branch is `placeholder`: a branch with no shared history that holds only `placeholder/index.html` (as `index.html`) and its own `netlify.toml` (no build; every other path redirects to `/`). If you edit `placeholder/index.html` here, copy it onto that branch too.

To launch the new site:

1. Merge `redesign` into `main`.
2. In Netlify, add the environment variables above to the production context.
3. Site configuration > Build & deploy > Branches: set the production branch to `main`, then trigger a deploy.

To roll back, open Deploys in Netlify and publish the last placeholder deploy.

## Where things live

| Path | What |
| --- | --- |
| `src/app.css` | Design tokens by role (heading, button, footer...) and base styles. Logical CSS properties only, so RTL works |
| `src/themes.css`, `src/lib/themes.ts` | Brand options (classic navy, KLG lime light/bold) and which one is the default |
| `src/lib/site.ts` | Firm facts and proof numbers; `confirmed: false` placeholders never ship |
| `content/{en,he}/` | Editable copy: `practice-areas/*.md` (card text, icon, homepage `order` per variant, full guide below the frontmatter), `attorneys/*.md`, `posts/*.md` (`status: "draft"` never ships), `pages/*.md` (About, Contact, Startups, legal), `testimonials.json` (`confirmed: false` never ships) |
| `placeholder/index.html` | Single-file "new website on the way" page for the live domain until launch |
| `src/lib/components/Seo.svelte`, `src/lib/seo.ts` | Per-page title, description, canonical, hreflang, share-preview tags and structured data (JSON-LD). Every page renders one `<Seo>` |
| `src/routes/sitemap.xml/`, `src/routes/robots.txt/` | Generated at build time. Review builds block all crawlers and mark every page noindex |
| `src/lib/analytics.ts` | Plausible custom events (contact clicks, form sent); no personal details |
| `static/og-image.png`, `scripts/og-image.mjs` | Link-preview image; regenerate with `npm run og-image` after a brand change |
| `src/lib/consultation.ts`, `src/routes/api/consultation/`, `src/lib/server/` | Consultation form: shared validation, the endpoint, rate limit, Turnstile check and email sending |
| `src/lib/content.ts` | Reads `/content`; components never hard-code copy |
| `src/lib/variants.ts` | Homepage practice-area variants A/B and which one is the default |
| `messages/en.json`, `messages/he.json` | UI strings (Paraglide). Use them in components as `m.key()` |
| `src/lib/i18n.ts` | `pathFor(path, locale)`: the link to the same page in another language |
| `project.inlang/settings.json` | Locale list. Spanish is parked; add `"es"` here and `messages/es.json` to enable it |
| `src/hooks.server.ts` | Sets `<html lang dir>` per locale |
| `src/hooks.ts` | Maps `/he/...` URLs onto the same routes |
