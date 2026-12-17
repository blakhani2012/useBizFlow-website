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
import {
  addOnName,
  addOnPlans,
  addOns,
  billingPeriods,
  chargedAddOns,
  contactHref,
  enquiryHref,
  EXTRA_USER_MONTHLY,
  formatRupees,
  GST_PERCENT,
  periodPrice,
  periodSaving,
  perMonth,
  priceSummary,
  toggleAddOn,
  type AddOnPlanId,
  type BillingPeriod,
  type ModuleId,
} from "@/lib/pricing";

const planCards: {
  id: AddOnPlanId | "customize";
  name: string;
  tagline: string;
  team: string;
  bullets: string[];
  tag?: string;
}[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Sell, buy and track stock in one place",
    team: `Up to ${addOnPlans.basic.users} users`,
    bullets: ["Sales & GST invoicing", "Inventory", "Purchases", "Tasks & Documents"],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Add CRM, projects and accounting",
    team: `Up to ${addOnPlans.pro.users} users`,
    tag: "Most popular",
    bullets: [
      "Everything in Basic",
      "CRM & quotations",
      "Projects",
      "Books & Accounting",
      "Advanced Reports",
    ],
  },
  {
    id: "customize",
    name: "Customize",
    tagline: "Deetzo set up around how you work",
    team: "Any team size",
    bullets: [
      "Everything in Pro, plus any other module",
      "Your own fields, forms and approval steps",
      "Quotations and invoices in your format",
      "Integrations with your other systems",
      "Custom screens and reports",
      "Your data moved in for you",
    ],
  },
];

/** What the Customize plan covers, for the section its card links to. */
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

const included = [
  { icon: Smartphone, label: "Web and mobile apps" },
  { icon: ShieldCheck, label: "Role-based access" },
  { icon: Bell, label: "Push and email notifications" },
  { icon: LifeBuoy, label: "Onboarding and support" },
  { icon: RefreshCw, label: "Regular updates" },
];

/** Team size from which Pro costs less than Basic plus extra users. */
const proCheaperFrom =
  addOnPlans.basic.users +
  Math.floor(
    (addOnPlans.pro.monthly - addOnPlans.basic.monthly) / EXTRA_USER_MONTHLY
  ) +
  1;

const faqs = [
  {
    q: "Can I add modules to Basic or Pro?",
    a: "Yes. Add any module at any time. You pay only for the days left in your current period, and it then renews with your plan.",
  },
  {
    q: "What if my team outgrows the plan?",
    a: `Add extra users for ${formatRupees(EXTRA_USER_MONTHLY)} per user a month. Basic includes ${addOnPlans.basic.users} users and Pro includes ${addOnPlans.pro.users}. From ${proCheaperFrom} users, Pro costs less than Basic with extra users. The Customize plan has no user limit.`,
  },
  {
    q: "Do I save by paying for longer?",
    a: "Yes. Quarterly is 5% less than paying monthly. Yearly gives you 12 months for the price of 10.",
  },
  {
    q: "Is GST included?",
    a: `No. ${GST_PERCENT}% GST is added to the prices shown.`,
  },
  {
    q: "Can I send quotations on Basic?",
    a: "Quotations come with the CRM module. Add CRM to Basic for ₹1,000 a month, or choose Pro, which includes it.",
  },
  {
    q: "How is the Customize plan priced?",
    a: "By quote. The price depends on your team size, the modules you need and the work to customize Deetzo. We agree it with you before we start.",
  },
  {
    q: "Are customization and integrations included?",
    a: "They are part of your quote on the Customize plan. On Basic and Pro, customization, integrations and data migration are quoted separately.",
  },
];

const cheapestAddOn = Math.min(...addOns.map((a) => a.monthly));

export default function PricingPage() {
  const [period, setPeriod] = useState<BillingPeriod>("month");
  const [plan, setPlan] = useState<AddOnPlanId>("basic");
  const [picked, setPicked] = useState<ModuleId[]>([]);
  // What is typed in the team size box, which can be below the plan's included
  // users mid-typing. Null shows the included number; teamSize never goes below it.
  const [teamInput, setTeamInput] = useState<string | null>(null);

  const { name: planName, users: includedUsers } = addOnPlans[plan];
  const teamSize = Math.max(includedUsers, Number(teamInput));
  const charged = chargedAddOns(picked, plan).map((a) => a.id);
  const summary = priceSummary(plan, picked, period, teamSize);
  const extraUserPrice = formatRupees(periodPrice(EXTRA_USER_MONTHLY, period));
  const changeTeam = (by: number) =>
    setTeamInput(String(Math.min(9999, Math.max(includedUsers, teamSize + by))));
  const choosePlan = (id: AddOnPlanId) => {
    if (id === plan) return;
    setPlan(id);
    setTeamInput(null);
  };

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
              Start with Basic or Pro and add users and modules as you grow. Pay
              monthly, quarterly or yearly.
            </p>
          </div>

          <fieldset className="mt-10 mx-auto max-w-lg">
            <legend className="sr-only">Billing period</legend>
            <div className="grid grid-cols-3 gap-1 rounded-2xl border border-slate-200 bg-surface p-1">
              {billingPeriods.map((b) => (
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
                  {b.saving && (
                    <span
                      className={`text-xs ${
                        period === b.id ? "text-violet-100" : "text-primary"
                      }`}
                    >
                      {b.saving}
                    </span>
                  )}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:gap-6">
            {planCards.map((card) => {
              const addOnPlan = card.id === "customize" ? null : card.id;
              const monthly = addOnPlan ? addOnPlans[addOnPlan].monthly : 0;
              return (
                <div
                  key={card.id}
                  className={`relative flex flex-col rounded-2xl bg-white p-8 ${
                    card.tag
                      ? "border border-primary ring-1 ring-primary shadow-lg shadow-primary/10"
                      : "border border-slate-200"
                  }`}
                >
                  {card.tag && (
                    <div className="absolute -top-3.5 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                      {card.tag}
                    </div>
                  )}
                  <h2 className="text-2xl font-bold text-foreground">{card.name}</h2>
                  <p className="mt-1 text-sm text-muted">{card.tagline}</p>

                  <div className="mt-6 min-h-20">
                    {addOnPlan ? (
                      <>
                        <p className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-4xl font-bold text-foreground">
                            {formatRupees(periodPrice(monthly, period))}
                          </span>
                          <span className="text-sm text-muted">/{period} + GST</span>
                        </p>
                        <p className="mt-2 text-sm text-muted">
                          {period === "month"
                            ? "Billed monthly"
                            : `Works out to ${formatRupees(
                                perMonth(monthly, period)
                              )}/month. You save ${formatRupees(
                                periodSaving(monthly, period)
                              )}.`}
                        </p>
                      </>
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
                    {card.team}
                  </p>
                  <p className="mt-1 pl-6 text-sm text-muted lg:min-h-5">
                    {addOnPlan && `Extra users ${extraUserPrice} each/${period}`}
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
                        addOnPlan
                          ? enquiryHref(
                              addOnPlan,
                              picked,
                              period,
                              addOnPlan === plan ? teamSize : undefined
                            )
                          : contactHref("Customize plan")
                      }
                      className={`flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors ${
                        card.tag
                          ? "bg-primary text-white hover:bg-primary-dark"
                          : "border border-slate-300 text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {addOnPlan ? "Book a free demo" : "Contact us"}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <p className="mt-3 min-h-5 text-center text-sm text-muted">
                      {addOnPlan ? (
                        <a
                          href="#add-modules"
                          onClick={() => choosePlan(addOnPlan)}
                          className="underline-offset-4 hover:text-primary hover:underline"
                        >
                          Add any module from{" "}
                          {formatRupees(periodPrice(cheapestAddOn, period))}/{period}
                        </a>
                      ) : (
                        <a
                          href="#customize"
                          className="underline-offset-4 hover:text-primary hover:underline"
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
            Prices are in rupees and exclude {GST_PERCENT}% GST. You pay for the
            whole period at the start. Users include the business owner.
          </p>
        </div>
      </section>

      {/* Add users and modules */}
      <section id="add-modules" className="scroll-mt-16 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground">
              Add users and modules to Basic or Pro
            </h2>
            <p className="mt-3 text-muted">
              Pick a plan, set your team size, tick the modules you need, and see
              the total.
            </p>
          </div>

          <fieldset className="mt-8 flex justify-center">
            <legend className="sr-only">Plan to add users and modules to</legend>
            <div className="inline-flex gap-1 rounded-full border border-slate-200 bg-white p-1">
              {(Object.keys(addOnPlans) as AddOnPlanId[]).map((id) => (
                <label
                  key={id}
                  className={`cursor-pointer rounded-full px-8 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/50 ${
                    plan === id
                      ? "bg-primary text-white"
                      : "text-foreground hover:bg-slate-100"
                  }`}
                >
                  <input
                    type="radio"
                    name="add-on-plan"
                    value={id}
                    checked={plan === id}
                    onChange={() => choosePlan(id)}
                    className="sr-only"
                  />
                  {addOnPlans[id].name}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            <div className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:col-span-2">
                <div>
                  <label
                    htmlFor="team-size"
                    className="text-sm font-semibold text-foreground"
                  >
                    Team size
                  </label>
                  <p id="team-size-help" className="mt-1 text-sm text-muted">
                    {planName} includes {includedUsers} users. Extra users are{" "}
                    {extraUserPrice} each/{period}.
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
              {addOns.map((a) => {
                const inPlan = addOnPlans[plan].includes.includes(a.id);
                const isOn = inPlan || charged.includes(a.id);
                const needs =
                  a.requires && !addOnPlans[plan].includes.includes(a.requires)
                    ? addOnName(a.requires)
                    : null;
                return (
                  <label
                    key={a.id}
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
                      onChange={() => setPicked((p) => toggleAddOn(p, a.id, plan))}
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
                          {a.name}
                        </span>
                        <span className="shrink-0 text-right text-sm font-semibold text-foreground">
                          {inPlan ? (
                            "Included"
                          ) : (
                            <>
                              {formatRupees(periodPrice(a.monthly, period))}
                              <span className="font-normal text-muted">/{period}</span>
                            </>
                          )}
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-muted leading-relaxed">
                        {a.description}
                        {a.perMailbox && ". Price per mailbox"}
                        {needs && `. Needs ${needs}`}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>

            <div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24">
                <h3 className="text-lg font-bold text-foreground">Your total</h3>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-foreground">{planName} plan</dt>
                    <dd className="font-medium text-foreground">
                      {formatRupees(summary.planPrice)}
                    </dd>
                  </div>
                  {summary.extra > 0 && (
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">
                        {summary.extra} extra {summary.extra === 1 ? "user" : "users"}
                      </dt>
                      <dd className="text-foreground">
                        {formatRupees(summary.extraPrice)}
                      </dd>
                    </div>
                  )}
                  {summary.lines.map(({ addOn, price }) => (
                    <div key={addOn.id} className="flex justify-between gap-4">
                      <dt className="text-muted">
                        {addOn.name}
                        {addOn.perMailbox && " (1 mailbox)"}
                      </dt>
                      <dd className="text-foreground">{formatRupees(price)}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-4 border-t border-slate-200 pt-3">
                    <dt className="text-muted">Price before GST</dt>
                    <dd className="text-foreground">{formatRupees(summary.subtotal)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">GST {GST_PERCENT}%</dt>
                    <dd className="text-foreground">{formatRupees(summary.gst)}</dd>
                  </div>
                </dl>
                <p
                  aria-live="polite"
                  className="mt-4 flex items-baseline justify-between gap-4 border-t border-slate-200 pt-4"
                >
                  <span className="text-sm font-semibold text-foreground">
                    Total per {period}
                  </span>
                  <span className="text-2xl font-bold text-foreground">
                    {formatRupees(summary.total)}
                  </span>
                </p>
                <Link
                  href={enquiryHref(plan, picked, period, teamSize)}
                  className="mt-6 flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white hover:bg-primary-dark transition-colors"
                >
                  Book a free demo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-sm text-muted">
                  Your selection is added to the enquiry form.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customize plan */}
      <section id="customize" className="scroll-mt-16 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground">
                Customize Deetzo for your business
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                On the Customize plan, we set up Deetzo around your process, so
                your team doesn&apos;t have to change how it works. Tell us what
                you need, and we agree the work and the price with you before we
                start.
              </p>
              <Link
                href={contactHref("Customize plan")}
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
