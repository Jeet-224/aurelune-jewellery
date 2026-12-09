export type CurrencyCode = "USD" | "INR";

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category:
    | "Rings"
    | "Necklaces"
    | "Earrings"
    | "Bracelets"
    | "Pendants"
    | "Wedding Collection"
    | "Engagement Collection";
  priceUSD: number;
  priceINR: number;
  image: string;
  gallery: string[];
  metal: string;
  material: string;
  sizes: string[];
  variants: string[];
  stock: number;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  description: string;
  specifications: { label: string; value: string }[];
}

export interface CollectionItem {
  title: string;
  slug: string;
  caption: string;
  image: string;
}

export const SHOP_CATEGORIES = [
  "All",
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
  "Pendants",
  "Wedding Collection",
  "Engagement Collection",
  "New Arrivals",
  "Bestsellers",
] as const;

export const FEATURED_COLLECTIONS: CollectionItem[] = [
  {
    title: "Rings",
    slug: "Rings",
    caption: "Architectural 18k gold & solitaire silhouettes",
    image: "/images/collection-rings.jpg",
  },
  {
    title: "Necklaces",
    slug: "Necklaces",
    caption: "Luminous chains & brilliant-cut pendants",
    image: "/images/collection-necklaces.jpg",
  },
  {
    title: "Earrings",
    slug: "Earrings",
    caption: "Sculpted drops that capture every movement",
    image: "/images/collection-earrings.jpg",
  },
  {
    title: "Bracelets",
    slug: "Bracelets",
    caption: "Refined cuffs & diamond-set wristwear",
    image: "/images/collection-bracelets.jpg",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "aur-001",
    slug: "lumiere-solitaire-ring",
    name: "Lumière Solitaire Ring",
    subtitle: "18k Champagne Gold · 1.2ct Ethically Sourced Diamond",
    category: "Engagement Collection",
    priceUSD: 3650,
    priceINR: 309000,
    image: "/images/collection-rings.jpg",
    gallery: ["/images/collection-rings.jpg", "/images/hero-jewellery.jpg"],
    metal: "18k Solid Champagne Gold",
    material: "GIA-Certified VVS1 Natural Diamond (1.20 ct)",
    sizes: ["5", "6", "7", "8", "9"],
    variants: ["18k Champagne Gold", "18k White Gold", "Platinum 950"],
    stock: 6,
    isBestseller: true,
    description:
      "Hand-forged in our Ontario atelier, the Lumière Solitaire balances a knife-edge 18k gold band with a gallery engineered to flood the centre diamond with natural light.",
    specifications: [
      { label: "Purity", value: "18k Solid Gold (750 Hallmark)" },
      { label: "Centre Stone", value: "1.20 ct Round Brilliant, F-VVS1" },
      { label: "Setting", value: "Four-Prong Cathedral Gallery" },
      { label: "Origin", value: "Handcrafted in Ontario, Canada" },
    ],
  },
  {
    id: "aur-002",
    slug: "etoile-diamond-pendant",
    name: "Étoile Diamond Pendant",
    subtitle: "18k Yellow Gold · Floating Brilliant Cut",
    category: "Necklaces",
    priceUSD: 1790,
    priceINR: 152000,
    image: "/images/collection-necklaces.jpg",
    gallery: ["/images/collection-necklaces.jpg", "/images/hero-jewellery.jpg"],
    metal: "18k Solid Yellow Gold",
    material: "0.45 ct F-VS1 Conflict-Free Diamond",
    sizes: ["16 in", "18 in", "20 in"],
    variants: ["18k Champagne Gold", "18k Rose Gold"],
    stock: 11,
    isBestseller: true,
    isNewArrival: true,
    description:
      "Suspended from a whisper-thin diamond-cut cable chain, the Étoile Pendant rests effortlessly at the collarbone with understated radiance.",
    specifications: [
      { label: "Purity", value: "18k Solid Gold (750 Hallmark)" },
      { label: "Diamond Weight", value: "0.45 ct Natural Diamond" },
      { label: "Clasp", value: "Custom Spring-Ring with Jump Rings" },
      { label: "Origin", value: "Handcrafted in Ontario, Canada" },
    ],
  },
  {
    id: "aur-003",
    slug: "celeste-drop-earrings",
    name: "Céleste Drop Earrings",
    subtitle: "18k Champagne Gold · Pavé Diamond Arc",
    category: "Earrings",
    priceUSD: 2350,
    priceINR: 199000,
    image: "/images/collection-earrings.jpg",
    gallery: ["/images/collection-earrings.jpg", "/images/hero-jewellery.jpg"],
    metal: "18k Solid Champagne Gold",
    material: "0.80 ctw Micro-Pavé Natural Diamonds",
    sizes: ["One Size"],
    variants: ["18k Champagne Gold", "18k White Gold"],
    stock: 8,
    isNewArrival: true,
    description:
      "Inspired by crescent moonlight over Lake Ontario, these articulated drops sway gently with micro-pavé diamonds set by hand under 40x magnification.",
    specifications: [
      { label: "Purity", value: "18k Solid Gold (750 Hallmark)" },
      { label: "Total Carat Weight", value: "0.80 ctw F-G VS Diamonds" },
      { label: "Drop Length", value: "28 mm" },
      { label: "Backing", value: "Secure La Poussette Lock" },
    ],
  },
  {
    id: "aur-004",
    slug: "sovereign-pave-cuff",
    name: "Sovereign Pavé Cuff",
    subtitle: "18k Matte & Mirror Gold · Sculpted Oval",
    category: "Bracelets",
    priceUSD: 3980,
    priceINR: 338000,
    image: "/images/collection-bracelets.jpg",
    gallery: ["/images/collection-bracelets.jpg", "/images/hero-jewellery.jpg"],
    metal: "18k Solid Champagne Gold",
    material: "0.65 ctw Hand-Set Pavé Diamonds",
    sizes: ["Small (15 cm)", "Medium (16.5 cm)", "Large (18 cm)"],
    variants: ["18k Champagne Gold", "18k Yellow Gold"],
    stock: 4,
    isBestseller: true,
    description:
      "A signature architectural cuff featuring a concealed precision clasp and satin-brushed interior for effortless daily wear.",
    specifications: [
      { label: "Purity", value: "18k Solid Gold (750 Hallmark)" },
      { label: "Diamond Weight", value: "0.65 ctw Natural Diamonds" },
      { label: "Hinge", value: "Concealed Twin-Lock Safety Clasp" },
      { label: "Finish", value: "Satin Brushed & Mirror Bevel" },
    ],
  },
  {
    id: "aur-005",
    slug: "croissant-pave-band",
    name: "Croissant Pavé Band",
    subtitle: "18k Champagne Gold · Half-Eternity",
    category: "Rings",
    priceUSD: 1480,
    priceINR: 125000,
    image: "/images/collection-rings.jpg",
    gallery: ["/images/collection-rings.jpg"],
    metal: "18k Solid Champagne Gold",
    material: "0.50 ctw F-G VS Diamonds",
    sizes: ["5", "6", "7", "8"],
    variants: ["18k Champagne Gold", "18k Rose Gold", "Platinum 950"],
    stock: 14,
    isNewArrival: true,
    description:
      "Designed to stack seamlessly or shine alone, this sculpted band pairs warm 18k gold with a continuous ribbon of pavé brilliance.",
    specifications: [
      { label: "Purity", value: "18k Solid Gold (750 Hallmark)" },
      { label: "Diamond Weight", value: "0.50 ctw Half-Eternity" },
      { label: "Band Width", value: "2.6 mm" },
      { label: "Profile", value: "Comfort-Fit Interior" },
    ],
  },
  {
    id: "aur-006",
    slug: "solstice-medallion-pendant",
    name: "Solstice Medallion",
    subtitle: "18k Brushed Gold · Compass Engraving",
    category: "Pendants",
    priceUSD: 1290,
    priceINR: 109000,
    image: "/images/collection-necklaces.jpg",
    gallery: ["/images/collection-necklaces.jpg"],
    metal: "18k Recycled Solid Gold",
    material: "0.12 ct Flush-Set Centre Diamond",
    sizes: ["18 in", "20 in"],
    variants: ["18k Champagne Gold"],
    stock: 9,
    isBestseller: true,
    description:
      "An heirloom-weight medallion with hand-engraved radial flutes and a single flush-set diamond at its heart.",
    specifications: [
      { label: "Purity", value: "18k Recycled Solid Gold" },
      { label: "Diameter", value: "16 mm Medallion" },
      { label: "Centre Stone", value: "0.12 ct Flush-Set Diamond" },
      { label: "Chain", value: "Included 18k Cable Chain" },
    ],
  },
  {
    id: "aur-007",
    slug: "serment-eternity-wedding-band",
    name: "Serment Eternity Wedding Band",
    subtitle: "Platinum 950 · Full-Circle Emerald Cut",
    category: "Wedding Collection",
    priceUSD: 4250,
    priceINR: 359000,
    image: "/images/hero-jewellery.jpg",
    gallery: ["/images/hero-jewellery.jpg", "/images/collection-rings.jpg"],
    metal: "Platinum 950 / 18k Champagne Gold",
    material: "2.40 ctw Emerald-Cut Natural Diamonds",
    sizes: ["5", "6", "7", "8", "9"],
    variants: ["Platinum 950", "18k Champagne Gold"],
    stock: 5,
    isNewArrival: true,
    description:
      "A continuous circle of precision-matched emerald-cut diamonds symbolizing unbroken devotion, crafted to order in Ontario.",
    specifications: [
      { label: "Metal", value: "Platinum 950 or 18k Gold" },
      { label: "Total Carat Weight", value: "2.40 ctw E-F VVS" },
      { label: "Setting", value: "Low-Profile Shared Prong" },
      { label: "Certification", value: "AURÉLUNE & GIA Dossier" },
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "The craftsmanship on my Lumière ring rivals the heritage houses of Place Vendôme—yet the personal service from the Ontario studio made it unforgettable.",
    author: "Camille Laurent",
    location: "Toronto, Ontario",
  },
  {
    quote:
      "Every detail, from the matte-black presentation box to the weight of the 18k champagne gold cuff, feels quietly extraordinary.",
    author: "Meera Nair",
    location: "Mumbai & Ottawa",
  },
  {
    quote:
      "I commissioned a custom anniversary pendant and received updates at every stage. Timeless design with genuine soul.",
    author: "Daniel & Sophia Vance",
    location: "Oakville, Ontario",
  },
];

export function formatPrice(
  product: Pick<Product, "priceUSD" | "priceINR">,
  currency: CurrencyCode
): string {
  if (currency === "INR") {
    return `₹${product.priceINR.toLocaleString("en-IN")}`;
  }
  return `$${product.priceUSD.toLocaleString("en-US")} USD`;
}

export function formatAmount(amountUSD: number, currency: CurrencyCode): string {
  if (currency === "INR") {
    const inr = Math.round(amountUSD * 84.5);
    return `₹${inr.toLocaleString("en-IN")}`;
  }
  return `$${amountUSD.toLocaleString("en-US")} USD`;
}
