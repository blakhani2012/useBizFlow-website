import type { Metadata } from "next";
import Link from "next/link";
import {
  demoHrefFor,
  IndustryCapabilities,
  IndustryCta,
  IndustryFaq,
  IndustryHero,
  industryMetadata,
  IndustryPriceCard,
  IndustrySteps,
} from "@/components/IndustrySections";
import JsonLd, { pageStructuredData } from "@/components/JsonLd";
import {
  addOnPlans,
  addOns,
  enquiryHref,
  EXTRA_USER_MONTHLY,
  formatRupees,
  priceSummary,
  type ModuleId,
} from "@/lib/pricing";

// Prices come from src/lib/pricing.ts, so this page follows the pricing page.
const { basic, pro } = addOnPlans;
const modules: ModuleId[] = ["crm", "projects"];
const fromPrice = formatRupees(priceSummary("basic", modules, "month").subtotal);
const monthly = (id: ModuleId) =>
  formatRupees(addOns.find((a) => a.id === id)!.monthly);

const title = "ERP Software for Service Companies in India | Deetzo";
const description = `ERP for Indian service companies: quotations, projects, timesheets, support requests, GST invoices and repeat AMC billing. From ${fromPrice} a month + GST.`;

export const metadata: Metadata = industryMetadata(
  "/services-erp",
  title,
  description,
  "Deetzo ERP software for service companies in India"
);

const demoHref = demoHrefFor("CRM, Projects, Sales & Invoicing");

const steps = [
  {
    title: "Enquiry",
    detail:
      "Each lead has an owner and a date for the next follow-up, with its calls, emails and notes in one place.",
  },
  {
    title: "Quotation",
    detail:
      "Send it as a PDF and revise it when the scope changes. Earlier versions are kept.",
  },
  {
    title: "Order",
    detail:
      "An accepted quotation becomes a sales order, where you set the advance and the payment stages.",
  },
  {
    title: "Project",
    detail:
      "Start from a template that already has your usual stages, tasks and deadlines.",
  },
  {
    title: "Work",
    detail:
      "The team updates tasks, logs hours and raises issues on the project, so you can see what is late.",
  },
  {
    title: "Invoice",
    detail:
      "Raise the GST invoice from the order. Services need no stock entry and no delivery challan.",
  },
];

const capabilities = [
  {
    title: "Milestones and Gantt chart",
    detail:
      "See every stage and task on a timeline, and which tasks are waiting for another to finish.",
  },
  {
    title: "Timesheets",
    detail:
      "People log hours against a project and see their own week across all projects. Managers see hours for each person.",
  },
  {
    title: "Repeating tasks",
    detail:
      "Set a service visit or a monthly check to repeat. The next task is created before it is due.",
  },
  {
    title: "Issues and files",
    detail:
      "Snags, drawings and site reports stay with the project. Each issue has an owner and a due date.",
  },
  {
    title: "Spare parts",
    detail:
      "If your jobs use parts, inventory and purchases are already in the plan. Services and goods can go on one invoice.",
  },
  {
    title: "Attendance and expense claims",
    detail: `Add the HR module for attendance, leave and staff expense claims, at ${monthly("hr")} a month.`,
  },
];

const billing = [
  [
    "A fixed price for the job",
    "Invoice from the sales order, with the advance and payment stages printed on it",
  ],
  [
    "AMC, retainer or rent",
    "A recurring invoice: a draft is ready every week, month, quarter or year for you to check and send",
  ],
  [
    "An advance before work starts",
    "Record it on the customer's account and set it against a later invoice",
  ],
  [
    "By the hour",
    "Take the total hours from the project and enter them on the invoice",
  ],
];

// The app's own limits: kCaseSlaByPriority in lib/data/models/case_logic.dart.
const caseLimits = [
  ["Urgent", "4 hours"],
  ["High", "24 hours"],
  ["Medium", "3 days"],
  ["Low", "5 days"],
];

const faqs = [
  {
    q: "How much does ERP cost for a service company?",
    a: `${fromPrice} a month plus GST for up to ${basic.users} users: the Basic plan at ${formatRupees(basic.monthly)}, CRM at ${monthly("crm")} and Projects at ${monthly("projects")}. Extra users are ${formatRupees(EXTRA_USER_MONTHLY)} each a month. Pay yearly and you get 12 months for the price of 10.`,
  },
  {
    q: "Can AMC invoices go out on their own?",
    a: "Deetzo creates the draft on each date, with the same items and rates. Someone on your team checks it and sends it, so a wrong invoice does not reach the customer.",
  },
  {
    q: "Do we have to set up stock to use it?",
    a: "No. Add your services with their SAC code and GST rate, and quote and invoice them without any stock.",
  },
  {
    q: "What happens when a customer deducts TDS?",
    a: "Record the TDS with the payment. The invoice closes in full even though less money arrived, and the amount deducted stays on record.",
  },
  {
    q: "Can we run payroll and accounts in Deetzo too?",
    a: `Yes, as add-ons. Books & Accounting is ${monthly("books")} a month. Payroll is ${monthly("payroll")} and needs the HR module, which is ${monthly("hr")}.`,
  },
];

export default function ServicesErpPage() {
  return (
    <>
      <JsonLd id="page-structured-data" data={pageStructuredData["/services-erp"]} />

      <IndustryHero
        title="ERP software for service companies"
        intro="Deetzo takes a job from the first enquiry to the paid invoice. Quotations, projects, hours, support requests and GST billing are in one system, linked to the same customer."
        price={`From ${fromPrice} a month + GST for up to ${basic.users} users`}
        demoHref={demoHref}
        tour={{ href: "/demo#projects", label: "See the project screen" }}
        image={{
          src: "/screenshots/capture-v3/projects.webp",
          alt: "Deetzo project list with each project's owner, status, progress, tasks, milestones and due date",
        }}
      />

      <IndustrySteps
        title="From enquiry to invoice"
        intro="Sales, the project team and accounts see the same job, so nothing is handed over in a spreadsheet."
        steps={steps}
      />

      <IndustryCapabilities title="Run every job on time" items={capabilities} />

      {/* Billing */}
      <section className="border-y border-slate-200 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Bill the way you work
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Most service companies charge in more than one way. Deetzo handles
                one-off jobs and yearly contracts side by side, with GST worked out
                on each invoice.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                One payment can settle several invoices, and unpaid ones stay on your
                dues list until the money is in.
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">
                  Ways of charging and how Deetzo bills each one
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 text-muted">
                    <th scope="col" className="px-5 py-3 font-medium">
                      How you charge
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      In Deetzo
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-foreground">
                  {billing.map(([how, what]) => (
                    <tr key={how} className="align-top">
                      <th scope="row" className="px-5 py-4 font-semibold sm:w-2/5">
                        {how}
                      </th>
                      <td className="px-5 py-4 text-muted leading-relaxed">{what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Support requests */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Support requests with a time limit
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Log a request against the customer, whether it came by phone,
                WhatsApp, email or a site visit. Give it an owner and a priority, and
                Deetzo sets the time limit.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                Late requests are marked overdue. To resolve one, the person has to
                note what fixed it, so the next visit starts with the history.
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <caption className="px-5 pt-5 text-left text-sm font-semibold text-foreground">
                  Time allowed before a request is overdue
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 text-muted">
                    <th scope="col" className="px-5 py-3 font-medium">
                      Priority
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      Time limit
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-foreground">
                  {caseLimits.map(([priority, limit]) => (
                    <tr key={priority}>
                      <td className="px-5 py-3">{priority}</td>
                      <td className="px-5 py-3 font-semibold">{limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Price and fit */}
      <section className="border-y border-slate-200 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <IndustryPriceCard
              rows={[
                {
                  label: `Basic plan, up to ${basic.users} users`,
                  note: "Sales and GST invoicing, inventory, purchases, tasks and documents",
                  price: formatRupees(basic.monthly),
                },
                {
                  label: "CRM",
                  note: "Leads, follow-ups, quotations and support requests",
                  price: monthly("crm"),
                },
                {
                  label: "Projects",
                  note: "Projects, milestones, timesheets and issues",
                  price: monthly("projects"),
                },
              ]}
              total={fromPrice}
              askHref={enquiryHref("basic", modules, "month")}
            >
              <p className="mt-4 text-sm text-muted leading-relaxed">
                Bigger team? Pro includes all of this plus Books &amp; Accounting and
                Advanced Reports, for up to {pro.users} users, at{" "}
                {formatRupees(pro.monthly)} a month.
              </p>
            </IndustryPriceCard>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Who it suits</h2>
              <p className="mt-4 text-muted leading-relaxed">
                Companies that quote for a job and then deliver it: installation and
                commissioning, repair and maintenance, engineering and design, IT
                services, consultants and agencies.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                If you bill mostly by the hour, or need a profit figure for each
                project, raise it at the demo. Deetzo records the hours, but it does
                not yet turn them into an invoice or report profit by project.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                Do you also make what you install?{" "}
                <Link
                  href="/manufacturing-erp"
                  className="font-medium text-primary hover:underline"
                >
                  See manufacturing ERP
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <IndustryFaq faqs={faqs} />

      <IndustryCta
        title="See a job go from enquiry to paid invoice"
        detail="Tell us what your team delivers, and we'll show you how Deetzo would run it in a free 30-minute demo."
        demoHref={demoHref}
      />
    </>
  );
}
