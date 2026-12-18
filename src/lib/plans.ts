"use client";

import { useSyncExternalStore } from "react";
import { APP_URL, decodePlans, PLANS_URL } from "./decode-plans.mjs";
import saved from "./plans-fallback.json";
import { chargedAddOns, CYCLE, type BillingPeriod, type Plan, type PlansData } from "./pricing";

/**
 * The plans on sale, live. The page is built with the copy saved at build time
 * (plans-fallback.json); every visitor's browser then reads the current ones,
 * and again on returning to the tab and once a minute while it is open.
 */
const REFRESH_MS = 60_000;

/** `live` is false until the app has answered with published plans. */
export type LivePlans = PlansData & { live: boolean };

const fallback: LivePlans = { ...(saved as PlansData), live: false };
let current = fallback;
let lastRead = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

async function refresh() {
  // Several components share one read, and a burst of tab switches is one too.
  if (document.hidden || Date.now() - lastRead < 5_000) return;
  lastRead = Date.now();
  try {
    const res = await fetch(PLANS_URL, { cache: "no-store" });
    const data = res.ok ? (decodePlans(await res.json()) as PlansData | null) : null;
    if (!data) return;
    const next = { ...data, live: true };
    if (JSON.stringify(next) === JSON.stringify(current)) return;
    current = next;
    listeners.forEach((l) => l());
  } catch {
    // Offline or blocked: what is on the page stays.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    void refresh();
    timer = setInterval(refresh, REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    }
  };
}

export const useLivePlans = (): LivePlans =>
  useSyncExternalStore(subscribe, () => current, () => fallback);

/** The app's sign-up page with this selection already made. */
export function signUpHref(
  plan: Plan,
  picked: string[],
  period: BillingPeriod,
  teamSize?: number
): string {
  const q = new URLSearchParams({ plan: plan.planId, cycle: CYCLE[period] });
  const addOns = chargedAddOns(picked, plan);
  if (addOns.length) q.set("addons", addOns.join(","));
  if (teamSize && teamSize > (plan.users ?? 0)) q.set("users", String(teamSize));
  return `${APP_URL}/sign-up?${q}`;
}
