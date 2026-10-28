# GEO Analysis: deetzo.com

**Checked:** 2026-10-28 · **Pages:** all 8 in the sitemap · **Business:** B2B SaaS, a modular ERP for Indian SMEs, by Finscape Innovation, Ahmedabad.

> Framing: Google's AI optimization guide says optimizing for generative AI search "is still SEO". Each finding below is an SEO fundamental applied to AI answer surfaces.

## 1. GEO Readiness Score: 54 / 100

| Criterion | Weight | Score | Why |
|---|---|---|---|
| Citability | 25% | 45 | Specific, clean sentences. But no "Deetzo is…" definition, no numbers, no prices, no unique data. |
| Structural readability | 20% | 70 | Clean H1, H2 and H3 headings, lists, and 6 question headings in the pricing FAQ. No tables or comparisons. |
| Multi-modal | 15% | 50 | Real product screenshots with descriptive alt text, and a click-through product tour. No video or YouTube. |
| Authority and brand | 20% | 20 | No named people. Anonymous testimonials. No dates on marketing pages. Almost no third-party mentions, plus name collisions. |
| Technical accessibility | 20% | 88 | Every crawler allowed, server-rendered HTML, `max-snippet:-1`. The /contact body is client-only. |
| **Weighted total** | | **54** | |

## 2. Platform breakdown (qualitative; not measured)
No AI-visibility tool is connected (DataForSEO or SE Ranking), so no platform score is given.

| Platform | Readiness | Main blocker |
|---|---|---|
| Google AI Overviews | Low | AI Overviews cite pages that already rank. Deetzo has no page targeting a non-brand query. |
| Google AI Mode | Low to medium | It draws on a broader pool, but needs entity authority, and Deetzo's entity is weak and easily confused with others. |
| ChatGPT Search | Low | It leans on third-party sources such as Wikipedia and Reddit, and Deetzo is on none of them. |
| Perplexity | Low | It leans on community discussion, and there is no Reddit or forum presence. |
| Bing Copilot | Unknown | Bing indexing not verified. Bing Webmaster Tools is not set up. |

## 3. AI crawler access

robots.txt is one `User-Agent: *` / `Allow: /` group, so every crawler below is allowed by rule. Each was also requested live on 2026-10-28 with its user-agent. All returned 200 with the same 65 KB HTML, including the H1. No WAF challenge.

**Search and citation crawlers**

| Crawler | Governs | robots.txt | Live response |
|---|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | allowed | 200 |
| OAI-SearchBot | ChatGPT Search citability | allowed | 200 |
| Claude-SearchBot | Claude search citability | allowed | 200 |
| PerplexityBot | Perplexity search | allowed | 200 |
| bingbot | Bing index, which feeds Copilot | allowed | 200 |
| Applebot | Siri, Spotlight, Safari search | allowed | 200 |

**User-triggered fetchers**

| Crawler | Governs | robots.txt | Live response |
|---|---|---|---|
| ChatGPT-User | ChatGPT browsing for a user | allowed (OpenAI: robots "may not apply") | 200 |
| Claude-User | Claude browsing for a user | allowed (honours robots) | 200 |
| Perplexity-User | Perplexity fetch for a user | allowed (generally ignores robots) | 200 |

**Training crawlers and opt-out tokens.** These are a licensing choice and have no bearing on search visibility.

| Token | Governs | Status |
|---|---|---|
| GPTBot | OpenAI model training | allowed, 200 |
| ClaudeBot | Anthropic model training | allowed, 200 |
| CCBot | Common Crawl corpus | allowed, 200 |
| Bytespider | ByteDance AI | allowed, 200 |
| Google-Extended | Gemini and Vertex training and grounding. Not Search or AI Overviews. | not named, so allowed |
| Applebot-Extended | Apple Intelligence training opt-out. Not Siri or Spotlight. | not named, so allowed |

**Verdict:** Nothing blocks AI search visibility. Whether to allow training is a business choice. If you want search citations without training use, add groups that disallow `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended` and `Applebot-Extended`, and keep `*` allowed.

**Also check in Search Console:** The "Search generative AI" control, available since 2026-08-31, should be set to *include*. It isn't visible from outside.

## 4. llms.txt status
- `/llms.txt` and `/llms-full.txt` both return 404. There is no RSL `license.xml` and no `/.well-known/ai-catalog.json`.
- **Weight in this score: none.** Google states that llms.txt is not needed and does not help or hurt Search visibility. No major AI provider has confirmed using it.
- **Correction to the 2026-10-22 audit:** that audit listed llms.txt as a Low-priority fix inside AI readiness. Treat it as optional, for non-Google tools only. An optional template is in section 10.

## 5. Brand mention analysis (web search, 2026-10-28)

| Surface | Found |
|---|---|
| Wikipedia / Wikidata | None |
| Reddit | None |
| YouTube | None |
| LinkedIn | Company page exists (linkedin.com/company/deetzo, 200) |
| X / Instagram | Profiles exist (x.com/deetzoerp, instagram.com/deetzo) |
| Review directories (Capterra, G2, SoftwareSuggest) | None for Deetzo |
| Third-party mentions | Only the founder's Topmate profile, which describes Deetzo as an all-in-one ERP for Indian SMBs |
| Common Crawl web graph (checked 2026-10-22) | Domain absent |

**Two name collisions.** These matter because AI systems resolve entities by name.
- **"Deeto"** (deeto.ai) is an established customer-advocacy platform with Gartner, Product Hunt, SoftwareSuggest and Business Wire coverage. A search for `"Deetzo" software` returned mostly Deeto.
- **"Finscape"** has a CB Insights profile for a different company, acquired by FE fundinfo in November 2025. The Organization name "Finscape Innovation" can be conflated with it.

**Implication:** The brand-mention gap is the single largest AI-visibility gap. Brand mentions correlate with AI visibility far more than backlinks do (Ahrefs, 75,000-brand study, 2025-12-12). Until third parties describe Deetzo, AI answers have nothing to cite but deetzo.com itself, and they may substitute Deeto.

## 6. Passage-level citability

**Strong passages, already quotable:**
- Homepage, "One record, handed from desk to desk" (44 words): *"Deetzo is not a set of separate apps that share a login. A quote accepted in CRM becomes a sales order…"* It's concrete and self-contained.
- Pricing FAQ: 6 question headings with answers of 25 to 45 words each, in the server HTML. *"What decides my price?"* is a good example.
- Features bullets with specifics: "Lead Scoring: 0-100 score from profile completeness, engagement, deal size and priority", "Control Points: gate quality at receipt, first article, in-process, final and dispatch".

**Weak passages:**
- The first 60 words of the homepage never say what Deetzo *is*. The eyebrow "All-in-one business platform" and the H1 "Run your entire business from one place" are slogans, not definitions.
- "Deetzo comes packed with the features your team will actually use. From day one." is vague.
- The testimonial "improved our conversion rate" gives no number and no name.
- "Why don't you list prices?" explains the absence of a price, so AI answers to "Deetzo pricing" can only say "not disclosed".
- The About page story has no names. "Thousands of small and mid-sized businesses" is a market claim with no source.
- No page has a definition, a statistic with a source, or a comparison table.

## 7. Server-side rendering check

| Page | Words in `<main>` without JS | H1 in raw HTML |
|---|---|---|
| / | 600 | ✅ |
| /features | 628 | ✅ |
| /pricing | 556 | ✅ |
| /demo | 296 | ✅ |
| /about | 369 | ✅ |
| /privacy | 435 | ✅ |
| /terms | 520 | ✅ |
| **/contact** | **0** | ❌ |

/contact is still client-only, unchanged since 2026-10-22. GPTBot, PerplexityBot and other crawlers that don't run JavaScript see an empty page. That hides the contact details and business hours, which are the facts an AI would quote for "how do I contact Deetzo". The likely cause is `useSearchParams` without a Suspense boundary.

## 8. Top 5 highest-impact changes

| # | Change | First-principle basis | Depends on / unblocks | How we'd know it failed | Leading indicator |
|---|---|---|---|---|---|
| 1 | **Build a third-party footprint.** Capterra India, G2, SoftwareSuggest, Techjockey, Product Hunt, Crunchbase. Ask pilot customers for reviews. Post 2 or 3 product walkthroughs on YouTube. Answer genuine ERP questions on r/IndiaBusiness or r/smallbusiness as the founder, disclosing who you are. | AI answers cite what third parties say about a brand. Today there is nothing. | Unblocks real `aggregateRating` and the Person and Brand `sameAs` links. | 8 weeks on, a search for `"Deetzo" ERP` still shows no third-party result. | Count of indexed third-party pages mentioning "Deetzo", checked monthly. |
| 2 | **Put a definition in the first screen.** Make the hero eyebrow or subhead a "Deetzo is…" sentence (see section 10). | AI passages are lifted near the top of the page. A definition is the most quotable unit. | None. Do it first. | An AI tool asked "What is Deetzo?" doesn't paraphrase the sentence after the next crawl. | Quarterly spot-check of the answer in ChatGPT, Perplexity and AI Mode. |
| 3 | **Name the people and disambiguate the entity.** Founder and team bios on /about. Person schema with `sameAs` to LinkedIn and Topmate. Organization `alternateName`/`brand: Deetzo` and a `sameAs` set that separates it from Deeto and the other Finscape. | Experience and Trust need named humans. Entity resolution needs unique identifiers. | Depends on deploying the schema from the 2026-10-22 schema pass. | Knowledge-panel or AI answers still describe Deeto or FE fundinfo's Finscape. | Brand-query answers mention "Ahmedabad" and the "Finscape Innovation" founder. |
| 4 | **Publish one checkable number per page.** A "from ₹X/user/month" price anchor. Pilot count and modules in use. One named case-study metric. | Specific numbers are what answer engines quote. "Not disclosed" can't be cited. | The price unblocks `offers` in the SoftwareApplication schema. | A pricing-question answer still says pricing is unavailable. | The /pricing page appears as a cited source for "Deetzo pricing". |
| 5 | **Create pages that can rank.** 3 industry pages, 7 module pages and 2 fair comparison pages (for example "Deetzo vs Tally for growing traders"), with question headings and a comparison table. | AI Overviews cite pages that rank in the top 10, and Deetzo has none for non-brand queries. | Builds on 1 to 4. Fix /contact rendering in the same release. | No Search Console impressions for non-brand queries 8 weeks after publishing. | Non-brand impressions in Search Console, weekly. |

## 9. Schema recommendations for AI discoverability
Live markup is still the single sitewide Organization, WebSite and SoftwareApplication block. The 2026-10-22 schema pass has not been deployed.
- Add a `Brand` node "Deetzo", linked from the Organization (`brand`, `alternateName`) and the SoftwareApplication (`brand`). This is the main disambiguation tool against "Deeto".
- Add `Person` for the founder and team (`worksFor`, `jobTitle`, `sameAs` to LinkedIn and Topmate) once the bios are live.
- Add a WebPage, AboutPage or ContactPage node per route, with `dateModified`, plus a `BreadcrumbList`.
- Give the SoftwareApplication `offers` only once a price is visible on the page. Add `aggregateRating` only from genuine third-party reviews.
- **FAQPage:** Google retired FAQ rich results on 2026-05-07, and no AI-citation benefit is confirmed. Keep the pricing FAQ as plain HTML, which it already is.

## 10. Content reformatting suggestions

**Homepage hero, under the H1.** Replace the subhead with a definition:
> "Deetzo is ERP software for growing Indian businesses. It runs CRM, inventory, GST invoicing, purchases, production and quality, books and tasks in one platform, on web, iOS and Android."

**Homepage "Built for real businesses":** replace *"Deetzo comes packed with the features your team will actually use. From day one."* with facts:
> "Seven modules share one record. Department presets show each person only their work, and barcode scanning runs receiving, picking and stock counts on a phone."

**Homepage testimonials:** replace or remove *"Lead scoring and automation have improved our conversion rate."* Use a named, consented quote with a number, for example "[Name], [Company], Surat: win rate rose from X% to Y% in 3 months".

**Pricing FAQ:** keep the format and add a question near the top:
> **How much does Deetzo cost?** "Deetzo starts at ₹[X] per user per month for one module. Most [trading] teams of [10] pay ₹[Y] to ₹[Z] per month. Your quote depends on the modules you switch on and the number of users."

**Features module intros:** turn the taglines into definitions. For example, replace *"Turn leads into customers with a powerful, visual sales pipeline"* with:
> "Deetzo CRM tracks each lead from first contact to an accepted quote. It scores leads 0-100, keeps email and WhatsApp on the lead record, and turns an accepted quote into a sales order."

**About page:** open "Our Story" with names and a date:
> "Deetzo was built in Ahmedabad by [Founder name], founder of Finscape Innovation, starting in 2023 as the company's own internal operations tool."

**New question headings.** Add these to the module and industry pages only where true:
- "Does Deetzo generate GST invoices and e-way bills?" E-way bills are already claimed on the homepage.
- "Can Deetzo track production work orders and quality inspections?"
- "Does Deetzo work on mobile?"

**Optional /llms.txt** (no effect on Google, for other tools only):
```
# Deetzo
> Deetzo is modular ERP software for growing Indian businesses: CRM, inventory, GST invoicing, purchases, production and quality, books and tasks. Built by Finscape Innovation, Ahmedabad.

## Main pages
- [Features](https://deetzo.com/features): All seven modules with real product screens
- [Product tour](https://deetzo.com/demo): Self-guided tour of the product
- [Pricing](https://deetzo.com/pricing): How module-based pricing works
- [About](https://deetzo.com/about): Company story and principles
- [Contact](https://deetzo.com/contact): Book a free 30-minute demo
```

## Contradictions noted
- Community GEO advice often prescribes llms.txt, content chunking and mention farming. Google's guide rejects all three as ineffective for Search. This report gives llms.txt no weight and recommends earning mentions, not farming them.

## Sources
- Google Search Central, AI optimization guide: developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google, AI features and your website: developers.google.com/search/docs/appearance/ai-features
- Brand-search evidence (2026-10-28): gartner.com/reviews/product/deeto-1058232591, producthunt.com/products/deeto, softwaresuggest.com/deeto, topmate.io/bhavesh_lakhani, cbinsights.com/company/finscape/financials
