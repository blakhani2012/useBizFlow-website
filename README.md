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
- Deployed on **Vercel** (planned)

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

```
deetzo.com              → Marketing website (this repo, Vercel)
erp.deetzo.com          → Deetzo Flutter app (Firebase Hosting)
*.deetzo.com (email)    → Google Workspace
```

### DNS Records

| Type | Host | Value | Purpose |
|------|------|-------|---------|
| CNAME | `erp` | `bizflow-9983e.web.app` | Flutter app on Firebase Hosting |
| CNAME | `www` | `cname.vercel-dns.com` | Marketing site (add when deploying to Vercel) |
| A | `@` | `76.76.21.21` | Marketing site root (add when deploying to Vercel) |
| MX | `@` | *(Google Workspace)* | Email |
| CNAME | *(Google-issued host)* | *(Google-issued value)* | Google Workspace domain verification |

> **Note:** Vercel DNS records (A and www CNAME) should only be added after deploying to Vercel.
> Records above are for `deetzo.com`; the equivalent `usebizflow.com` records stay in place
> until that domain is retired or redirected.

### Firebase Hosting Setup

- **Project:** `bizflow-9983e` *(project IDs cannot be renamed — kept as-is)*
- **Hosting site:** `usebizflow-website` *(site name — kept as-is; see below)*
- **Custom domain for the app:** `erp.deetzo.com`
- **Default URL:** `bizflow-9983e.web.app`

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
- [ ] **Google Workspace** — create `support@deetzo.com` and forward the old addresses.
- [ ] **App PWA name** — the Flutter app still installs as "Install BizFlow"; that string
      lives in the app repo's web manifest, not here.
- [ ] **Product tour screenshots** — `public/screenshots/capture-v3/*.webp` are captures of
      the app, which still shows the old branding in-product. Re-run
      `scripts/capture-app-screens.js` after the app is rebranded.
- [ ] **Firebase** — optionally create a new hosting site named `deetzo-website` and update
      `.firebaserc`; the project ID itself cannot be renamed.
- [ ] **Old domain** — set up a 301 redirect from `usebizflow.com` to `deetzo.com`.

## Related Repositories

- **Deetzo App** (Flutter + Firebase): Main SaaS application deployed at `erp.deetzo.com`
