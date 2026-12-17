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
import { screenshotSources } from "@/lib/screenshots";
import JsonLd, { pageStructuredData } from "@/components/JsonLd";
import {
  addOnPlans,
  addOns,
  enquiryHref,
  EXTRA_USER_MONTHLY,
  formatRupees,
  priceSummary,
} from "@/lib/pricing";

// Prices come from src/lib/pricing.ts, so this page follows the pricing page.
const basic = addOnPlans.basic;
const manufacturing = addOns.find((a) => a.id === "manufacturing")!;
const fromPrice = formatRupees(
  priceSummary("basic", ["manufacturing"], "month").subtotal
);

const title = "Manufacturing ERP Software for Indian Factories | Deetzo";
const description = `Manufacturing ERP for small and mid-sized Indian factories: BOMs, work orders, job work, quality checks and GST invoicing. From ${fromPrice} a month + GST.`;

export const metadata: Metadata = industryMetadata(
  "/manufacturing-erp",
  title,
  description,
  "Deetzo manufacturing ERP software for Indian factories"
);

const demoHref = demoHrefFor(manufacturing.name);

const steps = [
  {
    title: "Sales order",
    detail: "The confirmed order sets what to make, how many, and the promised date.",
  },
  {
    title: "Material plan",
    detail:
      "Deetzo works through the bill of materials, counts stock and purchases on the way, and lists what to buy and what to make.",
  },
  {
    title: "Work order",
    detail:
      "Releasing the work order reserves its material. Sub-assemblies get their own work orders under the finished product.",
  },
  {
    title: "Shop floor",
    detail:
      "Operators start, pause and finish each stage, and record good and scrap quantities.",
  },
  {
    title: "Quality check",
    detail:
      "Inspections open at the stages you choose. Rejected pieces come out of good stock.",
  },
  {
    title: "Dispatch",
    detail:
      "The delivery challan, GST invoice and e-way bill are raised against the same order.",
  },
];

const capabilities = [
  {
    title: "Bills of materials",
    detail:
      "Multi-level, with operations, wastage, revisions and approval. One template can generate every size of a product.",
  },
  {
    title: "Material planning",
    detail:
      "See what to buy and what to make from open sales orders and minimum stock. Turn a shortage into a purchase order or a work order.",
  },
  {
    title: "Machine and operator plan",
    detail:
      "Open jobs are placed on a machine and an operator, day by day. The job closest to missing its date goes first.",
  },
  {
    title: "Work order costing",
    detail:
      "Material, labour and job-work cost build up on each work order, so you can compare it with the planned cost.",
  },
  {
    title: "Lot tracking",
    detail:
      "Look up a lot to see where it came from, which work orders used it, and how it was inspected.",
  },
  {
    title: "Supplier scorecard",
    detail:
      "Incoming pass rate, rejected quantity and open quality reports for each supplier, shown when you choose a vendor.",
  },
];

const gates = [
  ["Goods receipt", "Material arriving from a supplier"],
  ["First article", "The first piece of a work order"],
  ["In-process", "Output of a stage on the shop floor"],
  ["Final", "Finished goods before they enter stock"],
  ["Pre-dispatch", "Goods about to leave for the customer"],
];

const faqs = [
  {
    q: "How much does manufacturing ERP cost with Deetzo?",
    a: `${fromPrice} a month plus GST for up to ${basic.users} users: the Basic plan at ${formatRupees(basic.monthly)} and ${manufacturing.name} at ${formatRupees(manufacturing.monthly)}. Extra users are ${formatRupees(EXTRA_USER_MONTHLY)} each a month. Pay yearly and you get 12 months for the price of 10.`,
  },
  {
    q: "Can I see material shortages before production starts?",
    a: "Yes. The bill of materials and the work order both show which parts are short. From there you can raise a purchase order, or a work order for a sub-assembly you make yourself.",
  },
  {
    q: "Can a failed inspection stop a work order?",
    a: "Yes. Set a check to block, and the work order cannot be completed until the inspection passes. If someone overrides it, the reason is recorded.",
  },
  {
    q: "Can we import our existing bills of materials?",
    a: "Yes. Fill in the Excel template with the product, component, quantity, unit and cost, then import it. Components that are not in your item list yet are created during the import.",
  },
  {
    q: "Does it work on phones on the shop floor?",
    a: "Yes. The same login works on the web, Android and iOS. Operators can start and finish stages and record scrap from a phone.",
  },
];

export default function ManufacturingErpPage() {
  return (
    <>
      <JsonLd
        id="page-structured-data"
        data={pageStructuredData["/manufacturing-erp"]}
      />

      <IndustryHero
        title="Manufacturing ERP software for Indian factories"
        intro="Deetzo runs bills of materials, material planning, work orders, job work, quality checks and GST invoicing in one system. The sales desk, the store and the shop floor all work from the same order."
        price={`From ${fromPrice} a month + GST for up to ${basic.users} users`}
        demoHref={demoHref}
        tour={{ href: "/demo#bom", label: "See the production screens" }}
        image={{
          src: "/screenshots/capture-v3/bom.webp",
          alt: "Deetzo bill of materials list with revision, cost per batch, stock shortages and approval status for each product",
        }}
      />

      <IndustrySteps
        title="From sales order to dispatch"
        intro="Each step uses what the last one recorded, and every document links back to the order it came from."
        steps={steps}
      />

      <IndustryCapabilities
        title="Plan, build and cost every order"
        items={capabilities}
      />

      {/* Job work */}
      <section className="border-y border-slate-200 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Job work, with return dates tracked
              </h2>
              <p className="mt-4 text-muted leading-relaxed">
                Send material to a job worker on a numbered delivery challan with
                its HSN code, value, transporter and e-way bill number. The stock
                shows as held by that vendor until it comes back, in full or in
                parts.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                Deetzo puts the return date on each challan, flags it 30 days
                before it is due, and exports your job-work movements for ITC-04.
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <caption className="px-5 pt-5 text-left text-sm font-semibold text-foreground">
                  Return limits under Section 143 of the CGST Act
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 text-muted">
                    <th scope="col" className="px-5 py-3 font-medium">
                      What you send
                    </th>
                    <th scope="col" className="px-5 py-3 font-medium">
                      Back within
                    </th>
                  </tr>
                </thead>
                <tbody className="text-foreground">
                  <tr className="border-b border-slate-200">
                    <td className="px-5 py-4">Inputs, such as raw material and parts</td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold">1 year</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4">
                      Capital goods, except moulds, dies, jigs, fixtures and tools
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold">3 years</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Quality */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:order-2">
              <img
                {...screenshotSources("/screenshots/capture-v3/inspections.webp")}
                alt="Deetzo inspection worklist showing each inspection's item, source purchase order, sample size and status"
                width={1600}
                height={914}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Quality checks at five stages
              </h2>
              <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                {gates.map(([stage, what]) => (
                  <div key={stage} className="grid grid-cols-[8rem_1fr] gap-4 py-3">
                    <dt className="font-semibold text-foreground">{stage}</dt>
                    <dd className="text-muted">{what}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-muted leading-relaxed">
                Each check can warn or block. A failed inspection opens a
                non-conformance report and takes the rejected quantity out of good
                stock. You then decide: rework, scrap, use as is, or return to the
                vendor.
              </p>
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
                  label: manufacturing.name,
                  price: formatRupees(manufacturing.monthly),
                },
              ]}
              total={fromPrice}
              askHref={enquiryHref("basic", ["manufacturing"], "month")}
            />
            <div>
              <h2 className="text-2xl font-bold text-foreground">Who it suits</h2>
              <p className="mt-4 text-muted leading-relaxed">
                Factories that make countable products, to order or in batches:
                fabrication, furniture, panels, machinery and assemblies.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                If yours is a continuous process, such as chemicals, bring it to
                the demo and we will tell you plainly whether Deetzo fits.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                Need leads and quotations, payroll or accounting too?{" "}
                <Link href="/features" className="font-medium text-primary hover:underline">
                  See all the modules
                </Link>{" "}
                you can add.
              </p>
            </div>
          </div>
        </div>
      </section>

      <IndustryFaq faqs={faqs} />

      <IndustryCta
        title="See an order go from the sales desk to dispatch"
        detail="Tell us what you make, and we'll show you how Deetzo would run it in a free 30-minute demo."
        demoHref={demoHref}
      />
    </>
  );
}
