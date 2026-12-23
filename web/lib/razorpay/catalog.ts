import "server-only";

export type CatalogItem = {
  name: string;
  description: string;
  /** Price in paise (₹1 = 100). The browser never sends an amount; it is always looked up here. */
  amountPaise: number;
  currency: "INR";
  /** Only bookable while test keys are in use. */
  testOnly?: boolean;
};

/**
 * Server-side price list for everything that can be paid online. The 14 Razorpay pages add their
 * services here as they are migrated (Phase 3/4); the offers sub-app keeps its own catalog until Phase 5.
 */
export const catalog: Record<string, CatalogItem> = {
  "phase1-test": {
    name: "ORIGENNT test payment",
    description: "₹1 test order used to check the Razorpay flow on localhost",
    amountPaise: 100,
    currency: "INR",
    testOnly: true,
  },
};
