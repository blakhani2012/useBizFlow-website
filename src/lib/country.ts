"use client";

import { useSyncExternalStore } from "react";
import { countries } from "./countries";

/**
 * The visitor's country, which sets the currency prices are shown in: rupees
 * and GST in India, US dollars elsewhere.
 *
 * It is what they picked in the dropdown, else where their browser says they
 * are (asked on the first visit), else a guess from their time zone. The
 * position is turned into a country here in the browser and never sent
 * anywhere; only the country code is kept.
 */
const STORAGE_KEY = "deetzo_country";
const ASKED_KEY = "deetzo_location_asked";

const isListed = (code: string | null | undefined): code is string =>
  countries.some((c) => c.code === code);

/** Storage throws when it is blocked; the site then works without remembering. */
function read(store: () => Storage, key: string): string | null {
  try {
    return store().getItem(key);
  } catch {
    return null;
  }
}

function write(store: () => Storage, key: string, value: string) {
  try {
    store().setItem(key, value);
  } catch {}
}

const local = () => window.localStorage;
const session = () => window.sessionStorage;

/** The country a time zone belongs to, else the one the browser's language names. */
function guess(): string {
  // Search engines load pages from the US; they get the page as it is built.
  if (/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)) return "IN";
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (zone === "Asia/Kolkata" || zone === "Asia/Calcutta") return "IN";
  type WithZones = Intl.Locale & {
    getTimeZones?: () => string[] | undefined;
    timeZones?: string[];
  };
  const inZone = countries.find(({ code }) => {
    const locale = new Intl.Locale(`und-${code}`) as WithZones;
    return (locale.getTimeZones?.() ?? locale.timeZones)?.includes(zone);
  });
  if (inZone) return inZone.code;
  // Not in an Indian time zone, whatever the language says.
  const region = navigator.language.split("-").pop()?.toUpperCase();
  return isListed(region) && region !== "IN" ? region : "US";
}

let current: string | undefined;
const listeners = new Set<() => void>();

function getCountry(): string {
  if (current === undefined) {
    const kept = read(local, STORAGE_KEY);
    current = isListed(kept) ? kept : guess();
  }
  return current;
}

export function setCountry(code: string) {
  if (!isListed(code)) return;
  current = code;
  write(local, STORAGE_KEY, code);
  listeners.forEach((l) => l());
}

/** Asks for the location, once a visit and only until a country is known. */
export function askForLocation() {
  const known = () => isListed(read(local, STORAGE_KEY));
  if (known() || read(session, ASKED_KEY) || !navigator.geolocation) return;
  write(session, ASKED_KEY, "1");
  let picked = false;
  const onPick = () => (picked = true);
  listeners.add(onPick);
  navigator.geolocation.getCurrentPosition(
    async ({ coords }) => {
      try {
        // The borders are a large file, so only those who allow it load them.
        const { iso1A2Code } = await import("@rapideditor/country-coder");
        const at: [number, number] = [coords.longitude, coords.latitude];
        const code = [iso1A2Code(at, { level: "territory" }), iso1A2Code(at)].find(
          isListed
        );
        // A choice made while the question was open stands.
        if (code && !picked) setCountry(code);
      } catch {
        // The guess stays.
      } finally {
        listeners.delete(onPick);
      }
    },
    () => listeners.delete(onPick),
    { timeout: 15_000, maximumAge: 86_400_000 }
  );
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The page is built for India, so that is also what it shows before it runs. */
export const useCountry = () => useSyncExternalStore(subscribe, getCountry, () => "IN");
