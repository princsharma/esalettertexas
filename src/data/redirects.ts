/**
 * Legacy URL → current path (308 permanent).
 * Add entries as migrations complete; keep trailing slashes consistent.
 */
export type RedirectRule = { source: string; destination: string };

export const REDIRECT_MAP: RedirectRule[] = [
  { source: "/apply-now", destination: "/how-it-works/" },
  { source: "/apply-now/", destination: "/how-it-works/" },
  { source: "/apply", destination: "/how-it-works/" },
  { source: "/apply/", destination: "/how-it-works/" },
  { source: "/get-started", destination: "/how-it-works/" },
  { source: "/get-started/", destination: "/how-it-works/" },
  { source: "/blog/texas-esa-policy-roundup-2026", destination: "/blog/texas-esa-policy-roundup-2027/" },
  { source: "/blog/texas-esa-policy-roundup-2026/", destination: "/blog/texas-esa-policy-roundup-2027/" },
];
