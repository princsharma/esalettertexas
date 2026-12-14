/** Client quotes and the rating shown beside them. Product schema uses the same values. */
export type ReviewItem = {
  author: string;
  location: string;
  quote: string;
  badge: string;
  avatar: string;
  avatarAlt: string;
  /** Stars shown on each review card. */
  ratingValue: number;
};

export const CLIENT_RATING = {
  ratingValue: 4.9,
  bestRating: 5,
  worstRating: 1,
  /** Printed next to the average as "7,564+ ESA Evaluations Conducted". */
  ratingCount: 7564,
} as const;

export const REVIEWS: readonly ReviewItem[] = [
  {
    author: "Hannah M.",
    location: "Austin, TX · Dog ESA",
    quote:
      "My landlord needed clear Texas Fair Housing documentation within days of lease renewal. My clinician reviewed my intake thoroughly and sent a properly signed letter the next afternoon.",
    badge: "24–48hr Delivery",
    avatar: "/images/hd/dog-portrait.jpg",
    avatarAlt: "Happy emotional support dog in Austin, Texas",
    ratingValue: 5,
  },
  {
    author: "David R.",
    location: "Houston, TX · Cat ESA",
    quote:
      "I appreciated speaking with an actual licensed Texas therapist instead of an instant bot. The letter included every required license detail my Houston property manager asked to verify.",
    badge: "Fair Housing Aligned",
    avatar: "/images/hd/cat-hug.jpg",
    avatarAlt: "Resident holding an emotional support cat in Houston",
    ratingValue: 5,
  },
  {
    author: "Sofia G.",
    location: "Dallas, TX · Two-Pet Household",
    quote:
      "Everything stayed private and HIPAA-protected from start to finish. Moving into my Dallas apartment went smoothly without unexpected monthly pet rent fees.",
    badge: "HIPAA Confidential",
    avatar: "/images/cozy_living_room_pets.webp",
    avatarAlt: "Pets relaxing indoors in a Dallas apartment",
    ratingValue: 5,
  },
  {
    author: "Trevor W.",
    location: "San Antonio, TX · Annual Renewal",
    quote:
      "Needed an updated evaluation before signing a new lease in San Antonio. Quick questionnaire, straightforward one-time pricing, and no surprise recurring charges.",
    badge: "One-Time Fee",
    avatar: "/images/residential_lease_keys.webp",
    avatarAlt: "Residential lease agreement and apartment keys",
    ratingValue: 5,
  },
  {
    author: "Priya N.",
    location: "Fort Worth, TX · Cat ESA",
    quote:
      "My HOA requested additional verification details for my indoor cat. Support helped coordinate confirmation quickly and answered all my HB 4164 questions clearly.",
    badge: "Landlord Support",
    avatar: "/images/hd/cat-bandana.jpg",
    avatarAlt: "Indoor emotional support cat wearing a bandana",
    ratingValue: 5,
  },
  {
    author: "Caleb H.",
    location: "El Paso, TX · Dog ESA",
    quote:
      "Warm, respectful clinical process from intake to final PDF. Having a real Texas mental health professional review my history gave me real peace of mind.",
    badge: "Licensed TX Clinician",
    avatar: "/images/hd/cat-ginger.jpg",
    avatarAlt: "Ginger emotional support cat at home in Texas",
    ratingValue: 5,
  },
] as const;
