"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { CurrencyCode, Product } from "@/data/catalogue";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  priceUSD: number;
  priceINR: number;
  size: string;
  variant: string;
  quantity: number;
}

export interface OrderReceiptItem {
  productId: string;
  slug: string;
  name: string;
  variant: string;
  size: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface OrderReceipt {
  orderNumber: string;
  invoiceNumber: string;
  createdAt: string;
  currency: CurrencyCode;
  paymentGateway: string;
  paymentMethod: string;
  paymentId: string;
  paymentStatus: "PAID";
  customer: {
    fullName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    stateProvince: string;
    postalCode: string;
    country: string;
  };
  shipping: {
    courierName: string;
    estimatedDelivery: string;
  };
  items: OrderReceiptItem[];
  subtotal: number;
  taxLabel: string;
  taxAmount: number;
  grandTotal: number;
}

interface StoreContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  cart: CartItem[];
  wishlist: string[];
  orders: OrderReceipt[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string, variant: string) => void;
  updateCartQuantity: (
    productId: string,
    size: string,
    variant: string,
    quantity: number
  ) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  addOrder: (order: OrderReceipt) => void;
  getOrderByNumber: (orderNumber: string) => OrderReceipt | undefined;
  cartCount: number;
  cartTotalUSD: number;
  cartTotalINR: number;
  formatProductPrice: (p: Pick<Product, "priceUSD" | "priceINR">) => string;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderReceipt[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate saved cart, wishlist, orders, and region-aware currency on client mount
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedCurrency = localStorage.getItem("aurelune_currency") as CurrencyCode | null;
        if (savedCurrency === "INR" || savedCurrency === "USD") {
          setCurrencyState(savedCurrency);
        } else {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
          const lang = navigator.language || "";
          if (tz.includes("Kolkata") || tz.includes("Calcutta") || lang.endsWith("-IN")) {
            setCurrencyState("INR");
          }
        }

        const savedCart = localStorage.getItem("aurelune_cart");
        if (savedCart) setCart(JSON.parse(savedCart));

        const savedWishlist = localStorage.getItem("aurelune_wishlist");
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

        const savedOrders = localStorage.getItem("aurelune_orders");
        if (savedOrders) setOrders(JSON.parse(savedOrders));
      } catch {
        // Ignore storage errors in restricted environments
      } finally {
        setHydrated(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("aurelune_currency", currency);
      localStorage.setItem("aurelune_cart", JSON.stringify(cart));
      localStorage.setItem("aurelune_wishlist", JSON.stringify(wishlist));
      localStorage.setItem("aurelune_orders", JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [currency, cart, wishlist, orders, hydrated]);

  const setCurrency = (code: CurrencyCode) => setCurrencyState(code);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) =>
          c.productId === item.productId &&
          c.size === item.size &&
          c.variant === item.variant
      );
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + item.quantity };
        return copy;
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (productId: string, size: string, variant: string) => {
    setCart((prev) =>
      prev.filter(
        (c) => !(c.productId === productId && c.size === size && c.variant === variant)
      )
    );
  };

  const updateCartQuantity = (
    productId: string,
    size: string,
    variant: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, variant);
      return;
    }
    setCart((prev) =>
      prev.map((c) =>
        c.productId === productId && c.size === size && c.variant === variant
          ? { ...c, quantity }
          : c
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const addOrder = (order: OrderReceipt) => {
    setOrders((prev) => [order, ...prev]);
  };

  const getOrderByNumber = (orderNumber: string) =>
    orders.find((o) => o.orderNumber === orderNumber);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalUSD = cart.reduce((sum, item) => sum + item.priceUSD * item.quantity, 0);
  const cartTotalINR = cart.reduce((sum, item) => sum + item.priceINR * item.quantity, 0);

  const formatProductPrice = (p: Pick<Product, "priceUSD" | "priceINR">) =>
    currency === "INR"
      ? `₹${p.priceINR.toLocaleString("en-IN")}`
      : `$${p.priceUSD.toLocaleString("en-US")} USD`;

  return (
    <StoreContext.Provider
      value={{
        currency,
        setCurrency,
        cart,
        wishlist,
        orders,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        addOrder,
        getOrderByNumber,
        cartCount,
        cartTotalUSD,
        cartTotalINR,
        formatProductPrice,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
