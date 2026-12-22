/**
 * Generates 1200x630 Open Graph images into public/og/.
 * Run from the repo root:  node <this file>
 *
 * Design: white ground with a soft sky and teal glow (the site's own palette,
 * src/app/globals.css, which is the app's), the full-colour Deetzo lockup from
 * public/logo-light.png, a route eyebrow, headline, subline and a footer rule.
 * Run `python3 scripts/optimize-assets.py logos` first if the logo changed.
 */
const path = require("path");
const fs = require("fs");
const sharp = require(require.resolve("sharp", { paths: [process.cwd()] }));

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "og");
const W = 1200;
const H = 630;

// src/app/globals.css
const PRIMARY = "#0F2A43"; // --deetzo-navy
const SKY = "#9CCBF2"; // --deetzo-sky
const ACCENT = "#14B8A6"; // --deetzo-teal
const FOREGROUND = "#0f172a";
const MUTED = "#64748b";

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The full-colour lockup (transparent), trimmed and sized. */
async function logoImage() {
  const src = path.join(ROOT, "public", "logo-light.png");
  return sharp(src).trim().resize({ height: 84 }).png().toBuffer();
}

function backgroundSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glowA" cx="0.86" cy="0.12" r="0.7">
      <stop offset="0%" stop-color="${SKY}" stop-opacity="0.45"/>
      <stop offset="60%" stop-color="${SKY}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowB" cx="0.04" cy="0.98" r="0.6">
      <stop offset="0%" stop-color="${ACCENT}" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${PRIMARY}"/>
      <stop offset="100%" stop-color="${ACCENT}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#ffffff"/>
  <rect width="${W}" height="${H}" fill="url(#glowA)"/>
  <rect width="${W}" height="${H}" fill="url(#glowB)"/>
  <circle cx="1030" cy="110" r="230" fill="none" stroke="${PRIMARY}" stroke-opacity="0.08" stroke-width="2"/>
  <circle cx="1030" cy="110" r="330" fill="none" stroke="${PRIMARY}" stroke-opacity="0.05" stroke-width="2"/>
  <rect x="0" y="0" width="${W}" height="8" fill="url(#bar)"/>
</svg>`;
}

function textSvg({ eyebrow, headline, subline }) {
  const FAMILY = "Helvetica Neue, Segoe UI, Arial, Helvetica, sans-serif";
  const headSize = headline.some((l) => l.length > 26) ? 60 : 68;
  const headTop = 300;
  const headLead = headSize + 16;
  const subTop = headTop + headLead * (headline.length - 1) + 74;

  const head = headline
    .map(
      (line, i) =>
        `<text x="80" y="${headTop + i * headLead}" font-family="${FAMILY}" font-size="${headSize}" font-weight="700" fill="${FOREGROUND}" letter-spacing="-1.2">${esc(line)}</text>`,
    )
    .join("\n  ");

  const sub = subline
    .map(
      (line, i) =>
        `<text x="80" y="${subTop + i * 40}" font-family="${FAMILY}" font-size="27" font-weight="400" fill="${MUTED}">${esc(line)}</text>`,
    )
    .join("\n  ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <text x="80" y="222" font-family="${FAMILY}" font-size="21" font-weight="600" fill="${PRIMARY}" letter-spacing="3.4">${esc(eyebrow)}</text>
  ${head}
  ${sub}
  <rect x="80" y="520" width="1040" height="1" fill="${FOREGROUND}" fill-opacity="0.10"/>
  <text x="80" y="572" font-family="${FAMILY}" font-size="26" font-weight="600" fill="${PRIMARY}">deetzo.com</text>
  <text x="1120" y="572" text-anchor="end" font-family="${FAMILY}" font-size="22" font-weight="400" fill="${MUTED}">Finscape Innovation · Ahmedabad, India</text>
</svg>`;
}

const ROUTES = [
  {
    file: "home.png",
    eyebrow: "BUSINESS MANAGEMENT PLATFORM",
    headline: ["All-in-one software for", "how your business runs"],
    subline: [
      "CRM · Sales · Purchases · Inventory",
      "Production & Quality · Books · Tasks",
    ],
  },
  {
    file: "features.png",
    eyebrow: "FEATURES",
    headline: ["Every module your", "business runs on"],
    subline: [
      "Lead scoring, GST invoicing, purchase approvals, live",
      "inventory, production, books and accounting, and tasks.",
    ],
  },
  {
    file: "pricing.png",
    eyebrow: "PRICING",
    headline: ["Simple plans, add", "what you need"],
    subline: [
      "Basic, Pro and Customize. Add modules as you grow,",
      "and pay monthly, quarterly or yearly.",
    ],
  },
  {
    file: "manufacturing-erp.png",
    eyebrow: "MANUFACTURING ERP",
    headline: ["ERP software for", "Indian factories"],
    subline: [
      "Bills of materials, work orders, job work,",
      "quality checks and GST invoicing in one system.",
    ],
  },
  {
    file: "trading-erp.png",
    eyebrow: "TRADING ERP",
    headline: ["ERP software for", "traders and distributors"],
    subline: [
      "Stock, purchases, GST invoices, e-way bills",
      "and landed cost in one system.",
    ],
  },
  {
    file: "services-erp.png",
    eyebrow: "SERVICES ERP",
    headline: ["ERP software for", "service companies"],
    subline: [
      "Quotations, projects, timesheets, support",
      "requests and GST invoices in one system.",
    ],
  },
  {
    file: "about.png",
    eyebrow: "ABOUT US",
    headline: ["Built by Finscape", "Innovation"],
    subline: [
      "Why we built an all-in-one business platform for",
      "growing Indian manufacturers and traders.",
    ],
  },
  {
    file: "contact.png",
    eyebrow: "CONTACT",
    headline: ["Book a free", "30-minute demo"],
    subline: [
      "Ask about modules, pricing or support.",
      "We respond within one business day.",
    ],
  },
  {
    file: "demo.png",
    eyebrow: "PRODUCT TOUR",
    headline: ["See Deetzo", "in action"],
    subline: [
      "A self-guided walkthrough of the real product —",
      "production, quality, CRM, invoicing, books and inventory.",
    ],
  },
  {
    file: "privacy.png",
    eyebrow: "LEGAL",
    headline: ["Privacy Policy"],
    subline: [
      "How Deetzo collects, uses and protects your",
      "information across the website and the app.",
    ],
  },
  {
    file: "terms.png",
    eyebrow: "LEGAL",
    headline: ["Terms of Service"],
    subline: [
      "The terms that govern your use of the Deetzo",
      "website and the Deetzo platform.",
    ],
  },
];

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const logo = await logoImage();
  const logoMeta = await sharp(logo).metadata();

  for (const route of ROUTES) {
    const buf = await sharp(Buffer.from(backgroundSvg()))
      .composite([
        { input: logo, top: 72, left: 80 },
        { input: Buffer.from(textSvg(route)), top: 0, left: 0 },
      ])
      .png({ compressionLevel: 9, palette: false })
      .toBuffer();
    const dest = path.join(OUT_DIR, route.file);
    fs.writeFileSync(dest, buf);
    const { size } = fs.statSync(dest);
    console.log(
      `${route.file.padEnd(14)} ${(size / 1024).toFixed(0)} KB  logo ${logoMeta.width}x${logoMeta.height}`,
    );
  }
})();
