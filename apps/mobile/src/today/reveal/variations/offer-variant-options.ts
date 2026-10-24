export const offerVariants = [
  { id: "v1", label: "Inset list" },
  { id: "v2", label: "Two-up tiles" },
  { id: "v3", label: "Picked shelf" },
  { id: "v4", label: "Open rows" },
  { id: "v5", label: "Action dock" },
] as const;

export type OfferVariantId = (typeof offerVariants)[number]["id"];
