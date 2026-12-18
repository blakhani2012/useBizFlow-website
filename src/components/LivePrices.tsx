"use client";

/**
 * Every price outside the pricing page. Each one reads the plans on sale
 * (src/lib/plans.ts) and finds the cheapest plan for the modules the page is
 * about, so a plan that is repriced, renamed or withdrawn in the super-admin
 * console is right here too. Nothing is shown where no plan sells them.
 */

import JsonLd from "@/components/JsonLd";
import { IndustryPriceCard } from "@/components/IndustrySections";
import { useLivePlans } from "@/lib/plans";
import {
  ALWAYS_INCLUDED,
  cheapestFor,
  contactHref,
  enquiryHref,
  formatRupees,
  moduleName,
  onlinePlans,
  periodBadge,
  priceOf,
} from "@/lib/pricing";

const list = (items: string[]) =>
  items.length < 2
    ? items.join("")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** "From ₹3,700 a month + GST for up to 10 users" */
export function LiveFrom({ modules }: { modules: string[] }) {
  const best = cheapestFor(useLivePlans(), modules);
  if (!best) return <>Priced for your team</>;
  return (
    <>
      From {formatRupees(best.summary.subtotal)} a month + GST for up to{" "}
      {best.plan.users} users
    </>
  );
}

/** The answer to "how much does it cost?" */
export function LiveCostAnswer({ modules }: { modules: string[] }) {
  const data = useLivePlans();
  const best = cheapestFor(data, modules);
  if (!best) return <>Contact us for a price for your team.</>;
  const { plan, summary } = best;
  const parts = [
    `the ${plan.name} plan at ${formatRupees(summary.planPrice)}`,
    ...summary.lines.map((l) => `${moduleName(l.id)} at ${formatRupees(l.price)}`),
  ];
  const extraUser = priceOf(plan.extraUser, "month");
  const yearly = periodBadge(data, "year");
  return (
    <>
      {formatRupees(summary.subtotal)} a month plus GST for up to {plan.users} users:{" "}
      {list(parts)}.
      {extraUser !== undefined &&
        ` Extra users are ${formatRupees(extraUser)} each a month.`}
      {yearly && ` Pay yearly: ${yearly.replace(/^S/, "s")}.`}
    </>
  );
}

/** An add-on's monthly price on the cheapest plan that sells it. */
export function LiveModulePrice({ id, before = "", after = "" }: {
  id: string;
  before?: string;
  after?: string;
}) {
  const price = cheapestAddOn(useLivePlans(), id);
  return price === undefined ? null : <>{before}{formatRupees(price)}{after}</>;
}

function cheapestAddOn(data: ReturnType<typeof useLivePlans>, id: string) {
  const prices = onlinePlans(data)
    .map((p) => priceOf(p.addOns[id], "month"))
    .filter((n): n is number => n !== undefined);
  return prices.length ? Math.min(...prices) : undefined;
}

/** ", which is ₹500 a month on Basic and included in Pro" */
export function LiveModuleWhere({ id }: { id: string }) {
  const plans = onlinePlans(useLivePlans());
  const parts = [
    ...plans.flatMap((p) => {
      const price = priceOf(p.addOns[id], "month");
      return price === undefined ? [] : [`${formatRupees(price)} a month on ${p.name}`];
    }),
    ...plans.filter((p) => p.modules.includes(id)).map((p) => `included in ${p.name}`),
  ];
  return parts.length ? <>, which is {list(parts)}</> : null;
}

/** What the page's modules cost, line by line. */
export function LivePriceCard({
  modules,
  notes = {},
  bigger = false,
  children,
}: {
  modules: string[];
  /** A line under each module's name. */
  notes?: Record<string, string>;
  /** Also mention the next plan that has all of this. */
  bigger?: boolean;
  children?: React.ReactNode;
}) {
  const data = useLivePlans();
  const best = cheapestFor(data, modules);
  if (!best) {
    return (
      <IndustryPriceCard
        rows={[{ label: list(modules.map(moduleName)), price: "" }]}
        total="Contact us"
        askHref={contactHref(list(modules.map(moduleName)))}
      />
    );
  }
  const { plan, summary } = best;
  const next = bigger
    ? onlinePlans(data).find(
        (p) =>
          p.planId !== plan.planId &&
          [...plan.modules, ...modules].every((m) => p.modules.includes(m)) &&
          priceOf(p.prices, "month") !== undefined
      )
    : undefined;
  const more = next?.modules.filter(
    (m) => !plan.modules.includes(m) && !modules.includes(m)
  );
  return (
    <IndustryPriceCard
      rows={[
        {
          label: `${plan.name} plan, up to ${plan.users} users`,
          note: list([...plan.modules, ...ALWAYS_INCLUDED].map(moduleName)),
          price: formatRupees(summary.planPrice),
        },
        ...summary.lines.map((l) => ({
          label: moduleName(l.id),
          note: notes[l.id],
          price: formatRupees(l.price),
        })),
      ]}
      total={formatRupees(summary.subtotal)}
      askHref={enquiryHref(plan, modules, "month")}
    >
      {next && (
        <p className="mt-4 text-sm text-muted leading-relaxed">
          Bigger team? {next.name} includes all of this
          {more?.length ? ` plus ${list(more.map(moduleName))}` : ""}, for up to{" "}
          {next.users} users, at {formatRupees(priceOf(next.prices, "month")!)} a
          month.
        </p>
      )}
      {children}
    </IndustryPriceCard>
  );
}

/** "Plans from ₹2,500 a month + GST" */
export function LivePlansFrom() {
  const prices = onlinePlans(useLivePlans())
    .map((p) => priceOf(p.prices, "month"))
    .filter((n): n is number => n !== undefined);
  return prices.length ? (
    <>Plans from {formatRupees(Math.min(...prices))} a month + GST</>
  ) : (
    <>A plan to fit your team</>
  );
}

/** The plans as schema.org offers, on the pricing page only, so they never disagree with it. */
export function LiveOffers() {
  const offers = onlinePlans(useLivePlans()).flatMap((plan) => {
    const price = priceOf(plan.prices, "month");
    return price === undefined
      ? []
      : [
          {
            "@type": "Offer",
            name: `${plan.name} plan`,
            description: `Up to ${plan.users} users, billed monthly`,
            url: "https://deetzo.com/pricing",
            price,
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price,
              priceCurrency: "INR",
              // UN/CEFACT code for a month.
              unitCode: "MON",
              valueAddedTaxIncluded: false,
            },
          },
        ];
  });
  return (
    <JsonLd
      id="plan-offers"
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": "https://deetzo.com/#software",
        offers,
      }}
    />
  );
}
