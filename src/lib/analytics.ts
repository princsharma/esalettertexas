/** GA4 measurement ID for ESA Letter Texas. Env overrides the checked-in ID. */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-6ECQQ6CN43";
/** Optional extra container. Blank unless NEXT_PUBLIC_GTM_CONTAINER_ID is set. */
export const GTM_CONTAINER_ID = process.env.NEXT_PUBLIC_GTM_CONTAINER_ID?.trim() || "";

export function isAnalyticsEnabled(): boolean {
  return Boolean(GA_MEASUREMENT_ID || GTM_CONTAINER_ID);
}

/** Safe conversion events for the assessment form on /how-it-works/ (no form fields, no query params). */
export const APPLY_CONVERSION_EVENTS = {
  pageView: "apply_now_page_view",
  formStart: "apply_assessment_start",
  formSubmit: "apply_assessment_submit",
} as const;
