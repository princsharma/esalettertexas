import type { FaqItem, TocItem } from "@/components/sections";
import { RIGHTS_CLUSTER_CARDS, RIGHTS_PILLAR_PATH } from "./rights";

export type RightsClusterSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type RightsCluster = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubhead: string;
  quickAnswer: string;
  toc: TocItem[];
  sections: RightsClusterSection[];
  legalCallout: {
    title: string;
    body: string;
    tone: "info" | "warning" | "danger";
  };
  faqs: FaqItem[];
  relatedSlugs: string[];
  showComparison?: boolean;
  tocImage?: { src: string; alt: string };
};

function relatedFromSlugs(slugs: string[]) {
  const byHref = new Map(RIGHTS_CLUSTER_CARDS.map((c) => [c.href, c]));
  const links = slugs
    .map((slug) => byHref.get(`/rights/${slug}/`))
    .filter(Boolean)
    .map((c) => ({ label: c!.title, href: c!.href }));
  return [{ label: "Texas ESA Laws & Housing Rights", href: RIGHTS_PILLAR_PATH }, ...links];
}

export function getClusterRelated(slugs: string[]) {
  return relatedFromSlugs(slugs);
}

export const RIGHTS_CLUSTER_SLUGS = [
  "fair-housing-act",
  "hb-4164-explained",
  "esa-vs-service-animal",
  "no-pet-apartments",
  "hoa-rules",
  "breed-and-size-restrictions",
  "landlord-denials",
  "pet-deposits-and-fees",
  "moving-with-an-esa",
  "college-dorm-esa",
  "fake-registries-warning",
] as const;

export type RightsClusterSlug = (typeof RIGHTS_CLUSTER_SLUGS)[number];

export const RIGHTS_CLUSTERS: Record<RightsClusterSlug, RightsCluster> = {
  "fair-housing-act": {
    slug: "fair-housing-act",
    metaTitle: "The Fair Housing Act and Your ESA | ESA Letter Texas",
    metaDescription:
      "How the federal Fair Housing Act protects ESA owners in Texas: reasonable accommodation, covered housing, exemptions, and HUD complaints.",
    heroTitle: "The Fair Housing Act and Your ESA",
    heroSubhead:
      "Federal housing law covers reasonable accommodations for people with disabilities. HUD changed how it handles ESA complaints in May 2026.",
    quickAnswer:
      "The Fair Housing Act requires covered housing to make reasonable accommodations that may be necessary for a person with a disability. You can still ask for one for an emotional support animal. But since May 22, 2026, HUD no longer presumes requests for untrained ESAs are reasonable, so approval depends on your facts, your documentation, and how courts and state agencies apply the law.",
    toc: [
      { id: "what-fha-covers", label: "What the FHA covers" },
      { id: "reasonable-accommodation", label: "Reasonable accommodation" },
      { id: "covered-vs-exempt", label: "Covered vs exempt housing" },
      { id: "enforcement", label: "Enforcement and HUD complaints" },
    ],
    tocImage: { src: "/images/fair house_act_2.webp", alt: "Fair Housing Act and emotional support animals" },
    sections: [
      {
        id: "what-fha-covers",
        title: "What the FHA Covers",
        paragraphs: [
          "The Fair Housing Act (FHA) prohibits discrimination in housing based on disability, among other protected classes. For ESA owners, the practical protection is the duty to provide reasonable accommodations that allow equal use and enjoyment of a dwelling.",
          "The Act itself does not mention emotional support animals. HUD's 2013 and 2020 notices treated them as assistance animals rather than pets, but HUD withdrew both notices effective September 17, 2025. HUD now separates animals individually trained for disability-related tasks from untrained ESAs, which matters for fees, breed rules, and no-pet clauses.",
        ],
      },
      {
        id: "reasonable-accommodation",
        title: "Reasonable Accommodation",
        paragraphs: [
          "A reasonable accommodation is a change in rules, policies, or practices so a person with a disability can live in the home. An exception to a no-pets rule is one example a renter may ask for.",
          "You typically submit a request with a letter from a licensed healthcare provider confirming your disability-related need for the animal. Landlords may ask for reliable information when the disability or the need is not apparent. You generally should not have to hand over your full medical records.",
        ],
      },
      {
        id: "covered-vs-exempt",
        title: "Covered vs Exempt Housing",
        paragraphs: [
          "Most apartments, condos, and single-family rentals managed by a company or investor are covered. Small owner-occupied buildings with four or fewer units, some single-family homes rented without a broker, and certain religious or private clubs may be exempt.",
          "If you are unsure whether your building is covered, send the accommodation request the same way and ask a fair housing organization or attorney about edge cases.",
        ],
      },
      {
        id: "enforcement",
        title: "Enforcement and HUD Complaints",
        paragraphs: [
          "If a landlord unlawfully denies accommodation or retaliates, you can file a complaint with HUD within one year. Under its May 2026 memo, HUD will find reasonable cause in animal cases only when the animal is individually trained for disability-related tasks, so an untrained-ESA complaint is less likely to move forward there. Texas renters may also file with the Texas Workforce Commission Civil Rights Division within one year, or bring a private lawsuit, generally within two years.",
          "Keep copies of your request, the ESA letter, landlord responses, and any fees charged. Clear records strengthen an administrative complaint or later legal review.",
        ],
      },
    ],
    legalCallout: {
      title: "Legal basis",
      tone: "info",
      body: "Fair Housing Act, 42 U.S.C. § 3604 et seq.; Texas Property Code § 301.025; HUD enforcement memorandum of May 22, 2026. HUD's earlier notices (FHEO-2013-01 and FHEO 2020-01) were withdrawn effective September 17, 2025. This page is general information, not legal advice.",
    },
    faqs: [
      {
        question: "Does the FHA apply to college dorms?",
        answer:
          "University-owned housing is generally subject to the FHA. On-campus accommodation processes still apply, and schools may have separate duties under Section 504, which HUD's May 2026 memo does not address.",
      },
      {
        question: "Can a landlord ask why I need an ESA?",
        answer:
          "They can request reliable documentation of disability-related need. A letter from a licensed provider can explain the need without your full medical records.",
      },
      {
        question: "Which Texas housing is covered by the FHA?",
        answer:
          "Most apartments and many rentals handled by a broker or property manager are covered. Some small owner-occupied buildings can be exempt. Ask for any exemption claim in writing instead of guessing from a lobby conversation.",
      },
      {
        question: "How long do I have to file a complaint?",
        answer:
          "HUD housing discrimination complaints are generally due within one year of the discriminatory act. Confirm the current deadline on HUD's site, and ask the Texas Workforce Commission how its fair housing process works.",
      },
      {
        question: "Can I be charged for damage my ESA causes?",
        answer:
          "Yes. Even when a landlord agrees to waive pet fees, you can still be charged for actual damage beyond ordinary wear.",
      },
      {
        question: "Does the FHA apply if I already live in the unit?",
        answer:
          "Yes. You can request a reasonable accommodation after move-in when the need arises. Sending it before you bring the animal in is still the cleaner timeline.",
      },
    ],
    relatedSlugs: ["hb-4164-explained", "no-pet-apartments", "landlord-denials"],
  },

  "hb-4164-explained": {
    slug: "hb-4164-explained",
    metaTitle: "Texas HB 4164 Explained | ESA Letter Texas",
    metaDescription:
      "What Texas HB 4164 actually changed: a misdemeanor for misrepresenting a trained assistance or service animal. It does not set ESA letter rules.",
    heroTitle: "Texas HB 4164 Explained",
    heroSubhead:
      "The 2023 law raises the penalty for representing an animal as a trained assistance or service animal when it is not.",
    quickAnswer:
      "Texas HB 4164 (effective September 1, 2023) amended Human Resources Code §121.006. It is a misdemeanor to intentionally or knowingly represent that an animal is an assistance animal or a service animal when the animal is not specially trained or equipped to help a person with a disability. In that chapter, those terms mean a trained canine. The bill does not set ESA letter standards, limit Fair Housing Act document requests, or regulate telehealth.",
    toc: [
      { id: "what-the-law-says", label: "What the law says" },
      { id: "penalties-fraud", label: "The penalty" },
      { id: "valid-letters", label: "What it does not change" },
      { id: "compliance-checklist", label: "What renters should still do" },
    ],
    tocImage: { src: "/images/your-rights-esa-bg.webp", alt: "Texas HB 4164 explained" },
    sections: [
      {
        id: "what-the-law-says",
        title: "What the Law Says",
        paragraphs: [
          "House Bill 4164, from the 88th Texas Legislature, took effect September 1, 2023. It amended Human Resources Code §121.006. The offense is intentionally or knowingly representing that an animal is an assistance animal or a service animal when the animal is not specially trained or equipped to help a person with a disability.",
          "In Chapter 121, “assistance animal” and “service animal” mean a canine that is specially trained or equipped to help a person with a disability. That is not the Fair Housing Act definition of an emotional support animal. The bill does not define clinical evaluations, limit what a landlord may request under the Fair Housing Act, or mention telehealth.",
        ],
      },
      {
        id: "penalties-fraud",
        title: "The Penalty",
        paragraphs: [
          "The misdemeanor is punishable by a fine of not more than $1,000 and 30 hours of community service, to be completed in not more than one year. The community service is performed for a governmental entity or nonprofit that primarily serves persons with visual impairments or other disabilities, or for another organization at the court’s discretion.",
          "The same section still allows seizure of an assistance or service animal that is habitually abused or neglected. Read the enrolled bill for the exact wording. This page is not legal advice.",
        ],
      },
      {
        id: "valid-letters",
        title: "What It Does Not Change",
        paragraphs: [
          "Housing accommodations for emotional support animals still come from the federal Fair Housing Act, not from HB 4164. A housing letter is still a document from a licensed clinician who evaluated you. License number, date, and signature are what a property can check. HB 4164 does not create those requirements and does not cap them.",
          "The bill also does not ban emotional support animals, create a state registry, or change the Fair Housing Act.",
        ],
      },
      {
        id: "compliance-checklist",
        title: "What Renters Should Still Do",
        paragraphs: [
          "Do not describe an emotional support animal as a service animal or as a trained assistance animal unless it actually has that training. That representation is the conduct §121.006 addresses.",
          "For housing, use a licensed clinician who evaluates you, keep the letter dated, and send a written accommodation request. Registry cards, vests, and certificates are not required by the Fair Housing Act and do not replace a clinician’s letter.",
        ],
      },
    ],
    legalCallout: {
      title: "Texas statute",
      tone: "info",
      body: "Enrolled text: Texas HB 4164, 88th Legislature, effective September 1, 2023, amending Human Resources Code §121.006. Confirm the current statute before you rely on it, and talk with an attorney about a specific dispute.",
    },
    faqs: [
      {
        question: "Did HB 4164 ban ESAs in Texas?",
        answer:
          "No. The bill is a criminal penalty for misrepresenting an animal as a trained assistance or service animal. It does not remove Fair Housing Act accommodation rights.",
      },
      {
        question: "Does HB 4164 set the rules for an ESA letter?",
        answer:
          "No. It does not define clinician evaluations, landlord paperwork limits, or telehealth. Housing letters are still judged under the Fair Housing Act and the clinician’s license.",
      },
      {
        question: "Does HB 4164 require a state registry?",
        answer: "No. The bill does not create an ESA registry or a card you buy.",
      },
      {
        question: "What penalty does the bill set?",
        answer:
          "A misdemeanor: a fine of not more than $1,000 and 30 hours of community service, for intentionally or knowingly representing that an untrained animal is an assistance or service animal under Human Resources Code Chapter 121.",
      },
      {
        question: "Can a landlord reject a letter because of HB 4164?",
        answer:
          "The bill does not give landlords a new paperwork checklist. If a property denies a housing request, ask for the reason in writing and read it against the Fair Housing Act, not against HB 4164.",
      },
      {
        question: "Does a telehealth visit violate HB 4164?",
        answer:
          "The bill does not mention telehealth. Whether a remote evaluation is a real clinical visit is a licensing and care question, not a rule written in HB 4164.",
      },
    ],
    relatedSlugs: ["fair-housing-act", "fake-registries-warning", "landlord-denials"],
  },

  "esa-vs-service-animal": {
    slug: "esa-vs-service-animal",
    metaTitle: "ESA vs. Service Animal | ESA Letter Texas",
    metaDescription:
      "Legal definitions, housing and public access rights, and a side-by-side comparison of ESAs and service animals in Texas.",
    heroTitle: "ESA vs. Service Animal",
    heroSubhead:
      "Training is the key difference, and since May 2026 it also matters in how HUD handles housing complaints.",
    quickAnswer:
      "An emotional support animal provides disability-related support through companionship and does not require task training. A service animal is individually trained to perform tasks for a person with a disability and has broader public access rights under the ADA.",
    toc: [
      { id: "legal-definitions", label: "Legal definitions" },
      { id: "comparison", label: "Side-by-side comparison" },
      { id: "access-rights", label: "Access rights" },
      { id: "common-confusion", label: "Common confusion" },
    ],
    tocImage: { src: "/images/hd/dog-portrait.jpg", alt: "ESA vs service animal" },
    showComparison: true,
    sections: [
      {
        id: "legal-definitions",
        title: "Legal Definitions",
        paragraphs: [
          "Under the ADA, a service animal is a dog (or miniature horse in limited cases) trained to perform work or tasks for a person with a disability. ESAs are not service animals under the ADA.",
          "The FHA requires reasonable accommodations but does not define either type of animal. Under HUD's May 2026 memo, requests for animals individually trained for disability-related tasks are presumptively reasonable. Requests for untrained ESAs are not, and depend on the facts.",
        ],
      },
      {
        id: "comparison",
        title: "Side-by-Side Comparison",
        paragraphs: [
          "Use the table below when explaining your situation to a landlord or roommate. Housing requests for ESAs rest on the FHA and Texas fair housing law, not on ADA public-access rules.",
        ],
      },
      {
        id: "access-rights",
        title: "Access Rights",
        paragraphs: [
          "Service animals generally may accompany handlers in public businesses and government spaces where pets are banned. ESAs do not have that automatic public access.",
          "In housing, an ESA letter can support a request for an exception to pet restrictions or fees, but it does not waive them by itself. Airlines currently treat ESAs as pets under DOT rules, while trained service dogs retain air-travel protections.",
        ],
      },
      {
        id: "common-confusion",
        title: "Common Confusion",
        paragraphs: [
          "Registry websites often blur these categories by selling ID cards for both. Neither federal housing nor ADA law requires a registry ID.",
          "Training used to be irrelevant to HUD's housing guidance. That changed in May 2026: HUD now pursues animal complaints only when the animal is individually trained. The Fair Housing Act's text has not changed, so an untrained ESA request can still be made and assessed on its facts.",
        ],
      },
    ],
    legalCallout: {
      title: "Legal basis",
      tone: "info",
      body: "ADA 28 C.F.R. § 35.104 (service animal definition); HUD enforcement memorandum of May 22, 2026. Air travel: 14 C.F.R. Part 382 (service animals only).",
    },
    faqs: [
      {
        question: "Can my landlord require my ESA to be task-trained?",
        answer: "The Fair Housing Act does not contain a training rule, and a landlord may still approve an untrained ESA. But HUD's May 2026 memo looks for individual training, so HUD is less likely to act if an untrained ESA is refused. Never describe an untrained animal as trained.",
      },
      {
        question: "Is a psychiatric service dog the same as an ESA?",
        answer:
          "A psychiatric service dog is task-trained and protected under the ADA in public places. An ESA is not task-trained, and its place in housing depends on a reasonable accommodation request.",
      },
      {
        question: "Can I call my ESA a service dog at a store?",
        answer: "No. Mislabeling the animal does not create task training, and it is the kind of misrepresentation Texas fraud rules are aimed at.",
      },
      {
        question: "Do service dogs need a letter to enter a business?",
        answer: "No. In public places, staff may ask only whether the dog is a service animal required because of a disability and what task it has been trained to perform, if that is not obvious.",
      },
      {
        question: "Are ESAs limited to dogs?",
        answer: "No. An ESA can be a cat or another common household animal. In housing, each request is assessed on its facts, and unusual species get a closer look.",
      },
      {
        question: "Does a vest make an ESA a service animal?",
        answer: "No. Gear is optional and does not create training, a disability, or a housing right.",
      },
    ],
    relatedSlugs: ["fair-housing-act", "no-pet-apartments", "fake-registries-warning"],
  },

  "no-pet-apartments": {
    slug: "no-pet-apartments",
    metaTitle: "ESAs in No-Pet Apartments | ESA Letter Texas",
    metaDescription:
      "How no-pet policies apply to ESAs, how to request accommodation, and documentation Texas landlords may review.",
    heroTitle: "ESAs in No-Pet Apartments",
    heroSubhead: "A no-pets lease clause does not stop you from asking for an exception, but approval is not automatic.",
    quickAnswer:
      "If you have a disability-related need and a valid ESA letter, you can ask a covered landlord for an exception to a no-pets policy as a reasonable accommodation. The landlord should assess the request on its facts. HUD no longer presumes that requests for untrained ESAs are reasonable, so approval is not guaranteed.",
    toc: [
      { id: "why-no-pet-doesnt-apply", label: "How no-pet policies apply" },
      { id: "request-process", label: "How to request accommodation" },
      { id: "documentation", label: "Documentation to provide" },
    ],
    sections: [
      {
        id: "why-no-pet-doesnt-apply",
        title: "How No-Pet Policies Apply",
        paragraphs: [
          "A no-pets clause is a housing rule, and a renter with a disability can ask for an exception to it. The Fair Housing Act and Texas Property Code § 301.025 both treat refusing a reasonable accommodation as discrimination when it may be necessary for equal use of the home.",
          "Whether an exception is reasonable for an untrained ESA now depends more on the facts, because HUD withdrew the guidance that favored those requests. A landlord may also object when an animal is a direct threat or would cause substantial property damage.",
        ],
      },
      {
        id: "request-process",
        title: "How to Request Accommodation",
        paragraphs: [
          "Send a dated written request to the landlord or property manager. State that you are requesting a reasonable accommodation for an emotional support animal related to a disability.",
          "Attach your ESA letter and keep proof of delivery (email read receipt, certified mail, or portal upload). Follow up in writing if you do not receive a response within a reasonable time.",
        ],
      },
      {
        id: "documentation",
        title: "Documentation to Provide",
        paragraphs: [
          "Provide a letter from a licensed healthcare provider confirming disability-related need. You do not need to share your full diagnosis or medical file.",
          "Optional: vaccination records or local licensing if required for all animals in the city - but not as a precondition to approve the accommodation itself.",
        ],
      },
    ],
    legalCallout: {
      title: "Fair housing reminder",
      tone: "info",
      body: "The reasonable-accommodation rule is in 42 U.S.C. § 3604(f)(3)(B) and Texas Property Code § 301.025(c)(2). HUD's May 22, 2026 memo changed HUD's enforcement approach, not those statutes.",
    },
    faqs: [
      {
        question: "Should I tell my landlord before I move in?",
        answer: "Request accommodation as early as possible - before signing if you can - so move-in is smooth. You may also request after move-in when need arises.",
      },
      {
        question: "Can they meet me in person to 'verify' the ESA?",
        answer: "They cannot require you to disclose medical details in person beyond reliable documentation. Focus on written, compliant letters.",
      },
      {
        question: "Does a no-pet clause void my request?",
        answer: "No. The clause is the rule you are asking them to adjust. A covered landlord should consider the request on its facts, though approval is not guaranteed.",
      },
      {
        question: "When should I send the letter?",
        answer: "With the application when you can, and always in writing. Keep the email. A verbal promise on a tour is easy to lose.",
      },
      {
        question: "Can they charge pet rent until they approve the request?",
        answer: "If you pay a fee while the request is pending, label it in writing as paid under protest. Whether the fee must come off depends on your lease, the approval, and the law that applies. HUD's earlier guidance against these fees was withdrawn.",
      },
      {
        question: "What if the building says insurance bans all dogs?",
        answer: "Ask them to put that in writing and to say whether they asked the insurer about an animal needed because of a disability. An insurance preference does not automatically settle the question.",
      },
    ],
    relatedSlugs: ["fair-housing-act", "landlord-denials", "pet-deposits-and-fees"],
  },

  "hoa-rules": {
    slug: "hoa-rules",
    metaTitle: "HOAs and Emotional Support Animals | ESA Letter Texas",
    metaDescription:
      "HOA pet limits, accommodation requests, and what to do when a Texas HOA refuses your ESA.",
    heroTitle: "HOAs and Emotional Support Animals",
    heroSubhead: "Homeowners associations must follow fair housing rules when enforcing pet restrictions.",
    quickAnswer:
      "When an HOA controls rental or ownership rules that affect housing, the FHA generally requires it to consider reasonable accommodation requests, even if bylaws ban pets or certain breeds. HUD no longer presumes that requests for untrained ESAs are reasonable, so the outcome depends on the facts.",
    toc: [
      { id: "hoa-authority", label: "HOA authority limits" },
      { id: "requesting-accommodation", label: "Requesting accommodation" },
      { id: "if-hoa-refuses", label: "If the HOA refuses" },
    ],
    sections: [
      {
        id: "hoa-authority",
        title: "HOA Authority Limits",
        paragraphs: [
          "HOAs can enforce community rules, but they cannot use those rules to discriminate against residents with disabilities. A resident with a disability can ask for an exception to pet caps, weight limits, or breed lists, and the board should assess that request on its facts.",
          "Condo boards sometimes confuse HOA policy with landlord policy. The same reasonable-accommodation question applies to both. HUD's withdrawn guidance is no longer a basis for saying fees and restrictions never apply to an untrained ESA.",
        ],
      },
      {
        id: "requesting-accommodation",
        title: "Requesting Accommodation",
        paragraphs: [
          "Submit your request to the HOA board or management company in writing, mirroring what you would send a landlord. Include your provider letter and reference your right to reasonable accommodation.",
          "Ask for written approval to keep the animal, and ask the board to state whether any pet fees will be waived.",
        ],
      },
      {
        id: "if-hoa-refuses",
        title: "If the HOA Refuses",
        paragraphs: [
          "Document the denial and any reasons given. If the board cites policy without addressing your disability-related need, respond in writing citing the FHA and offer to provide updated documentation if needed.",
          "Escalate to HUD or TWC Civil Rights, or consult a fair housing attorney if fines or liens are threatened.",
        ],
      },
    ],
    legalCallout: {
      title: "Legal basis",
      tone: "info",
      body: "FHA applies to associations that qualify as housing providers. See 42 U.S.C. § 3604(f)(3)(B) and Texas Property Code § 301.025. HUD's May 22, 2026 memo limits which animal complaints HUD will pursue.",
    },
    faqs: [
      {
        question: "Does the HOA need to approve my ESA before my landlord?",
        answer: "If both govern your dwelling, notify each party that must enforce pet rules. Many renters only deal with the landlord, but condo owners often need HOA approval too.",
      },
      {
        question: "Can an HOA enforce its breed or weight rule against an ESA?",
        answer: "It may try. You can ask for an exception as a reasonable accommodation, and the request should be assessed on its facts. For an untrained ESA, HUD no longer presumes that exception is reasonable.",
      },
      {
        question: "What if the HOA never answers?",
        answer: "Send one dated follow-up to the association and the landlord. Ask for a written decision. Silence after a complete file is part of the record.",
      },
      {
        question: "Can the HOA charge a pet deposit to the owner?",
        answer: "It depends on the governing documents, any written approval, and the law that applies. HUD withdrew its guidance against such fees. Actual damage can still be billed.",
      },
      {
        question: "Do I have to attend an HOA hearing about my diagnosis?",
        answer: "You can ask for a written process. You do not have to present medical details to the board if a compliant letter is already in the file.",
      },
    ],
    relatedSlugs: ["breed-and-size-restrictions", "landlord-denials", "fair-housing-act"],
  },

  "breed-and-size-restrictions": {
    slug: "breed-and-size-restrictions",
    metaTitle: "Breed and Size Restrictions for ESAs | ESA Letter Texas",
    metaDescription:
      "How breed and weight limits apply to ESA requests, direct-threat objections, and handling landlord pushback.",
    heroTitle: "Breed and Size Restrictions",
    heroSubhead: "You can ask for an exception to breed lists and weight caps, but HUD no longer presumes it for untrained ESAs.",
    quickAnswer:
      "A renter with a disability can ask for an exception to breed or size limits as a reasonable accommodation. HUD's guidance that such limits do not apply to assistance animals was withdrawn, so for an untrained ESA the answer depends on the facts, the lease, and applicable law.",
    toc: [
      { id: "why-overridden", label: "Asking for an exception" },
      { id: "direct-threat", label: "Exceptions: direct threat" },
      { id: "handling-pushback", label: "Handling pushback" },
    ],
    sections: [
      {
        id: "why-overridden",
        title: "Asking for an Exception",
        paragraphs: [
          "Blanket breed bans (often aimed at pit-bull-type dogs) are policy rules, not individualized safety findings. You can ask the landlord to look at your actual animal's conduct instead.",
          "Size and weight limits serve similar pet-policy goals. If the landlord grants an exception, get it in writing with the animal and the waived limit named.",
        ],
      },
      {
        id: "direct-threat",
        title: "Exceptions: Direct Threat",
        paragraphs: [
          "Texas law does not require housing to be made available when a tenancy would be a direct threat to others or cause substantial damage to their property. Evidence about the particular animal is a stronger basis for that objection than fear of a breed.",
          "Landlords may require vaccination, licensing, or leash rules that apply equally to all residents as long as they do not frustrate the accommodation.",
        ],
      },
      {
        id: "handling-pushback",
        title: "Handling Pushback",
        paragraphs: [
          "If denied based on breed, reply in writing requesting the specific reason and asking the landlord to consider your actual animal. Do not cite HUD's 2020 notice, which has been withdrawn.",
          "Offer references, training records, or a meet-and-greet if you choose - but you are not required to prove breed innocence beyond normal pet behavior expectations.",
        ],
      },
    ],
    legalCallout: {
      title: "HUD guidance withdrawn",
      tone: "warning",
      body: "HUD's 2013 and 2020 notices said breed, size, and weight limits should not be applied to assistance animals. HUD withdrew both effective September 17, 2025. Document any breed-based denial and get advice on how current law applies.",
    },
    faqs: [
      {
        question: "Can insurance excuses deny my ESA?",
        answer:
          "A landlord may raise insurance as a concern. Ask for the insurer's position in writing and whether an exception or alternative was considered. Whether it justifies a denial depends on the facts.",
      },
      {
        question: "Can they deny my dog because of breed alone?",
        answer: "A breed label copied from a pet addendum is not a finding that this animal is a direct threat. Ask them to evaluate the animal you actually have.",
      },
      {
        question: "Do weight limits still apply?",
        answer: "They can, unless the landlord grants an exception. You can ask for one as a reasonable accommodation, but HUD no longer presumes it is reasonable for an untrained ESA.",
      },
      {
        question: "When can they refuse a specific animal?",
        answer: "Direct threat and substantial damage to others' property are recognized grounds. A landlord may also object that there is no disability-related need or that the request is not reasonable.",
      },
      {
        question: "Should I send vaccine records with the breed discussion?",
        answer: "Yes if they ask for rabies documentation that applies to dogs and cats generally. That is a health rule, not permission to demand your diagnosis.",
      },
    ],
    relatedSlugs: ["no-pet-apartments", "landlord-denials", "hoa-rules"],
  },

  "landlord-denials": {
    slug: "landlord-denials",
    metaTitle: "What to Do If a Landlord Denies Your ESA | ESA Letter Texas",
    metaDescription:
      "Valid vs invalid denial reasons, response steps, filing HUD or TWC complaints, and a sample reply template.",
    heroTitle: "What to Do If a Landlord Denies Your ESA",
    heroSubhead: "Get the reason in writing, keep clear records, and understand which options remain after HUD's May 2026 memo.",
    quickAnswer:
      "If a landlord denies your ESA, ask for the reason in writing, fix any real gap in your documentation, and keep all correspondence. You can still file with the Texas Workforce Commission or HUD, or speak with an attorney about a lawsuit. HUD is now less likely to pursue a complaint about an untrained ESA.",
    toc: [
      { id: "valid-invalid-denials", label: "Valid vs invalid denial reasons" },
      { id: "response-steps", label: "Response steps" },
      { id: "filing-complaint", label: "Filing a HUD or TWC complaint" },
      { id: "sample-response", label: "Sample response template" },
    ],
    sections: [
      {
        id: "valid-invalid-denials",
        title: "Valid vs Invalid Denial Reasons",
        paragraphs: [
          "Weak on their own: a no-pets rule cited without considering your request, or a missing registry ID. A letter from a site that never evaluated you is a real documentation problem.",
          "Potentially valid: specific animal caused damage or threats that cannot be mitigated, or documentation is clearly not from a licensed provider. Since May 2026, a landlord may also point to HUD's position that untrained ESA requests are not presumptively reasonable. That is not a rule that every request must be denied. If paperwork is the problem, ask for a chance to correct it.",
        ],
      },
      {
        id: "response-steps",
        title: "Response Steps",
        paragraphs: [
          "Reply within a few days. Restate your request, attach a compliant letter, and ask the landlord to identify the legal basis for denial in writing.",
          "Avoid emotional arguments; stick to dates, attachments, and the Fair Housing Act and Texas Property Code Chapter 301. HB 4164 does not govern housing requests. Copy any property management supervisor.",
        ],
      },
      {
        id: "filing-complaint",
        title: "Filing a HUD or TWC Complaint",
        paragraphs: [
          "HUD accepts housing discrimination complaints, generally within one year. Under its May 2026 memo it will find reasonable cause in animal cases only when the animal is individually trained. The TWC Civil Rights Division investigates complaints under the Texas Fair Housing Act, also within one year. It is not settled how Texas agencies and courts will treat untrained ESAs. A private lawsuit generally must be filed within two years.",
          "Include your lease, accommodation request, letter, denial notice, and any retaliatory threats (eviction notices, fee assessments).",
        ],
      },
      {
        id: "sample-response",
        title: "Sample Response Template",
        paragraphs: [
          "Subject: Re: Reasonable accommodation request for emotional support animal",
          "Dear [Manager], I am responding to your denial dated [date]. Under the Fair Housing Act and Texas law, I requested a reasonable accommodation for my emotional support animal related to a disability. I have attached a letter from [Provider], [license type] #[number], licensed in [state]. Please reconsider my request, or tell me in writing the specific reason for the denial and whether any alternative is available. Sincerely, [Name] [Contact]",
        ],
      },
    ],
    legalCallout: {
      title: "Enforcement",
      tone: "info",
      body: "HUD complaint portal: hud.gov/fairhousing. Texas Workforce Commission Civil Rights Division accepts housing discrimination filings. HUD's May 2026 memo limits which animal complaints it will pursue. Deadlines apply - act promptly.",
    },
    faqs: [
      {
        question: "Can I stay while a complaint is pending?",
        answer:
          "Retaliatory eviction after a good-faith accommodation request may itself violate the FHA. Seek legal advice quickly if an eviction is filed.",
      },
      {
        question: "What should a denial include?",
        answer: "A written reason. Missing paperwork, a claimed exemption, a breed ban, a refused fee waiver, and a conduct claim are different problems and need different replies.",
      },
      {
        question: "Should I send a second letter from a registry?",
        answer: "No. Replace a weak document with a real evaluation if the letter was the problem. Two purchased certificates are not stronger than one.",
      },
      {
        question: "Who do I contact in Texas?",
        answer: "HUD's fair housing office, and the Texas Workforce Commission Civil Rights Division. File while the deadline is still open, and keep your request, letter, and denial together.",
      },
      {
        question: "Can I stop paying rent to protest the denial?",
        answer: "No. Nonpayment is a lease default. A discrimination complaint is a separate track. Keep paying lawful rent while you dispute the accommodation decision.",
      },
    ],
    relatedSlugs: ["fair-housing-act", "pet-deposits-and-fees", "hb-4164-explained"],
  },

  "pet-deposits-and-fees": {
    slug: "pet-deposits-and-fees",
    metaTitle: "Pet Deposits and Fees for ESAs | ESA Letter Texas",
    metaDescription:
      "How pet rent and deposits apply to ESAs after HUD's 2026 memo, damage charges, and disputing a fee.",
    heroTitle: "Pet Deposits and Fees",
    heroSubhead: "HUD withdrew its blanket guidance against pet fees for assistance animals. Your lease and your facts now matter more.",
    quickAnswer:
      "There is no longer a blanket HUD rule against pet rent or deposits for an untrained ESA. Whether a landlord may charge them depends on your lease, applicable law, and the facts of your accommodation request. You can still ask for a fee waiver. Landlords may charge for actual damage in any case.",
    toc: [
      { id: "cannot-charge", label: "Pet rent and deposits now" },
      { id: "can-charge", label: "What can be charged (damages)" },
      { id: "recovering-fees", label: "Disputing a fee" },
    ],
    sections: [
      {
        id: "cannot-charge",
        title: "Pet Rent and Deposits Now",
        paragraphs: [
          "HUD's 2013 and 2020 notices said housing providers should not charge pet fees for assistance animals, including ESAs. Those notices were withdrawn, and HUD's May 2026 memo says providers are not expected to waive fees automatically for untrained ESAs. That does not mean every landlord may add a fee at any time.",
          "Start with the lease. Texas REALTORS® has told landlords that a lease is binding, so they may not immediately add a pet fee or deposit if the current lease says none is required. If a new lease adds pet fees, ask for a waiver as part of your accommodation request before you sign.",
        ],
      },
      {
        id: "can-charge",
        title: "What Can Be Charged (Damages)",
        paragraphs: [
          "Landlords may deduct for chew damage, stains, or other harm beyond normal wear, provided they document costs the same way as for any tenant without an ESA.",
          "If you are billed a general 'deep clean' surcharge, ask which lease term allows it and whether it reflects actual damage.",
        ],
      },
      {
        id: "recovering-fees",
        title: "Disputing a Fee",
        paragraphs: [
          "If a fee conflicts with your lease or a written approval, request a refund in writing and quote that document. If fees were taken from your deposit, dispute itemized deductions in writing within any lease deadline.",
          "Preserve lease addenda and payment records. If the landlord refuses, a fair housing organization or attorney can tell you whether a state complaint, small claims, or another route fits.",
        ],
      },
    ],
    legalCallout: {
      title: "Where the law stands",
      tone: "info",
      body: "The reasonable-accommodation rule in 42 U.S.C. § 3604(f)(3)(B) and Texas Property Code § 301.025(c)(2) is unchanged and does not mention pet fees. HUD's earlier guidance on fees was withdrawn effective September 17, 2025.",
    },
    faqs: [
      {
        question: "Can they charge a one-time sanitation fee?",
        answer: "It depends on your lease and the facts of your request. Ask which lease term allows the fee, and ask for it to be waived as part of your accommodation if you need that.",
      },
      {
        question: "What fees should come off after approval?",
        answer: "Only those the landlord agrees to waive or the law requires in your situation. Ask the approval email to name each charge, such as pet rent, a pet deposit, or a one-time fee, and say whether it stops.",
      },
      {
        question: "Can they keep my pet deposit from before the letter?",
        answer: "You can ask in writing for it to be returned once an accommodation is approved, but a refund is not automatic. Check the lease and the approval. Keep the ledger and the approval together.",
      },
      {
        question: "Are monthly 'animal amenity' fees allowed?",
        answer: "Treat it like any other pet fee: check the lease, and ask whether it is waived under your accommodation. A fee for actual damage is different.",
      },
      {
        question: "Who pays if the animal ruins the carpet?",
        answer: "You do, if the damage is beyond ordinary wear. Photograph the unit at move-in so a later deduction can be compared with a real invoice.",
      },
    ],
    relatedSlugs: ["no-pet-apartments", "landlord-denials", "moving-with-an-esa"],
  },

  "moving-with-an-esa": {
    slug: "moving-with-an-esa",
    metaTitle: "Moving With an ESA in Texas | ESA Letter Texas",
    metaDescription:
      "Transferring ESA housing rights, new lease paperwork, and a timing checklist for Texas moves.",
    heroTitle: "Moving With an ESA",
    heroSubhead: "Each new landlord makes a new decision - plan paperwork before boxes ship.",
    quickAnswer:
      "When you move, submit a new reasonable accommodation request and current ESA letter to the next landlord before move-in. An earlier approval does not carry over, and approval is not guaranteed, so get a written decision before you commit.",
    toc: [
      { id: "transferring-rights", label: "Transferring rights" },
      { id: "new-lease-paperwork", label: "New lease paperwork" },
      { id: "timing-checklist", label: "Timing checklist" },
    ],
    sections: [
      {
        id: "transferring-rights",
        title: "Transferring Rights",
        paragraphs: [
          "There is no ESA 'registration' that transfers automatically. Each housing provider evaluates its own accommodation request.",
          "Your existing letter remains valid if dated within the last year and the provider relationship is current. Renew before a move if it is close to expiring.",
        ],
      },
      {
        id: "new-lease-paperwork",
        title: "New Lease Paperwork",
        paragraphs: [
          "Send the letter and request to leasing staff, not just the showing agent. Ask for written confirmation of which pet restrictions and fees, if any, are waived.",
          "Review the lease for hidden pet addenda and ask for conflicting language to be changed before signing.",
        ],
      },
      {
        id: "timing-checklist",
        title: "Timing Checklist",
        paragraphs: [
          "4–6 weeks out: confirm letter date and schedule renewal if needed. 2–3 weeks out: submit accommodation request with application. Move-in week: keep copies in your phone and email.",
          "Update microchip and city license addresses if your municipality requires them for all dogs and cats.",
        ],
      },
    ],
    legalCallout: {
      title: "Planning note",
      tone: "info",
      body: "Interstate moves may involve different state licensing questions for your provider. A Texas-licensed evaluator simplifies Texas rentals.",
    },
    faqs: [
      {
        question: "Do I need a new letter for every apartment?",
        answer: "You need a new accommodation request each time, but you can reuse the same letter if it is still valid and accurate.",
      },
      {
        question: "Does my old approval transfer to the new building?",
        answer: "No. Each housing provider makes its own decision. Carry the current letter and send a new written request.",
      },
      {
        question: "When should I renew before a move?",
        answer: "If the letter is older than about a year, renew before you tour. A stale PDF is a common reason Texas applications stall.",
      },
      {
        question: "Do I tell the new HOA and the new landlord?",
        answer: "Yes, if both can enforce a pet rule. Say in each email that the other party received the same letter.",
      },
      {
        question: "Can my roommate keep the animal using my letter after I move out?",
        answer: "No. Your letter documents your disability-related need. It does not transfer to the next tenant.",
      },
    ],
    relatedSlugs: ["no-pet-apartments", "college-dorm-esa", "pet-deposits-and-fees"],
  },

  "college-dorm-esa": {
    slug: "college-dorm-esa",
    metaTitle: "ESAs in College Dorms | ESA Letter Texas",
    metaDescription:
      "University housing under the FHA, accommodation request steps, and notes for major Texas universities.",
    heroTitle: "ESAs in College Dorms",
    heroSubhead: "On-campus housing must consider ESA requests like other covered dwellings.",
    quickAnswer:
      "University-owned dorms and apartments are generally covered by the Fair Housing Act. Students with disability-related need and provider documentation should use the school's disability services process to request ESA accommodation.",
    toc: [
      { id: "university-housing-fha", label: "University housing under the FHA" },
      { id: "request-process", label: "Request process" },
      { id: "major-tx-universities", label: "Major Texas universities" },
    ],
    sections: [
      {
        id: "university-housing-fha",
        title: "University Housing Under the FHA",
        paragraphs: [
          "On-campus residence halls have been treated as dwellings subject to reasonable accommodation duties. Schools that receive federal funds also have duties under Section 504, which HUD's May 2026 memo does not address. Roommate assignments and shared spaces are handled through the school's process, not by ignoring the request.",
          "Off-campus private apartments leased directly from a landlord follow the same FHA rules as any rental.",
        ],
      },
      {
        id: "request-process",
        title: "Request Process",
        paragraphs: [
          "Contact disability services early - ideally after admission and before housing assignments lock. Provide your provider letter and complete any housing forms the school requires.",
          "Schools may consider roommates' allergies in balancing accommodations, and should discuss options with you before deciding.",
        ],
      },
      {
        id: "major-tx-universities",
        title: "Major Texas Universities",
        paragraphs: [
          "Large public universities - including UT Austin, Texas A&M, Texas State, University of Houston, and Texas Tech - maintain disability services offices with published assistance-animal policies. Always use the official portal for your campus.",
          "Policies change each academic year; verify deadlines for housing appeals and documentation updates.",
        ],
      },
    ],
    legalCallout: {
      title: "Campus policies",
      tone: "info",
      body: "School-specific rules must still comply with the FHA. If a school denies without a clear process, outside complaint options may apply in addition to internal appeals.",
    },
    faqs: [
      {
        question: "Can a dorm ban all animals including ESAs?",
        answer: "A blanket rule does not remove the school's duty to consider accommodation requests. Ask disability services how it reviews ESAs now, because policies may change after HUD's 2026 memo.",
      },
      {
        question: "Is a private apartment near campus the same as a dorm?",
        answer: "No. Use the university housing process for a residence hall. Use a written request to the landlord for a private lease, if that housing is covered by the FHA.",
      },
      {
        question: "Does a dorm approval work in class?",
        answer: "Not by itself. Classrooms are generally a service-animal question. Tell the disability office if you need the animal outside the residence hall.",
      },
      {
        question: "When should I apply for campus housing?",
        answer: "As early as the housing office allows. August inboxes are full, and a registry PDF will not hold a room while a real letter is missing.",
      },
      {
        question: "Can a roommate agreement override the university's approval?",
        answer: "A roommate's preference does not cancel a housing provider's fair housing duty. Allergies and care still need a practical conversation before you share a room.",
      },
    ],
    relatedSlugs: ["fair-housing-act", "no-pet-apartments", "moving-with-an-esa"],
  },

  "fake-registries-warning": {
    slug: "fake-registries-warning",
    metaTitle: "Why ESA Registries Aren't Valid | ESA Letter Texas",
    metaDescription:
      "How ESA registry sites mislead Texas renters, what documentation is actually required, and how to verify a legitimate provider.",
    heroTitle: "Why ESA Registries Aren't Valid",
    heroSubhead: "Certificates and ID cards from registry websites are not proof of housing rights.",
    quickAnswer:
      "No federal or Texas housing law recognizes online ESA registries, ID cards, or vests as proof of status. Landlords need a letter from a licensed healthcare provider who has evaluated you - not a paid registry entry.",
    toc: [
      { id: "scam-warning", label: "Scam warning" },
      { id: "how-registries-mislead", label: "How registries mislead" },
      { id: "what-is-required", label: "What is actually required" },
      { id: "verify-provider", label: "How to verify a provider" },
    ],
    tocImage: { src: "/images/hd/doc-sign.jpg", alt: "ESA registry scam warning" },
    sections: [
      {
        id: "scam-warning",
        title: "Scam Warning",
        paragraphs: [
          "Registry sites often mimic government portals. They sell lists, certificates, and gear that imply legal status without a clinical evaluation.",
          "Using fraudulent documentation can destroy credibility with legitimate landlords.",
        ],
      },
      {
        id: "how-registries-mislead",
        title: "How Registries Mislead",
        paragraphs: [
          "They claim 'registration' satisfies landlords or airlines. In housing, only reliable provider letters matter. In public places, ESAs have no ADA access rights regardless of registry.",
          "Some sites also sell instant letters from unnamed clinicians - another red flag for property managers trained on HB 4164.",
        ],
      },
      {
        id: "what-is-required",
        title: "What Is Actually Required",
        paragraphs: [
          "A letter on professional letterhead from a licensed mental health professional or physician who has assessed you, with license details, date, and signature.",
          "See our requirements guide for the full checklist landlords expect in Texas.",
        ],
      },
      {
        id: "verify-provider",
        title: "How to Verify a Provider",
        paragraphs: [
          "Look up the license on the Texas behavioral health or medical board website. Confirm the name on the letter matches an active license.",
          "Avoid any service that guarantees approval, skips an interview, or bundles a registry ID as proof.",
        ],
      },
    ],
    legalCallout: {
      title: "Scam alert",
      tone: "danger",
      body: "Registry certificates are not recognized under the FHA or Texas HB 4164. Paying for a registry does not create housing rights and may expose you to fraud penalties if misrepresented to a landlord.",
    },
    faqs: [
      {
        question: "My landlord asked for registry proof - what do I send?",
        answer: "Explain that no government registry exists, send your provider letter, and offer license verification instead.",
      },
      {
        question: "Is there a government ESA database?",
        answer: "No. HUD, the State of Texas, and counties do not enroll emotional support animals in a way that creates housing rights.",
      },
      {
        question: "What if I already paid for a certificate?",
        answer: "Stop submitting it as a clinical letter. Ask the seller for a refund if they promised government recognition, and book an evaluation that is allowed to say no.",
      },
      {
        question: "How do I check that a provider is real?",
        answer: "Look up the name and license number on the relevant Texas board site before you pay. If the site hides the clinician until checkout, walk away.",
      },
      {
        question: "Does a lifetime laminate satisfy HB 4164?",
        answer: "No. The statute is concerned with fraudulent documentation. A card that never came from a licensed evaluation is what leasing offices are trained to reject.",
      },
    ],
    relatedSlugs: ["hb-4164-explained", "landlord-denials", "fair-housing-act"],
  },
};

export function getRightsCluster(slug: string): RightsCluster | undefined {
  return RIGHTS_CLUSTERS[slug as RightsClusterSlug];
}
