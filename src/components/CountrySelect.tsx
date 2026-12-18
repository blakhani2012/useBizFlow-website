"use client";

import { useEffect } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { countries } from "@/lib/countries";
import { askForLocation, setCountry, useCountry } from "@/lib/country";

/** Asks for the visitor's location once. Mounted once, in the root layout. */
export function LocationPrompt() {
  useEffect(askForLocation, []);
  return null;
}

/** The country prices are shown for. Picking one overrides the location. */
export default function CountrySelect({ className = "" }: { className?: string }) {
  const country = useCountry();
  return (
    <span className={`relative inline-flex items-center text-foreground ${className}`}>
      <Globe
        className="pointer-events-none absolute left-3 h-4 w-4 text-muted"
        aria-hidden="true"
      />
      <select
        aria-label="Country for prices"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
        className="h-10 w-full cursor-pointer appearance-none truncate rounded-full border border-slate-300 bg-white pl-9 pr-8 text-sm font-medium transition-colors hover:border-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
      >
        {countries.map((c) => (
          <option key={c.code} value={c.code}>
            {c.name}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 h-4 w-4 text-muted"
        aria-hidden="true"
      />
    </span>
  );
}
