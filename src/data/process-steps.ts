export type ProcessStep = { title: string; description: string; image?: string };

/**
 * High-resolution local process step photography (>= 1100px).
 */
export const DEFAULT_PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Take the Assessment",
    description:
      "Answer a short, confidential questionnaire about how your pet supports your mental health.",
    image: "/images/cozy_living_room_pets.webp",
  },
  {
    title: "Therapist Review",
    description:
      "A licensed Texas mental health professional reviews your assessment 1-on-1.",
    image: "/images/hd/doc-sign.jpg",
  },
  {
    title: "Receive Your Letter",
    description: "Get your signed, legitimate ESA letter by email, ready to use for housing.",
    image: "/images/residential_lease_keys.webp",
  },
];
