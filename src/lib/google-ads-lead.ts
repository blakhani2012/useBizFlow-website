/**
 * Google Ads lead-form webhook for the Deetzo account.
 * The contact form posts the same JSON Google Ads would send.
 * CORS is open on the function, so the browser can call it directly.
 *
 * The key is in the URL on purpose: this site is a static export and has
 * no server to hide it. Anyone who can read the page can post a lead.
 */
export const GOOGLE_ADS_LEAD_URL =
  "https://erp.deetzo.com/api/google-ads-lead?owner=zUWQwsLwxwOajks3wuRtGbqxoj43&key=EdKmLuuzGtHLYIqZbZ5V2LgmMX4Ib4wl";

const GOOGLE_ADS_LEAD_KEY = "EdKmLuuzGtHLYIqZbZ5V2LgmMX4Ib4wl";

export type WebsiteLeadInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
};

/** One column, capped the way the webhook caps `string_value`. */
function column(columnId: string, value: string) {
  const stringValue = value.trim().slice(0, 200);
  if (!stringValue) return null;
  return { column_id: columnId, string_value: stringValue };
}

/**
 * Body for POST /api/google-ads-lead.
 * `lead_id` is unique per submit so a second visitor is not treated as a duplicate.
 * Interest and the message go in JOB_TITLE because that is the only free-text
 * column this endpoint copies onto the lead (as Position). It keeps 200 characters.
 */
export function googleAdsLeadBody(input: WebsiteLeadInput) {
  const name = `${input.firstName} ${input.lastName}`.trim();
  const detail = [input.interest.trim() && `Interest: ${input.interest.trim()}`, input.message.trim()]
    .filter(Boolean)
    .join("\n");
  const columns = [
    column("FULL_NAME", name),
    column("EMAIL", input.email),
    column("PHONE_NUMBER", input.phone),
    column("COMPANY_NAME", input.company),
    column("JOB_TITLE", detail),
  ].filter((item) => item !== null);

  return {
    lead_id: `web-${crypto.randomUUID()}`,
    api_version: "1.0",
    form_id: "deetzo-website",
    campaign_id: "deetzo-website",
    is_test: false,
    google_key: GOOGLE_ADS_LEAD_KEY,
    user_column_data: columns,
  };
}
