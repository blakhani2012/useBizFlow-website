/**
 * Runs before every build: saves the plans on sale to src/lib/plans-fallback.json,
 * which is what the page shows before (or without) the live read. Keeps the
 * last saved copy when the plans cannot be read or none are published yet.
 */
import { writeFileSync } from "node:fs";
import { decodePlans, PLANS_URL } from "../src/lib/decode-plans.mjs";

const file = new URL("../src/lib/plans-fallback.json", import.meta.url);
try {
  const res = await fetch(PLANS_URL, { signal: AbortSignal.timeout(10000) });
  const data = res.ok ? decodePlans(await res.json()) : null;
  if (data) {
    writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
    console.log(`Plans: saved ${data.plans.map((p) => `${p.name} v${p.version}`).join(", ")}`);
  } else {
    console.warn(`Plans: nothing published yet (${res.status}); keeping the saved copy`);
  }
} catch (e) {
  console.warn(`Plans: could not be read (${e.message}); keeping the saved copy`);
}
