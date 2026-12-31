export type LegalSource = { label: string; href: string };

const FHA: LegalSource = {
  label: "Fair Housing Act, 42 U.S.C. § 3604",
  href: "https://www.law.cornell.edu/uscode/text/42/3604",
};
const TEXAS_FHA: LegalSource = {
  label: "Texas Fair Housing Act, Property Code Chapter 301",
  href: "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.301.htm",
};
const HUD_MEMO: LegalSource = {
  label: "HUD enforcement memo on animal accommodation requests, May 22, 2026 (PDF)",
  href: "https://www.hud.gov/sites/default/files/hudclips/documents/AS-Trainor-Enforcement-Guidance-Assessing-Requests-for-the-use-of-an-animal-as-a-reasonable-accommodation-under-the-fair-housing-act.pdf",
};
const HUD_WITHDRAWAL: LegalSource = {
  label: "Federal Register notice withdrawing HUD's 2013 and 2020 guidance",
  href: "https://www.federalregister.gov/documents/2026/04/06/2026-06624/notification-of-withdrawal-of-fair-housing-and-equal-opportunity-guidance-documents",
};
const HB_4164: LegalSource = {
  label: "Texas HB 4164, enrolled text",
  href: "https://capitol.texas.gov/tlodocs/88R/billtext/html/HB04164F.htm",
};
const TEXAS_CH_121: LegalSource = {
  label: "Texas Human Resources Code Chapter 121",
  href: "https://statutes.capitol.texas.gov/Docs/HR/htm/HR.121.htm",
};
const ADA: LegalSource = {
  label: "ADA requirements for service animals, ADA.gov",
  href: "https://www.ada.gov/resources/service-animals-2010-requirements/",
};
const AIR_TRAVEL: LegalSource = {
  label: "Air travel rules, 14 C.F.R. Part 382",
  href: "https://www.law.cornell.edu/cfr/text/14/part-382",
};
const SECTION_504: LegalSource = {
  label: "Section 504 of the Rehabilitation Act, 29 U.S.C. § 794",
  href: "https://www.law.cornell.edu/uscode/text/29/794",
};
const HENDERSON: LegalSource = {
  label: "Henderson v. Five Properties LLC, E.D. La., July 16, 2025 (PDF)",
  href: "https://www.govinfo.gov/content/pkg/USCOURTS-laed-2_24-cv-00750/pdf/USCOURTS-laed-2_24-cv-00750-1.pdf",
};

export const RIGHTS_PILLAR_SOURCES: LegalSource[] = [FHA, TEXAS_FHA, HUD_MEMO, HUD_WITHDRAWAL, HB_4164];

/** Primary sources listed on each /rights/ guide, by slug. */
export const RIGHTS_SOURCES: Record<string, LegalSource[]> = {
  "fair-housing-act": [FHA, TEXAS_FHA, HUD_MEMO, HUD_WITHDRAWAL],
  "hb-4164-explained": [HB_4164, TEXAS_CH_121, FHA],
  "esa-vs-service-animal": [ADA, FHA, HUD_MEMO, AIR_TRAVEL],
  "no-pet-apartments": [FHA, TEXAS_FHA, HUD_MEMO],
  "hoa-rules": [FHA, TEXAS_FHA, HUD_MEMO],
  "breed-and-size-restrictions": [HUD_WITHDRAWAL, FHA, TEXAS_FHA],
  "landlord-denials": [FHA, TEXAS_FHA, HUD_MEMO],
  "pet-deposits-and-fees": [FHA, TEXAS_FHA, HUD_WITHDRAWAL, HENDERSON],
  "moving-with-an-esa": [FHA, TEXAS_FHA],
  "college-dorm-esa": [FHA, SECTION_504, HUD_MEMO],
  "fake-registries-warning": [FHA, HB_4164],
};

/** Primary sources listed on legal blog posts, by slug. Posts that link sources in their text are not listed. */
export const BLOG_SOURCES: Record<string, LegalSource[]> = {
  "esa-vs-service-animal": [ADA, FHA, HUD_MEMO],
  "hb-4164-explained-texas-renters": [HB_4164, TEXAS_CH_121, FHA],
  "fair-housing-act-esa-rights": [FHA, TEXAS_FHA, HUD_MEMO, HUD_WITHDRAWAL],
  "responding-to-landlord-esa-request": [FHA, TEXAS_FHA, HUD_MEMO],
};
