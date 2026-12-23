# Deetzo Marketing Website

Marketing website for **Deetzo** — the all-in-one business management platform.

> **Rebrand note:** the product was previously called *useBizflow*. Site copy, links and
> the support address now use Deetzo. The Firebase project ID (`bizflow-9983e`) and the
> hosting site name (`usebizflow-website`) are immutable infrastructure identifiers and
> still carry the old name — see [Outstanding rebrand tasks](#outstanding-rebrand-tasks).

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4**
- **Framer Motion** — scroll-triggered animations
- **Lucide React** — icons
- Static export (`output: "export"`) deployed on **Firebase Hosting**

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, modules showcase, highlights, testimonials, CTA |
| `/features` | Detailed breakdown of all 6 modules (CRM, Inventory, Sales, Purchases, Manufacturing, More) |
| `/pricing` | Basic, Pro and Customize plans with an add-on calculator and FAQ (live, see [Plans and prices](#plans-and-prices)) |
| `/manufacturing-erp` | Manufacturing ERP landing page |
| `/trading-erp` | Trading ERP landing page (shares `src/components/IndustrySections.tsx` with the other two) |
| `/services-erp` | Landing page for service companies |
| `/demo` | Self-guided product tour |
| `/contact` | Contact form + company info |
| `/about` | Company story, timeline, core values |
| `/privacy`, `/terms` | Legal pages |

## Domain Architecture

The website and the production app run on Firebase Hosting in project `deetzo-prod`. The older app
and the `usebizflow.com` redirect are in `bizflow-9983e`, which is still the default in `.firebaserc`.

```
deetzo.com              → Marketing website (this repo)      site: deetzo-website
app.deetzo.com          → Deetzo app, production             site: deetzo-prod
erp.deetzo.com          → Deetzo app, older project          site: bizflow-9983e
usebizflow.com          → 301 to deetzo.com                  site: usebizflow-redirect
*.deetzo.com (email)    → Google Workspace
```

### DNS Records (`deetzo.com`)

| Type | Host | Value | Purpose |
|------|------|-------|---------|
| A | `@` | `199.36.158.100` | Marketing site on Firebase Hosting |
| CNAME | `app` | `deetzo-prod.web.app` | Production app on Firebase Hosting |
| CNAME | `erp` | `bizflow-9983e.web.app` | Older app project |
| MX | `@` | *(Google Workspace)* | Email |
| CNAME | *(Google-issued host)* | *(Google-issued value)* | Google Workspace domain verification |

`usebizflow.com` keeps its A record pointing at Firebase; what changes is which
*site* the domain is attached to (see the redirect section below).

### Firebase Hosting sites

| Site | Serves | Custom domain |
|------|--------|---------------|
| `deetzo-website` (project `deetzo-prod`) | this repo's `out/`, target `website` | `deetzo.com` |
| `deetzo-prod` (project `deetzo-prod`) | the Flutter app, production (other repo) | `app.deetzo.com` |
| `usebizflow-website` (project `bizflow-9983e`) | an older copy of this site, target `website` | — |
| `usebizflow-redirect` (project `bizflow-9983e`) | `redirect/`, target `redirect` | `usebizflow.com` |
| `bizflow-9983e` (project `bizflow-9983e`) | the Flutter app, older project (other repo) | `erp.deetzo.com` |

Project and site IDs cannot be renamed, so some still read
`bizflow`/`usebizflow`. Only the domains they answer on matter.

### Retiring `usebizflow.com`

Firebase Hosting matches redirects on the **path only** — there is no way to
condition on the request host. Since `usebizflow.com` and `deetzo.com` were both
attached to the same site, a catch-all redirect there would have bounced
`deetzo.com` to itself. Hence the separate `usebizflow-redirect` site, whose whole
job is one 301.

### Google Workspace

- **Domain:** `deetzo.com`
- **Support email:** `support@deetzo.com`

## Brand

The site uses the Deetzo app's palette (`lib/core/design/tokens.dart` in the app repo),
so the two look like one product.

| Token | Value | Use |
|-------|-------|-----|
| `--primary` | `#0F2A43` | Navy — buttons, links, icons |
| `--primary-dark` | `#081B2E` | Button hover |
| `--primary-light` | `#1C3B59` | Head of the navy panel's gradient |
| `--accent` | `#14B8A6` | Teal — soft washes and ticks on navy. Too light for text on white |
| `--highlight` | `#9CCBF2` | Sky — a highlighted word and links on the navy panel |
| `--tint` | `#DCE9F6` | Pale sky — body text on navy, icon wells on white |

Defined in `src/app/globals.css`, with `.navy-panel` (the app's sign-in panel,
`#1C3B59` → `#0F2A43` at 135°) for the home hero and the closing bands. The
six-colour module palette (blue / emerald / violet / orange / rose / cyan) is
categorical — it codes which module a card belongs to and is deliberately *not*
tied to the brand colour.

The logo is the app icon, a white "d" on a navy rounded square, followed by
"eetzo" in navy. Its two SVG masters are in `public/`, and the header and footer
use the wordmark as it is:

| File | What it is |
|------|------------|
| `public/deetzo_wordmark_navy.svg` | The logo, for white and light grounds |
| `public/deetzo_mark_white_on_navy.svg` | The "d" tile on its own |

The other logo files are built from them:

```bash
node scripts/build-logos.js
node scripts/generate-og-images.js   # the share images carry the logo too
```

That writes `src/app/icon.svg` (the browser-tab icon), `src/app/favicon.ico`
(16–48 px, for browsers without SVG icons), `src/app/apple-icon.png` (the tile
with square corners; iOS rounds it itself) and `public/logo-light.png` (a PNG of
the wordmark for the structured data in `src/components/JsonLd.tsx`, whose width
and height must match it). Next picks the three `src/app` files up by name.

## Plans and prices

No price is written in this repo. A super admin publishes plans at app.deetzo.com (Super admin →
Plans), and every page that quotes a price reads them from the app's public document in
`deetzo-prod`: on load, on returning to the tab, and once a minute (`src/lib/plans.ts`).

- `npm run build` first saves the current plans to `src/lib/plans-fallback.json`. That copy is what
  search engines and the first paint get, so rebuild and deploy after a price change; visitors see
  the new price without it. If the plans cannot be read, the last saved copy stays.
- Module names and descriptions are this site's copy: `moduleInfo` in `src/lib/pricing.ts`.
- The plan names in the pricing page's title and share image, and in section 4 of the Terms, are fixed
  text; change them by hand if a plan is renamed (`src/app/pricing/layout.tsx`, `src/components/JsonLd.tsx`,
  `src/app/terms/page.tsx`, `scripts/generate-og-images.js`).
- The pricing page's "Customize Deetzo for your business" section is this site's copy too. It takes its
  plan name from the plan sold by quote, and is hidden when there is none.
- `NEXT_PUBLIC_PLANS_URL` points a local run at another document, such as the Firestore emulator,
  and `NEXT_PUBLIC_APP_URL` points its sign-up links at a local app.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

`postbuild` runs `scripts/fix-export-segment-paths.js`, which repairs the
per-segment prefetch filenames in `out/`. Next 16.2.6's exporter builds those
names from a `path.relative()` result but only rewrites forward slashes, so on
**Windows** the `__PAGE__` segment of every route is written to
`out/<route>/__next.<route>/__PAGE__.txt` while the client router requests
`out/<route>/__next.<route>.__PAGE__.txt` — a 404 on every navigation. The
script flattens them back. It is a no-op on macOS/Linux (and therefore in CI),
where the exporter already gets the name right.

## Screenshots & the image pipeline

Raw captures from `scripts/capture-app-screens.js` (3010x1720) live in
`screenshots-src/capture-v3/`, outside `public/`, so they never ship.
`python3 scripts/optimize-assets.py` builds the 1600 px WebP the site
serves, and a 960 px copy for phones, into `public/screenshots/capture-v3/`, and
applies the privacy redactions on the way. Pages reference the `.webp`, never a
`.png`, and spread `screenshotSources()` from `src/lib/screenshots.ts` on the
`<img>` so each device gets the right size.

Because this is a static export, `output: "export"` forces
`images.unoptimized`: **whatever is committed is exactly what ships**. Always
give screenshot `<img>` tags their `width`/`height` so they cannot cause
layout shift.

## Open Graph images

`public/og/*.png` (1200x630) are generated by `node scripts/generate-og-images.js`
from `public/deetzo_wordmark_navy.svg`. Re-run it after changing the logo or a page's
share headline, and commit the output.

## Hosting cache policy

`firebase.json` sets `Cache-Control` by asset class, because only part of the
export is content-hashed:

| Match | Policy | Why |
|-------|--------|-----|
| `/_next/**` | `max-age=31536000, immutable` | Next content-hashes everything here — the URL changes when the bytes do |
| images & fonts | `max-age=86400, stale-while-revalidate=604800` | These come from `public/`, which Next does **not** hash. `immutable` would be wrong — replacing a screenshot at the same path could never be picked up. One day fresh, then instant-but-revalidating for a week |
| `*.html`, `*.txt` | `max-age=0, must-revalidate` | HTML and the `.txt` RSC payloads must stay in lockstep with each other and with the current deploy |

## Deployment (Vercel)

1. Import this repo on [vercel.com](https://vercel.com)
2. Vercel auto-detects Next.js and deploys
3. Add custom domain `deetzo.com` in Vercel dashboard
4. Add A record (`@` → `76.76.21.21`) and CNAME (`www` → `cname.vercel-dns.com`) in DNS
5. Vercel provisions SSL automatically

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Navbar + Footer
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles + Tailwind theme
│   ├── features/page.tsx   # Features page
│   ├── pricing/page.tsx    # Pricing page
│   ├── demo/page.tsx       # Product tour page
│   ├── contact/page.tsx    # Contact page
│   ├── about/page.tsx      # About page
│   └── privacy|terms/      # Legal pages
└── components/
    ├── Navbar.tsx           # Responsive navbar with mobile menu
    ├── Footer.tsx           # Footer with links
    ├── ProductTour.tsx      # Interactive screenshot tour
    └── AnimatedSection.tsx  # Framer Motion scroll animation wrapper
```

## Outstanding rebrand tasks

These are outside the code and still need doing:

- [x] **Logo and icons** — built from the SVGs in `public/` by
      `node scripts/build-logos.js`.
- [x] **Web3Forms** — key in `src/app/contact/page.tsx` re-pointed to the Deetzo inbox.
- [x] **Old domain** — the `usebizflow-redirect` site is built and deployed, serving a
      catch-all 301 to `deetzo.com`. **One manual step left:** in the Firebase console,
      remove `usebizflow.com` as a custom domain from `usebizflow-website` and add it to
      `usebizflow-redirect`. There is no CLI command for this. Firebase re-provisions the
      SSL certificate on the new site, so expect `usebizflow.com` to be unreachable for a
      while (usually minutes, up to 24h) — `deetzo.com` is unaffected throughout.
- [x] **Google Workspace** — `support@deetzo.com` exists and `deetzo.com` MX points at
      Google.
- [x] **Contact form delivery** — verified end to end on 14 Sep 2026: a test enquiry
      through the live form arrived at `support@deetzo.com`. Note it is the Web3Forms
      *access key* in `src/app/contact/page.tsx` that decides the destination inbox, not
      the address shown in the page copy — re-test after ever changing that key.
- [ ] **Old mailboxes** — forward the `@usebizflow.com` addresses while the domain winds
      down.
- [ ] **App PWA name** — the Flutter app still installs as "Install BizFlow"; that string
      lives in the app repo's web manifest, not here.
- [ ] **Product tour screenshots** — `public/screenshots/capture-v3/*.webp` are captures of
      the app, which still shows the old branding and the old blue theme in-product. Re-run
      `scripts/capture-app-screens.js` after the app is rebranded.

## Related Repositories

- **Deetzo App** (Flutter + Firebase): Main SaaS application deployed at `app.deetzo.com`
