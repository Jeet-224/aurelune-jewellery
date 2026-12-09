import { PRODUCTS, type CurrencyCode } from "@/data/catalogue";

export interface CheckoutLineInput {
  productId: string;
  quantity: number;
}

export interface ShippingQuote {
  courierName: string;
  deliveryChargeUSD: number;
  deliveryChargeINR: number;
  estimatedDelivery: string;
}

export function getShippingQuote(country: string): ShippingQuote {
  const normalized = country.trim().toLowerCase();
  if (normalized === "canada" || normalized === "united states") {
    return {
      courierName: "FedEx Priority Insured",
      deliveryChargeUSD: 0,
      deliveryChargeINR: 0,
      estimatedDelivery: "2–4 business days",
    };
  }
  if (normalized === "india") {
    return {
      courierName: "DHL Express / Sequel Insured Vault",
      deliveryChargeUSD: 0,
      deliveryChargeINR: 0,
      estimatedDelivery: "5–7 business days",
    };
  }
  return {
    courierName: "DHL Express Worldwide Insured",
    deliveryChargeUSD: 0,
    deliveryChargeINR: 0,
    estimatedDelivery: "5–8 business days",
  };
}

/**
 * Computes the authoritative order total on the server from our catalogue,
 * preventing any client-side price tampering.
 */
export function calculateServerOrderTotal(
  items: CheckoutLineInput[],
  currency: CurrencyCode
) {
  let totalUSD = 0;
  let totalINR = 0;
  const resolvedItems: {
    productId: string;
    name: string;
    quantity: number;
    unitPrice: number;
  }[] = [];

  for (const item of items) {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    const qty = Math.max(1, Math.min(20, Math.floor(Number(item.quantity) || 1)));
    if (!product) continue;

    totalUSD += product.priceUSD * qty;
    totalINR += product.priceINR * qty;
    resolvedItems.push({
      productId: product.id,
      name: product.name,
      quantity: qty,
      unitPrice: currency === "INR" ? product.priceINR : product.priceUSD,
    });
  }

  return { totalUSD, totalINR, resolvedItems };
}

