/** GA4 / GTM IDs. GTM falls back to the checked-in container when env is unset. */
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
export const GTM_CONTAINER_ID =
  process.env.NEXT_PUBLIC_GTM_CONTAINER_ID?.trim() || "GTM-5S367VP";

export function isAnalyticsEnabled(): boolean {
  return Boolean(GA_MEASUREMENT_ID || GTM_CONTAINER_ID);
}

/** Safe conversion events for the assessment form on /how-it-works/ (no form fields, no query params). */
export const APPLY_CONVERSION_EVENTS = {
  pageView: "apply_now_page_view",
  formStart: "apply_assessment_start",
  formSubmit: "apply_assessment_submit",
} as const;
