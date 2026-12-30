import type { FaqItem } from "@/components/sections";
import { PAGE_HERO } from "@/data/page-heroes";

export type FaqGroup = {
  id: string;
  title: string;
  items: FaqItem[];
  imageSrc: string;
  imageAlt: string;
};

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    imageSrc: PAGE_HERO.howToGet,
    imageAlt: "Starting a confidential ESA assessment online",
    items: [
      {
        question: "How long does it take to get an ESA letter?",
        answer:
          "Many clients complete the assessment in minutes. After therapist review, letters are often delivered within 24–48 hours.",
      },
      {
        question: "Is there an age requirement to apply?",
        answer: "You must be at least 18 years old to complete the assessment and receive an ESA letter.",
      },
      {
        question: "Do I have to meet a therapist in person?",
        answer:
          "No. The assessment and the licensed therapist's review happen online. You still have a real clinical evaluation, and the therapist can decide you do not qualify.",
      },
      {
        question: "What do I receive if I qualify?",
        answer:
          "A signed letter from a licensed clinician that housing providers can use to review a reasonable accommodation request. It is not a registry card, a vest, or a certification.",
      },
      {
        question: "Will the letter say I am approved before anyone talks to me?",
        answer:
          "No. A letter is issued only after an individualized evaluation. Any site that promises the letter before a clinician reviews you is not offering a clinical assessment.",
      },
      {
        question: "Is my health information kept private?",
        answer:
          "Assessments are handled as confidential health information. The housing letter confirms a disability-related need. It does not attach your therapy notes or full chart.",
      },
    ],
  },
  {
    id: "qualifying",
    title: "Qualifying & evaluation",
    imageSrc: PAGE_HERO.conditions,
    imageAlt: "Common conditions that may qualify for an emotional support animal",
    items: [
      {
        question: "What conditions qualify for an ESA in Texas?",
        answer:
          "Texas does not publish a fixed diagnosis list. A licensed clinician determines whether you have a disability-related need and whether an ESA supports your care.",
      },
      {
        question: "What pets can qualify as an ESA?",
        answer:
          "Most commonly dogs and cats, but other domesticated animals may qualify depending on your therapist's evaluation.",
      },
      {
        question: "Does a diagnosis automatically qualify me?",
        answer:
          "No. A licensed clinician looks at whether a condition substantially limits daily life and whether an emotional support animal fits your care plan. The label alone is not a yes.",
      },
      {
        question: "Can I qualify without an old diagnosis on file?",
        answer:
          "Yes. The evaluation can consider your current symptoms and functioning. Prior records can help, but they are not a coupon and they are not required for every visit.",
      },
      {
        question: "Is an ESA the same as treatment?",
        answer:
          "No. An emotional support animal can complement therapy or medication. It does not replace clinical care, and a careful therapist will say so if an animal is a poor fit.",
      },
      {
        question: "What if the therapist says I do not qualify?",
        answer:
          "That is a valid clinical outcome. You will not receive a letter. If a licensed therapist determines you do not qualify, the moneyback guarantee applies.",
      },
    ],
  },
  {
    id: "housing",
    title: "Housing & landlords",
    imageSrc: PAGE_HERO.rights,
    imageAlt: "Texas housing rights and fair housing for ESA letters",
    items: [
      {
        question: "Can my landlord deny my ESA?",
        answer:
          "Some requests can be denied. A covered landlord should consider a reasonable accommodation request on its facts, but HUD's May 2026 memo no longer presumes that requests for untrained ESAs are reasonable. A letter supports your request and does not guarantee approval.",
      },
      {
        question: "Can landlords charge pet rent for an ESA?",
        answer:
          "It depends. HUD withdrew its blanket guidance against pet fees for assistance animals. Your lease, applicable law, and the facts of your request all matter, and you can ask for a waiver.",
      },
      {
        question: "Does an ESA letter let my animal into stores and restaurants?",
        answer:
          "No. Public access rules cover task-trained service animals. An ESA letter is a housing document under the Fair Housing Act, not permission to enter businesses.",
      },
      {
        question: "Can a landlord demand my full medical records?",
        answer:
          "When your disability is not obvious, they may ask for reliable documentation of a disability-related need. A compliant letter usually meets that request. They should not require your entire chart, session notes, or a registry ID.",
      },
      {
        question: "Do I need a Texas registry or ID card?",
        answer:
          "No. Texas does not run an ESA registry that creates housing rights. Landlords look for a letter from a licensed provider, not a laminate or a vest.",
      },
      {
        question: "What if my landlord still says no?",
        answer:
          "Ask for the reason in writing. You can contact the Texas Workforce Commission Civil Rights Division or HUD, usually within one year of the act. HUD is now less likely to pursue complaints about untrained ESAs, so consider a fair housing organization or attorney too. Confirm the current deadline on the agency's site.",
      },
    ],
  },
  {
    id: "letters",
    title: "Letters & renewal",
    imageSrc: PAGE_HERO.renewal,
    imageAlt: "Receiving and renewing your ESA letter",
    items: [
      {
        question: "How long is an ESA letter valid?",
        answer: "Most letters are valid for one year. Plan to renew annually with a licensed provider.",
      },
      {
        question: "Can I renew my ESA letter each year?",
        answer: "Yes. We can remind you when it is time to renew with a current clinical evaluation.",
      },
      {
        question: "Can I reuse one letter at a new apartment?",
        answer:
          "You need a new written accommodation request for each housing provider. You can attach the same letter if it is still current and still accurate.",
      },
      {
        question: "Does the letter work for flights?",
        answer:
          "Airlines are no longer required to treat emotional support animals as service animals. Check the airline's current policy. Housing protections are separate and still depend on a valid letter.",
      },
      {
        question: "Who can write a legitimate letter?",
        answer:
          "A licensed mental health professional or physician who evaluates you. For Texas leases, a Texas license is the credential property managers can verify. The letter should show the license type, number, state, signature, and date.",
      },
      {
        question: "What makes a letter look unreliable?",
        answer:
          "Missing license details, no sign that anyone evaluated you, a guaranteed same-day download, or a registry certificate sold with the PDF. Those are the files Texas landlords are trained to question under HB 4164.",
      },
    ],
  },
];
