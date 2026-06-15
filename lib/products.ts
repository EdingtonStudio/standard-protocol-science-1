// Placeholder catalog for Standard Protocol Sciences.
// Pricing is illustrative, benchmarked against research-peptide market value.
// All copy follows brand voice: sparse, technical, no human-use claims.

export type Variant = {
  id: string;
  label: string; // e.g. "10 MG"
  price: number; // USD
  marketPrice: number; // typical market reference for the "below market" claim
  inStock: boolean;
};

export type SpecRow = { label: string; value: string };

export type Product = {
  slug: string;
  protocol: string; // "PROTOCOL 157"
  batch: string; // "BATCH 012"
  compound: string; // "BPC-157"
  name: string; // display name
  tagline: string;
  summary: string;
  image: string;
  imageFit: "contain" | "cover"; // contain for cut-out products, cover for scenes
  gallery: string[];
  defaultVariantId: string;
  variants: Variant[];
  specs: SpecRow[];
  documentation: string[];
};

export const products: Product[] = [
  {
    slug: "bpc-157",
    protocol: "PROTOCOL 157",
    batch: "BATCH 012",
    compound: "BPC-157",
    name: "BPC-157",
    tagline: "What discipline looks like in a vial.",
    summary:
      "A pentadecapeptide reference compound, lyophilized and sealed under protocol. Formulated to exacting research standards — no guesswork, no variance.",
    image: "/products/protocol-157-duo.png",
    imageFit: "contain",
    gallery: ["/products/bpc-157.png", "/products/bpc-157-alt.png"],
    defaultVariantId: "bpc-10",
    variants: [
      { id: "bpc-5", label: "5 MG", price: 42, marketPrice: 79, inStock: true },
      { id: "bpc-10", label: "10 MG", price: 72, marketPrice: 139, inStock: true },
      { id: "bpc-20", label: "20 MG", price: 128, marketPrice: 245, inStock: false },
    ],
    specs: [
      { label: "COMPOUND", value: "BPC-157" },
      { label: "SEQUENCE", value: "Pentadecapeptide (15 AA)" },
      { label: "PURITY", value: "≥ 99% (HPLC verified)" },
      { label: "FORM", value: "Lyophilized powder" },
      { label: "PROTOCOL", value: "157" },
      { label: "BATCH", value: "012" },
      { label: "STORAGE", value: "Store at −20°C, desiccated" },
      { label: "CLASSIFICATION", value: "Research use only" },
    ],
    documentation: [
      "Certificate of Analysis (HPLC + MS)",
      "Batch 012 purity report",
      "Handling & reconstitution protocol",
    ],
  },
  {
    slug: "tb-500",
    protocol: "PROTOCOL 500",
    batch: "BATCH 009",
    compound: "TB-500",
    name: "TB-500",
    tagline: "Tested to measure. Delivered to standard.",
    summary:
      "A synthetic fragment reference compound, sealed and batch-verified under protocol. The compound is the protocol.",
    image: "/products/lineup.png",
    imageFit: "cover",
    gallery: ["/products/lineup.png"],
    defaultVariantId: "tb-10",
    variants: [
      { id: "tb-5", label: "5 MG", price: 54, marketPrice: 99, inStock: true },
      { id: "tb-10", label: "10 MG", price: 94, marketPrice: 179, inStock: true },
    ],
    specs: [
      { label: "COMPOUND", value: "TB-500" },
      { label: "SEQUENCE", value: "Thymosin β4 fragment" },
      { label: "PURITY", value: "≥ 99% (HPLC verified)" },
      { label: "FORM", value: "Lyophilized powder" },
      { label: "PROTOCOL", value: "500" },
      { label: "BATCH", value: "009" },
      { label: "STORAGE", value: "Store at −20°C, desiccated" },
      { label: "CLASSIFICATION", value: "Research use only" },
    ],
    documentation: [
      "Certificate of Analysis (HPLC + MS)",
      "Batch 009 purity report",
      "Handling & reconstitution protocol",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatUSD(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
}

export const COMPLIANCE_WARNING =
  "All compounds sold by Standard Protocol Sciences are intended for research use only. Not for human consumption. For use by trained researchers in controlled laboratory settings only. Keep out of reach of children.";
