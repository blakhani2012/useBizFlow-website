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
| `/pricing` | Modular pricing — quote after a demo, with FAQ |
| `/demo` | Self-guided product tour |
| `/contact` | Contact form + company info |
| `/about` | Company story, timeline, core values |
| `/privacy`, `/terms` | Legal pages |

## Domain Architecture

Everything runs on Firebase Hosting in project `bizflow-9983e`, across three sites:

```
deetzo.com              → Marketing website (this repo)      site: usebizflow-website
erp.deetzo.com          → Deetzo Flutter app                 site: bizflow-9983e
usebizflow.com          → 301 to deetzo.com                  site: usebizflow-redirect
*.deetzo.com (email)    → Google Workspace
```

### DNS Records (`deetzo.com`)

| Type | Host | Value | Purpose |
|------|------|-------|---------|
| A | `@` | `199.36.158.100` | Marketing site on Firebase Hosting |
| CNAME | `erp` | `bizflow-9983e.web.app` | Flutter app on Firebase Hosting |
| MX | `@` | *(Google Workspace)* | Email |
| CNAME | *(Google-issued host)* | *(Google-issued value)* | Google Workspace domain verification |

`usebizflow.com` keeps its A record pointing at Firebase; what changes is which
*site* the domain is attached to (see the redirect section below).

### Firebase Hosting sites

| Site | Serves | Custom domain |
|------|--------|---------------|
| `usebizflow-website` | this repo's `out/`, target `website` | `deetzo.com` |
| `usebizflow-redirect` | `redirect/`, target `redirect` | `usebizflow.com` |
| `bizflow-9983e` | the Flutter app (other repo) | `erp.deetzo.com` |

Project ID and the first two site IDs cannot be renamed, so they still read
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

| Token | Value | Use |
|-------|-------|-----|
| `--primary` | `#4814a9` | Brand purple, sampled from the logo tile — buttons, links, CTA band |
| `--primary-dark` | `#370f82` | Button hover, far end of the CTA gradient |
| `--primary-light` | `#6d3bd4` | Icons on tinted panels |
| `--accent` | `#c026d3` | Magenta, a short hop round the wheel — gradient sweeps only |

Defined in `src/app/globals.css`. The six-colour module palette (blue / emerald /
violet / orange / rose / cyan) is categorical — it codes which module a card belongs
to and is deliberately *not* tied to the brand colour.

Logo and icons are generated from `screenshots-src/logo.png`:

```bash
python3 scripts/optimize-assets.py logos
```

That produces `public/logo-light.png`, `public/logo-dark.png` (wordmark knocked to
white for the footer), and `src/app/{icon,apple-icon,favicon}` — Next picks the last
three up by filename.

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

- [x] **Logo and icons** — built from `screenshots-src/logo.png` by
      `python3 scripts/optimize-assets.py logos`.
- [x] **Web3Forms** — key in `src/app/contact/page.tsx` re-pointed to the Deetzo inbox.
- [x] **Old domain** — the `usebizflow-redirect` site is built and deployed, serving a
      catch-all 301 to `deetzo.com`. **One manual step left:** in the Firebase console,
      remove `usebizflow.com` as a custom domain from `usebizflow-website` and add it to
      `usebizflow-redirect`. There is no CLI command for this. Firebase re-provisions the
      SSL certificate on the new site, so expect `usebizflow.com` to be unreachable for a
      while (usually minutes, up to 24h) — `deetzo.com` is unaffected throughout.
- [x] **Google Workspace** — `support@deetzo.com` exists and `deetzo.com` MX points at
      Google.
- [ ] **Contact form delivery** — the form posts to Web3Forms, and it is the *access key*
      (`src/app/contact/page.tsx`) that decides which inbox receives submissions, not the
      address shown in the page copy. Only a real submission proves the key is bound to
      `support@deetzo.com`, so send one test enquiry through the live form and confirm it
      lands. Also forward the old `@usebizflow.com` addresses while the domain winds down.
- [ ] **App PWA name** — the Flutter app still installs as "Install BizFlow"; that string
      lives in the app repo's web manifest, not here.
- [ ] **Product tour screenshots** — `public/screenshots/capture-v3/*.webp` are captures of
      the app, which still shows the old branding and the old blue theme in-product. Re-run
      `scripts/capture-app-screens.js` after the app is rebranded.

## Related Repositories

- **Deetzo App** (Flutter + Firebase): Main SaaS application deployed at `erp.deetzo.com`
