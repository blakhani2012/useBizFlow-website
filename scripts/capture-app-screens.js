/**
 * Captures Deetzo app screens for the website product tour.
 *
 * The app is a Flutter-web SPA (canvas rendering — no DOM text), so
 * navigation uses URL hash routes instead of clicks, and in-page tabs are
 * driven by viewport-coordinate clicks. A persistent Chrome profile keeps the
 * login: sign in once in the automation window and the session is reused.
 *
 * Saves viewport screenshots (1505x860 @2x = 3010x1720, matching
 * public/screenshots/) into screenshots-src/capture-v3/ by default. Run
 * `python3 scripts/optimize-assets.py` afterwards to regenerate the WebP files
 * in public/screenshots/capture-v3/ that the site actually serves.
 *
 * Usage:
 *   node scripts/capture-app-screens.js                # all routes
 *   node scripts/capture-app-screens.js home bom       # a subset by file name
 *
 * ── Sep 2026 restructure ───────────────────────────────────────────────────
 * The sidebar is now ten groups — CRM · Sales · Purchases · Inventory ·
 * Production Control · Books · People · Payroll · Workspace, over flat
 * Dashboard / Inbox / Reports entries. Navigating to a screen's hash
 * auto-expands that screen's group, so the sidebar is contextual per screen.
 *
 * The CRM tabs became real routes (#/crm/leads and friends), so none of the
 * coordinate-clicking the old CRM stops relied on is needed any more. Tasks is
 * the one screen left whose views are component state rather than routes, so
 * it is the only user of `clicks` — keep it that way unless a screen genuinely
 * has no route of its own.
 *
 * Deliberately NOT captured, and why:
 *   #/inbox, #/payroll/*      — empty in this tenant, nothing to show
 *   #/reports                 — throws a Firestore missing-index error
 *   #/staff, #/mails          — real personal email addresses
 *   #/documents               — a real personal insurance PDF
 *   #/crm/contacts            — full email and phone columns for real people
 *   #/sales/credit-notes      — empty state
 * Books IS captured but its monetary figures are redacted afterwards, see
 * the REDACTIONS note at the bottom of this file.
 */
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");

const OUT_DIR =
  process.env.CAPTURE_OUT ||
  path.join(__dirname, "..", "screenshots-src", "capture-v3");
const PROFILE_DIR = "/tmp/deetzo-capture-profile";
const APP_URL = "https://erp.deetzo.com";
const SETTLE_MS = 5500; // Flutter screens need a moment to paint + load data
const CLICK_SETTLE_MS = 2800;

// Playwright ships "Chrome for Testing" under its browser cache; prefer it, so
// the capture is unaffected by whatever the installed Chrome is doing. Falls
// back to `channel: "chrome"` when the cache is not present.
const CHROME_BIN =
  process.env.CAPTURE_CHROME ??
  [
    `${process.env.HOME}/Library/Caches/ms-playwright/chromium-1228/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`,
  ].find((p) => fs.existsSync(p));

// Each route: navigate to hash, settle, run any tab clicks, screenshot.
// `settle` overrides SETTLE_MS for data-heavy screens.
const ROUTES = [
  // ── Overview
  { file: "home", hash: "#/home", settle: 6500 },

  // ── CRM
  { file: "crm", hash: "#/crm/dashboard", settle: 6500 },
  { file: "crm-leads", hash: "#/crm/leads" },
  { file: "crm-followups", hash: "#/crm/follow-ups" },
  { file: "crm-cases", hash: "#/crm/cases" },
  { file: "crm-campaigns", hash: "#/crm/campaigns" },
  { file: "crm-reports", hash: "#/crm/reports" },

  // ── Sales
  { file: "sales-invoices", hash: "#/sales/invoices", settle: 6500 },
  { file: "sales-orders", hash: "#/sales/orders" },
  { file: "sales-quotes", hash: "#/sales/quotes" },
  { file: "sales-deliveries", hash: "#/sales/deliveries" },
  { file: "sales-payments", hash: "#/sales/payments" },
  { file: "sales-eway-bills", hash: "#/sales/eway-bills" },
  { file: "sales-customers", hash: "#/sales/customers" },

  // ── Purchases
  { file: "purchases", hash: "#/purchases", settle: 6500 },
  { file: "purchase-requisitions", hash: "#/purchases/requisitions" },
  { file: "grns", hash: "#/purchases/grns" },
  { file: "vendor-bills", hash: "#/purchases/bills" },
  { file: "purchase-expenses", hash: "#/purchases/expenses" },
  { file: "purchase-payments", hash: "#/purchases/payments" },
  { file: "suppliers", hash: "#/purchases/suppliers" },

  // ── Inventory
  { file: "inventory", hash: "#/catalog", settle: 6500 },
  { file: "inventory-stores", hash: "#/catalog/stores" },
  { file: "inventory-movements", hash: "#/catalog/stock-movements" },
  { file: "inventory-valuation", hash: "#/catalog/stock-valuation" },
  { file: "inventory-reorder", hash: "#/catalog/reorder" },

  // ── Production Control
  { file: "bom", hash: "#/bom" },
  { file: "work-orders", hash: "#/work-orders", settle: 7000 },
  { file: "quality-overview", hash: "#/production/quality" },
  { file: "inspections", hash: "#/production/inspections" },
  { file: "quality-templates", hash: "#/production/quality-templates" },
  { file: "ncr", hash: "#/production/ncr" },
  { file: "control-points", hash: "#/production/control-points" },
  { file: "lot-trace", hash: "#/production/lot-trace" },

  // ── Books (figures redacted after capture — see REDACTIONS)
  { file: "books", hash: "#/books", settle: 7000 },
  { file: "books-bank-accounts", hash: "#/books/bank-accounts" },

  // ── Workspace
  // Tasks has no route per view, so every view but the default still needs a
  // tap on the view switcher. The Sep 2026 redesign moved that switcher from a
  // strip under the title to the header row, top right.
  //
  // MIND THE COORDINATE SPACE. This profile renders the app at 90% page zoom,
  // so the page's own CSS viewport is 1672 wide even though Playwright's is
  // 1505 — and mouse coordinates are taken in the page's space, not
  // Playwright's. A position measured off a screenshot therefore has to be
  // scaled by 1672/1505 = 1.111 before it is clicked. (That factor is why the
  // pre-redesign y of 92 was right for a strip sitting at y=83.) Measured
  // centres on the screenshot: My Day 1044 · List 1110 · Board 1171 ·
  // Deadline 1246 · Dashboard 1332, all at y=83 — scaled below.
  //
  // The view is component state, not a route, so `goto` on the same #/tasks
  // hash is a no-op and would leave the previous capture's view showing. Each
  // of these declares `resetVia` to force a real navigation in between.
  { file: "tasks", hash: "#/tasks", settle: 6500, resetVia: "#/home", clicks: [[1233, 92]] },
  { file: "tasks-board", hash: "#/tasks", resetVia: "#/home", clicks: [[1301, 92]] },
  { file: "tasks-dashboard", hash: "#/tasks", resetVia: "#/home", clicks: [[1480, 92]] },
  { file: "projects", hash: "#/projects" },
];

// The "Install Deetzo" PWA banner is suppressed at the source by the
// addInitScript below, which swallows `beforeinstallprompt` before the app's
// own listener sees it. There used to be a blind click at the banner's ✕ as
// well; it is gone, because on a screen without the banner that click lands on
// whatever happens to be at those coordinates.

const log = (m) => console.log(`[capture] ${m}`);

// Flutter paints to a canvas, so there is no DOM signal for "finished
// loading" — a fixed delay is all the old script had, and data-heavy screens
// (CRM dashboard, BOM, Work Orders, Quality) were silently captured with their
// spinner still turning. Instead, poll frames until two consecutive ones are
// byte-identical: a spinner animates, so a still frame means the screen has
// settled. Falls back to capturing anyway at maxMs so one slow screen cannot
// stall the run.
async function waitForStableFrame(page, { minMs, maxMs = 30000, gapMs = 1200 }) {
  await page.waitForTimeout(minMs);
  let prev = await page.screenshot();
  const deadline = Date.now() + maxMs;
  while (Date.now() < deadline) {
    await page.waitForTimeout(gapMs);
    const next = await page.screenshot();
    if (next.equals(prev)) return true;
    prev = next;
  }
  return false;
}

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Launch Chrome for Testing rather than the installed Chrome. Chrome is a
  // singleton per app bundle on macOS: if Bhavesh has his own Chrome open,
  // `channel: "chrome"` hands off to that session ("Opening in existing
  // browser session") and never applies our profile or viewport. A separate
  // bundle sidesteps that, so the capture runs without closing his browser.
  const context = await chromium.launchPersistentContext(PROFILE_DIR, {
    ...(CHROME_BIN ? { executablePath: CHROME_BIN } : { channel: "chrome" }),
    headless: false,
    viewport: { width: 1505, height: 860 },
    deviceScaleFactor: 2,
  });
  // Suppress the "Install Deetzo" PWA banner at the source: swallow the
  // browser's beforeinstallprompt before the Flutter app's own listener sees
  // it, so the banner never renders (more reliable than clicking its ✕).
  await context.addInitScript(() => {
    window.addEventListener(
      "beforeinstallprompt",
      (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
      },
      true
    );
  });

  const page = context.pages()[0] ?? (await context.newPage());
  await page.goto(APP_URL, { waitUntil: "domcontentloaded" });
  await page.bringToFront();

  // Logged in == the SPA routes us somewhere other than sign-in
  log("checking login state…");
  // Generous by default: this step waits on a human finding the window and
  // typing a password, so a tight timeout just throws the run away.
  const loginWaitMin = Number(process.env.CAPTURE_LOGIN_WAIT_MIN ?? 30);
  const deadline = Date.now() + loginWaitMin * 60 * 1000;
  let announced = false;
  for (;;) {
    if (Date.now() > deadline) {
      log("ERROR: login not detected within 10 minutes — exiting.");
      await context.close();
      process.exit(1);
    }
    const url = page.url();
    if (/#\//.test(url) && !/sign-in|login/.test(url)) break;
    if (!announced) {
      log(
        `WAITING FOR LOGIN (up to ${loginWaitMin} min) — sign in inside the ` +
          `"Chrome for Testing" window that just opened, NOT your own Chrome.`
      );
      announced = true;
    }
    await page.waitForTimeout(2000);
  }

  // Diagnostics: confirm rendering architecture once
  const diag = await page.evaluate(() => ({
    flutter: !!document.querySelector("flt-glass-pane, flutter-view"),
    iframes: document.querySelectorAll("iframe").length,
  }));
  log(`diagnostics: ${JSON.stringify(diag)}`);

  log("login detected — capturing routes");
  await page.waitForTimeout(3000);

  const only = process.argv.slice(2);
  const routes = only.length
    ? ROUTES.filter((r) => only.includes(r.file))
    : ROUTES;

  for (const route of routes) {
    // Hash-only navigation to the route the app is already on does nothing, so
    // a screen whose view is component state keeps whatever the last capture
    // left selected. Bounce through another route first.
    if (route.resetVia) {
      await page.goto(`${APP_URL}/${route.resetVia}`, {
        waitUntil: "domcontentloaded",
      });
      await page.waitForTimeout(1500);
    }
    await page.goto(`${APP_URL}/${route.hash}`, {
      waitUntil: "domcontentloaded",
    });
    const settled = await waitForStableFrame(page, {
      minMs: route.settle ?? SETTLE_MS,
    });
    if (!settled) log(`  WARNING: ${route.file} never stopped repainting`);
    for (const [x, y] of route.clicks ?? []) {
      // Explicit hover before the tap — Flutter's canvas hit-testing is more
      // reliable when the pointer settles on the target first.
      await page.mouse.move(x, y);
      await page.waitForTimeout(300);
      await page.mouse.click(x, y);
      await page.waitForTimeout(CLICK_SETTLE_MS);
    }
    // Park the cursor on a neutral spot so no hover tooltip is baked into the
    // shot (e.g. the "Supplier Ledger" tooltip over the top-right icon row).
    await page.mouse.move(700, 780);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(OUT_DIR, `${route.file}.png`) });
    log(`saved ${route.file}.png (url: ${page.url()})`);
  }

  log(`DONE — ${routes.length} captures in ${OUT_DIR}`);
  await context.close();
})().catch((e) => {
  console.error(`[capture] FATAL: ${e.message}`);
  process.exit(1);
});
