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
  formatPrice,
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
  const data = useLivePlans();
  const best = cheapestFor(data, modules);
  if (!best) return <>Priced for your team</>;
  return (
    <>
      From {formatPrice(best.summary.subtotal, data.currency)} a month
      {data.gstPercent > 0 && " + GST"} for up to {best.plan.users} users
    </>
  );
}

/** The answer to "how much does it cost?" */
export function LiveCostAnswer({ modules }: { modules: string[] }) {
  const data = useLivePlans();
  const best = cheapestFor(data, modules);
  if (!best) return <>Contact us for a price for your team.</>;
  const { plan, summary } = best;
  const money = (n: number) => formatPrice(n, data.currency);
  const parts = [
    `the ${plan.name} plan at ${money(summary.planPrice)}`,
    ...summary.lines.map((l) => `${moduleName(l.id)} at ${money(l.price)}`),
  ];
  const extraUser = priceOf(plan.extraUser, "month");
  const yearly = periodBadge(data, "year");
  return (
    <>
      {money(summary.subtotal)} a month{data.gstPercent > 0 && " plus GST"} for up to{" "}
      {plan.users} users:{" "}
      {list(parts)}.
      {extraUser !== undefined &&
        ` Extra users are ${money(extraUser)} each a month.`}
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
  const data = useLivePlans();
  const price = cheapestAddOn(data, id);
  return price === undefined ? null : (
    <>{before}{formatPrice(price, data.currency)}{after}</>
  );
}

function cheapestAddOn(data: ReturnType<typeof useLivePlans>, id: string) {
  const prices = onlinePlans(data)
    .map((p) => priceOf(p.addOns[id], "month"))
    .filter((n): n is number => n !== undefined);
  return prices.length ? Math.min(...prices) : undefined;
}

/** ", which is ₹500 a month on Basic and included in Pro" */
export function LiveModuleWhere({ id }: { id: string }) {
  const data = useLivePlans();
  const plans = onlinePlans(data);
  const parts = [
    ...plans.flatMap((p) => {
      const price = priceOf(p.addOns[id], "month");
      return price === undefined ? [] : [`${formatPrice(price, data.currency)} a month on ${p.name}`];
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
        beforeGst={data.gstPercent > 0}
        askHref={contactHref(list(modules.map(moduleName)))}
      />
    );
  }
  const { plan, summary } = best;
  const money = (n: number) => formatPrice(n, data.currency);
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
          price: money(summary.planPrice),
        },
        ...summary.lines.map((l) => ({
          label: moduleName(l.id),
          note: notes[l.id],
          price: money(l.price),
        })),
      ]}
      total={money(summary.subtotal)}
      beforeGst={data.gstPercent > 0}
      askHref={enquiryHref(plan, modules, "month")}
    >
      {next && (
        <p className="mt-4 text-sm text-muted leading-relaxed">
          Bigger team? {next.name} includes all of this
          {more?.length ? ` plus ${list(more.map(moduleName))}` : ""}, for up to{" "}
          {next.users} users, at {money(priceOf(next.prices, "month")!)} a
          month.
        </p>
      )}
      {children}
    </IndustryPriceCard>
  );
}

/** "Plans from ₹2,500 a month + GST" */
export function LivePlansFrom() {
  const data = useLivePlans();
  const prices = onlinePlans(data)
    .map((p) => priceOf(p.prices, "month"))
    .filter((n): n is number => n !== undefined);
  return prices.length ? (
    <>
      Plans from {formatPrice(Math.min(...prices), data.currency)} a month
      {data.gstPercent > 0 && " + GST"}
    </>
  ) : (
    <>A plan to fit your team</>
  );
}

/** The plans as schema.org offers, on the pricing page only, so they never disagree with it. */
export function LiveOffers() {
  const data = useLivePlans();
  const offers = onlinePlans(data).flatMap((plan) => {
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
            priceCurrency: data.currency,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price,
              priceCurrency: data.currency,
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
