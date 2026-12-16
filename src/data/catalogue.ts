import manifest from "./drive-manifest.json";

export type CurrencyCode = "USD" | "INR";

export type ProductCategory =
  | "Rings"
  | "Necklaces"
  | "Bracelets"
  | "Pendants"
  | "Anklets";

export interface Product {
  id: string;
  code: string;
  slug: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  priceUSD: number;
  priceINR: number;
  image: string;
  gallery: string[];
  videos: string[];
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
  "Pendants",
  "Necklaces",
  "Bracelets",
  "Rings",
  "Anklets",
  "New Arrivals",
  "Bestsellers",
] as const;

export const FEATURED_COLLECTIONS: CollectionItem[] = [
  {
    title: "Pendants",
    slug: "Pendants",
    caption: "Personalized initial medallions, pearls & bespoke tags",
    image: "/products/p3/img-1.jpg",
  },
  {
    title: "Necklaces",
    slug: "Necklaces",
    caption: "Morse code chains, pavé mama & custom name silhouettes",
    image: "/products/p15/img-1.jpeg",
  },
  {
    title: "Bracelets",
    slug: "Bracelets",
    caption: "Box-chain morse code, charm & birthstone wristwear",
    image: "/products/p1/img-1.jpg",
  },
  {
    title: "Rings",
    slug: "Rings",
    caption: "Sculpted adjustable bands crafted for everyday luxury",
    image: "/products/p31/img-1.jpg",
  },
];

interface ManifestEntry {
  code: string;
  rawName: string;
  images: string[];
  videos: string[];
}

function toTitleCase(str: string): string {
  const minor = new Set(["with", "and", "for", "of", "the"]);
  return str
    .split(/\s+/)
    .map((word, idx) => {
      const lower = word.toLowerCase();
      if (idx > 0 && minor.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

function inferCategory(rawName: string): ProductCategory {
  const n = rawName.toLowerCase();
  if (n.includes("ring")) return "Rings";
  if (n.includes("anklet")) return "Anklets";
  if (n.includes("bracelet")) return "Bracelets";
  if (n.includes("necklace")) return "Necklaces";
  return "Pendants";
}

function inferPricing(category: ProductCategory, index: number): { usd: number; inr: number } {
  const baseUSD: Record<ProductCategory, number> = {
    Pendants: 95,
    Necklaces: 115,
    Bracelets: 88,
    Rings: 79,
    Anklets: 85,
  };
  const usd = baseUSD[category] + (index % 5) * 12;
  const inr = Math.round((usd * 84) / 100) * 100 - 1; // clean ₹ pricing like ₹7,999
  return { usd, inr };
}

function inferSizes(category: ProductCategory): string[] {
  if (category === "Rings") return ["Adjustable (US 5–9)"];
  if (category === "Bracelets") return ["6.5 in", "7.0 in", "7.5 in"];
  if (category === "Anklets") return ["9.0 in", "10.0 in"];
  return ["16 in", "18 in", "20 in"];
}

const BESTSELLER_CODES = new Set(["P1", "P2", "P3", "P10", "P13", "P15", "P18", "P31"]);
const NEW_ARRIVAL_CODES = new Set(["P3", "P5", "P6", "P10", "P19", "P25", "P29", "P30"]);

export const PRODUCTS: Product[] = (manifest as ManifestEntry[]).map((entry, idx) => {
  const name = toTitleCase(entry.rawName);
  const category = inferCategory(entry.rawName);
  const { usd, inr } = inferPricing(category, idx);
  const slug = `${entry.code.toLowerCase()}-${entry.rawName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;

  return {
    id: entry.code.toLowerCase(),
    code: entry.code,
    slug,
    name,
    subtitle: `18k Gold Vermeil & 925 Sterling Silver · ${entry.code}`,
    category,
    priceUSD: usd,
    priceINR: inr,
    image: entry.images[0] || "/products/p1/img-1.jpg",
    gallery: entry.images,
    videos: entry.videos,
    metal: "18k Gold Vermeil / 925 Sterling Silver",
    material: "Hand-Finished Precious Alloy · Tarnish-Resistant",
    sizes: inferSizes(category),
    variants: ["18k Champagne Gold", "925 Sterling Silver", "18k Rose Gold"],
    stock: 8 + (idx % 7),
    isBestseller: BESTSELLER_CODES.has(entry.code),
    isNewArrival: NEW_ARRIVAL_CODES.has(entry.code),
    description: `Crafted for AURÉLUNE, the ${name} pairs minimalist luxury proportions with bespoke personalization. Hand-finished in small batches and presented in our signature matte-black velvet box.`,
    specifications: [
      { label: "Design Code", value: entry.code },
      { label: "Category", value: category },
      { label: "Metal Finish", value: "18k Gold Vermeil / 925 Sterling Silver" },
      { label: "Craftsmanship", value: "Hand-Finished · Hypoallergenic & Nickel-Free" },
    ],
  };
});

export const TESTIMONIALS = [
  {
    quote:
      "The craftsmanship on my personalized pendant rivals the heritage houses—yet the personal service from AURÉLUNE made it unforgettable.",
    author: "Camille Laurent",
    location: "Toronto, Ontario",
  },
  {
    quote:
      "Every detail, from the matte-black presentation box to the weight of the morse code bracelet, feels quietly extraordinary.",
    author: "Meera Nair",
    location: "Mumbai & Ottawa",
  },
  {
    quote:
      "I commissioned a custom birthstone necklace for our anniversary and received updates at every stage. Timeless design with genuine soul.",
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
