"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Check,
  HelpCircle,
  LifeBuoy,
  Minus,
  PlayCircle,
  Plus,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import CountrySelect from "@/components/CountrySelect";
import { signUpHref, useLivePlans } from "@/lib/plans";
import {
  ALWAYS_INCLUDED,
  asPickable,
  chargedAddOns,
  contactHref,
  enquiryHref,
  formatPrice,
  isByQuote,
  moduleInfo,
  moduleName,
  moduleOrder,
  onlinePlans,
  periodBadge,
  periodSaving,
  periodsSold,
  perMonth,
  priceOf,
  priceSummary,
  quoteHref,
  toggleAddOn,
  type BillingPeriod,
  type Plan,
  type PlansData,
} from "@/lib/pricing";

const included = [
  { icon: Smartphone, label: "Web and mobile apps" },
  { icon: ShieldCheck, label: "Role-based access" },
  { icon: Bell, label: "Push and email notifications" },
  { icon: LifeBuoy, label: "Onboarding and support" },
  { icon: RefreshCw, label: "Regular updates" },
];

/** What can be customized, for the section the contact plan's card links to. */
const customizations = [
  {
    title: "Fields and forms",
    detail: "Add the details your team records, and hide the fields it doesn't use.",
  },
  {
    title: "Approvals and alerts",
    detail:
      "Set who approves purchases, and which tasks and alerts Deetzo creates for you.",
  },
  {
    title: "Document formats",
    detail:
      "Quotations, orders and invoices with your layout, wording and letterhead.",
  },
  {
    title: "Integrations",
    detail: "Connect your website, attendance machines or other software.",
  },
  {
    title: "Custom screens and reports",
    detail: "If your process needs something Deetzo doesn't have, we can build it.",
  },
  {
    title: "Data migration",
    detail:
      "We move your items, customers and suppliers in from Excel or your current system.",
  },
];

/** The plan sold by quote, which the customization copy is about. */
const contactPlan = (data: PlansData) =>
  data.plans.find((p) => p.saleMode === "contact");

/** Answers that quote prices follow the plans on sale; the rest are fixed. */
function faqsFor(data: PlansData) {
  const money = (n: number) => formatPrice(n, data.currency);
  const plans = onlinePlans(data);
  const names = plans.map((p) => p.name).join(" or ");
  const withUsers = plans.filter(
    (p) => priceOf(p.extraUser, "month") !== undefined
  );
  const savings = periodsSold(data).flatMap((b) => {
    const badge = periodBadge(data, b.id);
    return badge ? [`${b.label}: ${badge.replace(/^S/, "s")}.`] : [];
  });
  const contact = contactPlan(data);
  return [
    {
      q: `Can I add modules to ${names || "a plan"}?`,
      a: "Yes. Add any module the plan offers at any time. You pay only for the days left in your current period, and it then renews with your plan.",
    },
    ...(withUsers.length
      ? [
          {
            q: "What if my team outgrows the plan?",
            a: `Add extra users, or change to a bigger plan. ${withUsers
              .map(
                (p) =>
                  `${p.name} includes ${p.users} users; each extra one is ${money(
                    priceOf(p.extraUser, "month")!
                  )} a month.`
              )
              .join(" ")}${
              contact && !contact.users
                ? ` The ${contact.name} plan has no user limit.`
                : ""
            }`,
          },
        ]
      : []),
    {
      q: "Will my price change if you change your plans?",
      a: "Not without notice. You keep the plan and price you bought when you renew. If that has to change, we email you at least 30 days before the renewal it applies to.",
    },
    ...(savings.length
      ? [{ q: "Do I save by paying for longer?", a: `Yes. ${savings.join(" ")}` }]
      : []),
    {
      q: "Is GST included?",
      a:
        data.gstPercent > 0
          ? `No. ${data.gstPercent}% GST is added to the prices shown.`
          : "We charge GST only to customers in India. Any taxes in your own country are not included in the prices shown.",
    },
    ...(contact
      ? [
          {
            q: `How is the ${contact.name} plan priced?`,
            a: "By quote. The price depends on your team size, the modules you need and the work to customize Deetzo. We agree it with you before we start.",
          },
        ]
      : []),
    {
      q: "Are customization and integrations included?",
      a: contact
        ? `They are part of your quote on the ${contact.name} plan. On other plans, customization, integrations and data migration are quoted separately.`
        : "Customization, integrations and data migration are quoted separately.",
    },
  ];
}

export default function PricingPage() {
  const data = useLivePlans();
  const [wantedPeriod, setPeriod] = useState<BillingPeriod>("month");
  const [wantedPlan, setPlan] = useState<string | null>(null);
  // The plan sold by quote keeps its own ticks, so it always starts with none,
  // whatever was added to another plan.
  const [addOnPicks, setAddOnPicks] = useState<string[]>([]);
  const [quotePicks, setQuotePicks] = useState<string[]>([]);
  // What is typed in the team size box, which can be below the plan's included
  // users mid-typing. Null shows the included number; teamSize never goes below it.
  const [teamInput, setTeamInput] = useState<string | null>(null);

  const money = (n: number) => formatPrice(n, data.currency);
  const contact = contactPlan(data);
  const periods = periodsSold(data);
  const period = periods.some((b) => b.id === wantedPeriod)
    ? wantedPeriod
    : (periods[0]?.id ?? "month");
  // A publish or another country can take away what was chosen, so fall back to
  // what is sold, and where nothing is, to what can be asked for.
  const choices = data.plans.filter(
    (p) => isByQuote(p) || priceOf(p.prices, period) !== undefined
  );
  const sold = choices.filter((p) => !isByQuote(p));
  const first = sold.length ? sold : choices;
  const chosenPlan =
    choices.find((p) => p.planId === wantedPlan) ??
    first.find((p) => p.badge) ??
    first[0];
  const forQuote = chosenPlan !== undefined && isByQuote(chosenPlan);
  const pickable = chosenPlan?.saleMode === "contact";
  const plan = pickable ? asPickable(chosenPlan) : chosenPlan;
  const [picked, setPicked] = pickable
    ? [quotePicks, setQuotePicks]
    : [addOnPicks, setAddOnPicks];
  const includedUsers = plan?.users ?? 1;
  const extraUser = priceOf(plan?.extraUser, period);
  const teamSize =
    extraUser === undefined && !forQuote
      ? includedUsers
      : Math.max(includedUsers, Number(teamInput));
  const charged = plan ? chargedAddOns(picked, plan) : [];
  const summary = plan && priceSummary(data, plan, picked, period, teamSize);
  const inPlanIds =
    plan && !pickable ? [...moduleOrder(plan.modules), ...ALWAYS_INCLUDED] : [];
  const listed = plan
    ? [
        ...inPlanIds,
        ...moduleOrder(Object.keys(plan.addOns)).filter((id) => !inPlanIds.includes(id)),
      ]
    : [];
  const changeTeam = (by: number) =>
    setTeamInput(String(Math.min(9999, Math.max(includedUsers, teamSize + by))));
  const choosePlan = (id: string) => {
    if (id === plan?.planId) return;
    setPlan(id);
    setTeamInput(null);
  };
  /** To the app's sign-up once the plans are known to be live there, else a demo. */
  const buyHref = (p: Plan, users?: number) =>
    data.live
      ? signUpHref(p, picked, period, data.country, users)
      : enquiryHref(p, picked, period, users);
  const quoteLink = (p: Plan) =>
    p.planId === plan?.planId
      ? quoteHref(plan, picked, teamInput ? teamSize : undefined)
      : contactHref(`${p.name} plan`);
  const buyLabel = data.live ? "Start free trial" : "Book a free demo";
  const faqs = faqsFor(data);

  return (
    <>
      {/* Header and plans */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Above the fold: static, so the LCP <h1> paints with the first HTML. */}
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
              Simple plans, and you only add what you need
            </h1>
            <p className="mt-5 text-lg text-muted leading-relaxed">
              Start with a plan and add users and modules as you grow.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            <span className="text-sm text-muted">Prices for</span>
            <CountrySelect className="w-64" />
          </div>

          <fieldset className="mt-8 mx-auto max-w-lg" hidden={periods.length < 2}>
            <legend className="sr-only">Billing period</legend>
            <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-2xl border border-slate-200 bg-surface p-1">
              {periods.map((b) => (
                <label
                  key={b.id}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl px-2 py-2.5 text-center transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/50 ${
                    period === b.id
                      ? "bg-primary text-white"
                      : "text-foreground hover:bg-slate-100"
                  }`}
                >
                  <input
                    type="radio"
                    name="billing-period"
                    value={b.id}
                    checked={period === b.id}
                    onChange={() => setPeriod(b.id)}
                    className="sr-only"
                  />
                  <span className="text-sm font-semibold">{b.label}</span>
                  {periodBadge(data, b.id) && (
                    <span
                      className={`text-xs ${
                        period === b.id ? "text-violet-100" : "text-primary"
                      }`}
                    >
                      {periodBadge(data, b.id)}
                    </span>
                  )}
                </label>
              ))}
            </div>
          </fieldset>

          <div
            className={`mt-12 grid gap-8 lg:gap-6 ${
              data.plans.length % 3 === 0
                ? "lg:grid-cols-3"
                : data.plans.length % 4 === 0
                  ? "lg:grid-cols-4"
                  : data.plans.length === 1
                    ? "mx-auto max-w-md"
                    : "lg:grid-cols-2"
            }`}
          >
            {data.plans.map((card) => {
              const isOnline = !isByQuote(card);
              const chosen = card.planId === plan?.planId;
              const price = priceOf(card.prices, period);
              const extra = priceOf(card.extraUser, period);
              const saving = periodSaving(card.prices, period);
              const addOnPrices = Object.values(card.addOns).flatMap(
                (p) => priceOf(p, period) ?? []
              );
              return (
                <div
                  key={card.planId}
                  className={`relative flex flex-col rounded-2xl bg-white p-8 transition-shadow ${
                    chosen
                      ? "border border-primary ring-1 ring-primary shadow-lg shadow-primary/10"
                      : "border border-slate-200 hover:border-primary/40"
                  }`}
                >
                  {card.badge && (
                    <div className="absolute -top-3.5 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                      {card.badge}
                    </div>
                  )}
                  <h2 className="text-2xl font-bold text-foreground">
                    {/* Covers the whole card; the links below sit above it. */}
                    <button
                      type="button"
                      aria-pressed={chosen}
                      onClick={() => choosePlan(card.planId)}
                      className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary/50"
                    >
                      {card.name}
                    </button>
                  </h2>
                  <p className="mt-1 text-sm text-muted">{card.tagline}</p>

                  <div className="mt-6 min-h-20">
                    {isOnline && price !== undefined ? (
                      <>
                        <p className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-4xl font-bold text-foreground">
                            {money(price)}
                          </span>
                          <span className="text-sm text-muted">
                            /{period}
                            {data.gstPercent > 0 && " + GST"}
                          </span>
                        </p>
                        <p className="mt-2 text-sm text-muted">
                          {period === "month"
                            ? "Billed monthly"
                            : `Works out to ${money(perMonth(data, price, period))}/month.${
                                saving > 0 ? ` You save ${money(saving)}.` : ""
                              }`}
                        </p>
                      </>
                    ) : isOnline ? (
                      <p className="text-sm text-muted">Not sold for this period</p>
                    ) : (
                      <>
                        <p className="text-4xl font-bold text-foreground">Contact us</p>
                        <p className="mt-2 text-sm text-muted">
                          Price depends on your team and your needs
                        </p>
                      </>
                    )}
                  </div>

                  <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Users className="h-4 w-4 text-primary" aria-hidden="true" />
                    {card.users ? `Up to ${card.users} users` : "Any team size"}
                  </p>
                  <p className="mt-1 pl-6 text-sm text-muted lg:min-h-5">
                    {extra !== undefined &&
                      `Extra users ${money(extra)} each/${period}`}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-foreground">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <Link
                      href={
                        isOnline
                          ? buyHref(
                              card,
                              card.planId === plan?.planId ? teamSize : undefined
                            )
                          : quoteLink(card)
                      }
                      className={`relative z-10 flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors ${
                        chosen
                          ? "bg-primary text-white hover:bg-primary-dark"
                          : "border border-slate-300 text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {isOnline ? buyLabel : "Contact us"}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <p className="mt-3 min-h-5 text-center text-sm text-muted">
                      {addOnPrices.length > 0 && (
                        <a
                          href="#add-modules"
                          onClick={() => choosePlan(card.planId)}
                          className="relative z-10 underline-offset-4 hover:text-primary hover:underline"
                        >
                          Add any module from{" "}
                          {money(Math.min(...addOnPrices))}/{period}
                        </a>
                      )}
                      {card === contact && (
                        <a
                          href="#customize"
                          className="relative z-10 underline-offset-4 hover:text-primary hover:underline"
                        >
                          See what we can customize
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-center text-sm text-muted">
            {sold.length > 0 &&
              `${
                data.gstPercent > 0
                  ? `Prices are in rupees and exclude ${data.gstPercent}% GST.`
                  : "Prices are in US dollars."
              } You pay for the whole period at the start. `}
            Users include the business owner.
          </p>
        </div>
      </section>

      {/* Add users and modules */}
      {plan && (summary || forQuote) && (
      <section id="add-modules" className="scroll-mt-16 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground">
              Add users and modules to your plan
            </h2>
            <p className="mt-3 text-muted">
              {sold.length === 0
                ? "Pick a plan, set your team size, tick the modules you need, and ask us for a quote."
                : contact
                ? `Pick a plan, set your team size, and tick the modules you need. See the total, or ask for a quote on ${contact.name}.`
                : "Pick a plan, set your team size, tick the modules you need, and see the total."}
            </p>
          </div>

          <fieldset className="mt-8 flex justify-center" hidden={choices.length < 2}>
            <legend className="sr-only">Plan to add users and modules to</legend>
            <div className="inline-flex gap-1 rounded-full border border-slate-200 bg-white p-1">
              {choices.map(({ planId: id, name }) => (
                <label
                  key={id}
                  className={`cursor-pointer rounded-full px-8 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/50 ${
                    plan.planId === id
                      ? "bg-primary text-white"
                      : "text-foreground hover:bg-slate-100"
                  }`}
                >
                  <input
                    type="radio"
                    name="add-on-plan"
                    value={id}
                    checked={plan.planId === id}
                    onChange={() => choosePlan(id)}
                    className="sr-only"
                  />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-2">
              {(forQuote || extraUser !== undefined) && (
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:col-span-2">
                <div>
                  <label
                    htmlFor="team-size"
                    className="text-sm font-semibold text-foreground"
                  >
                    Team size
                  </label>
                  <p id="team-size-help" className="mt-1 text-sm text-muted">
                    {extraUser !== undefined
                      ? `${plan.name} includes ${includedUsers} users. Extra users are ${money(extraUser)} each/${period}.`
                      : "How many people will use Deetzo?"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => changeTeam(-1)}
                    disabled={teamSize <= includedUsers}
                    aria-label="Remove one user"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-foreground transition-colors enabled:hover:border-primary enabled:hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    id="team-size"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    aria-describedby="team-size-help"
                    value={teamInput ?? includedUsers}
                    onChange={(e) =>
                      setTeamInput(e.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    onBlur={() => setTeamInput(String(teamSize))}
                    className="h-11 w-20 rounded-xl border border-slate-300 bg-white text-center text-base font-semibold text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  <button
                    type="button"
                    onClick={() => changeTeam(1)}
                    aria-label="Add one user"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              )}
              {listed.map((id) => {
                const inPlan = inPlanIds.includes(id);
                const isOn = inPlan || charged.includes(id);
                const info = moduleInfo[id];
                const price = priceOf(plan.addOns[id], period);
                const needs =
                  info?.requires && !inPlan && !plan.modules.includes(info.requires)
                    ? moduleName(info.requires)
                    : null;
                return (
                  <label
                    key={id}
                    className={`flex gap-3 rounded-2xl border p-5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/50 ${
                      inPlan
                        ? "border-slate-200 bg-slate-100"
                        : isOn
                          ? "cursor-pointer border-primary bg-white"
                          : "cursor-pointer border-slate-200 bg-white hover:border-primary/40"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isOn}
                      disabled={inPlan}
                      onChange={() => setPicked((p) => toggleAddOn(p, id, plan))}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded ${
                        inPlan
                          ? "bg-slate-400 text-white"
                          : isOn
                            ? "bg-primary text-white"
                            : "border-2 border-slate-300 text-transparent"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="flex-1">
                      <span className="flex items-start justify-between gap-3">
                        <span className="text-sm font-semibold text-foreground">
                          {moduleName(id)}
                        </span>
                        <span className="shrink-0 text-right text-sm font-semibold text-foreground">
                          {inPlan ? (
                            "Included"
                          ) : price === undefined ? null : (
                            <>
                              {money(price)}
                              <span className="font-normal text-muted">/{period}</span>
                            </>
                          )}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-muted leading-relaxed">
                        {info?.description}
                        {!inPlan && price !== undefined && info?.perMailbox && ". Price per mailbox"}
                        {needs && `. Needs ${needs}`}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>

            <div>
              {summary ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24">
                <h3 className="text-lg font-bold text-foreground">Your total</h3>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-foreground">{plan.name} plan</dt>
                    <dd className="font-medium text-foreground">
                      {money(summary.planPrice)}
                    </dd>
                  </div>
                  {summary.extra > 0 && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">
                        {summary.extra} extra {summary.extra === 1 ? "user" : "users"}
                      </dt>
                      <dd className="text-foreground">
                        {money(summary.extraPrice)}
                      </dd>
                    </div>
                  )}
                  {summary.lines.map(({ id, price }) => (
                    <div key={id} className="flex justify-between gap-4">
                      <dt className="text-muted">
                        {moduleName(id)}
                        {moduleInfo[id]?.perMailbox && " (1 mailbox)"}
                      </dt>
                      <dd className="text-foreground">{money(price)}</dd>
                    </div>
                  ))}
                  {data.gstPercent > 0 && (
                    <>
                      <div className="flex justify-between gap-4 border-t border-slate-200 pt-3">
                        <dt className="text-muted">Price before GST</dt>
                        <dd className="text-foreground">{money(summary.subtotal)}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">GST {data.gstPercent}%</dt>
                        <dd className="text-foreground">{money(summary.gst)}</dd>
                      </div>
                    </>
                  )}
                </dl>
                <p
                  aria-live="polite"
                  className="mt-4 flex items-baseline justify-between gap-4 border-t border-slate-200 pt-4"
                >
                  <span className="text-sm font-semibold text-foreground">
                    Total per {period}
                  </span>
                  <span className="text-2xl font-bold text-foreground">
                    {money(summary.total)}
                  </span>
                </p>
                <Link
                  href={buyHref(plan, teamSize)}
                  className="mt-6 flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
                >
                  {buyLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-sm text-muted">
                  {data.live
                    ? "Your selection is filled in for you. No card needed."
                    : "Your selection is added to the enquiry form."}
                </p>
              </div>
              ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24">
                <h3 className="text-lg font-bold text-foreground">Your selection</h3>
                <p className="mt-4 text-sm text-foreground">
                  {plan.name} plan
                  {teamInput &&
                    `, ${teamSize} ${teamSize === 1 ? "user" : "users"}`}
                </p>
                <ul aria-live="polite" className="mt-3 space-y-2 text-sm text-muted">
                  {charged.length === 0 && <li>Tick the modules you want.</li>}
                  {charged.map((id) => (
                    <li key={id} className="flex items-center gap-2">
                      <Check
                        className="h-4 w-4 shrink-0 text-primary"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      {moduleName(id)}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-slate-200 pt-4 text-sm text-muted">
                  Priced by quote, for the team and modules you choose.
                </p>
                <Link
                  href={quoteLink(plan)}
                  className="mt-6 flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
                >
                  Ask for a quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-sm text-muted">
                  Your selection is added to the enquiry form.
                </p>
              </div>
              )}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* What the plan sold by quote covers */}
      {contact && (
      <section id="customize" className="scroll-mt-16 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                Customize Deetzo for your business
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                {`On the ${contact.name} plan, we set up Deetzo around your process, so your team doesn't have to change how it works. Tell us what you need, and we agree the work and the price with you before we start.`}
              </p>
              <Link
                href={contactHref(`${contact.name} plan`)}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
              >
                Tell us what you need
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <dl className="grid content-start gap-x-10 gap-y-6 sm:grid-cols-2">
              {customizations.map((c) => (
                <div key={c.title} className="border-t border-slate-200 pt-4">
                  <dt className="text-base font-semibold text-foreground">{c.title}</dt>
                  <dd className="mt-1.5 text-sm text-muted leading-relaxed">{c.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      )}

      {/* Included in every plan */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="mb-10 text-center text-3xl font-bold text-foreground">
              Included in every plan
            </h2>
          </AnimatedSection>
          <ul className="flex flex-wrap justify-center gap-4">
            {included.map((item) => (
              <li
                key={item.label}
                className="w-[calc(50%-0.5rem)] rounded-xl border border-slate-100 bg-surface p-5 text-center sm:w-52"
              >
                <item.icon className="mx-auto mb-3 h-6 w-6 text-primary" aria-hidden="true" />
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-muted">
                Can&apos;t find what you&apos;re looking for?{" "}
                <Link href="/contact" className="text-primary hover:underline">
                  Contact us
                </Link>
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <AnimatedSection key={faq.q} delay={i * 0.05}>
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle
                      className="h-5 w-5 text-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{faq.q}</h3>
                      <p className="mt-2 text-sm text-muted leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white">
              See Deetzo in action first
            </h2>
            <p className="mt-3 text-violet-100">
              Take the self-guided product tour, or book a live demo with our team.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact?interest=Product Demo"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-base font-semibold text-primary hover:bg-violet-50 transition-colors"
              >
                Book a Free Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <PlayCircle className="h-5 w-5" />
                Take the Product Tour
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
