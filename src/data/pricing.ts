/** Shared pricing for M13 UI and Product schema on `/cost/`. */
export const ESA_LETTER_OFFER = {
  name: "ESA Letter Assessment",
  price: 99,
  priceCurrency: "USD",
  priceDisplay: "$99",
  billingNote: "one-time",
} as const;

export const ESA_RENEWAL_OFFER = {
  name: "Annual ESA Letter Renewal",
  price: 79,
  priceCurrency: "USD",
  priceDisplay: "$79",
  billingNote: "annual renewal",
} as const;
