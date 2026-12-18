/**
 * Reads the published plans from the app's public Firestore document.
 * Shared by the browser (src/lib/plans.ts) and the build (scripts/fetch-plans.mjs).
 *
 * New sign-ups live in `deetzo-prod` (app.deetzo.com), so that project's
 * super-admin console is the one that sets what this site shows.
 */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://app.deetzo.com";

const DEFAULT_PLANS_URL =
  "https://firestore.googleapis.com/v1/projects/deetzo-prod/databases/(default)/documents/platform_settings/plans";

/** NEXT_PUBLIC_PLANS_URL points a local run at the Firestore emulator. */
export const PLANS_URL = process.env.NEXT_PUBLIC_PLANS_URL || DEFAULT_PLANS_URL;

/** A Firestore REST value as plain JSON. */
function value(v) {
  if ("mapValue" in v) return fields(v.mapValue.fields);
  if ("arrayValue" in v) return (v.arrayValue.values ?? []).map(value);
  if ("integerValue" in v) return Number(v.integerValue);
  if ("nullValue" in v) return null;
  return Object.values(v)[0];
}

const fields = (f) =>
  Object.fromEntries(Object.entries(f ?? {}).map(([k, v]) => [k, value(v)]));

/** { plans, gstPercent }, or null when the document holds nothing to show. */
export function decodePlans(doc) {
  const d = fields(doc?.fields);
  const plans = (Array.isArray(d.plans) ? d.plans : []).filter(
    (p) => p && p.planId && p.name && Array.isArray(p.modules)
  );
  if (plans.length === 0 || typeof d.gstPercent !== "number") return null;
  return {
    gstPercent: d.gstPercent,
    plans: plans.map((p) => ({
      planId: p.planId,
      version: p.version,
      name: p.name,
      tagline: p.tagline ?? "",
      badge: p.badge ?? "",
      bullets: p.bullets ?? [],
      saleMode: p.saleMode === "contact" ? "contact" : "online",
      modules: p.modules,
      users: p.users ?? null,
      prices: p.prices ?? {},
      extraUser: p.extraUser ?? {},
      addOns: p.addOns ?? {},
    })),
  };
}
