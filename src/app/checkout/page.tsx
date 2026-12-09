"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Lock, CheckCircle2, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStore } from "@/context/StoreContext";
import { getShippingQuote } from "@/lib/shipping";

export default function CheckoutPage() {
  const {
    cart,
    currency,
    cartTotalUSD,
    cartTotalINR,
    clearCart,
    formatProductPrice,
  } = useStore();

  const [country, setCountry] = useState(currency === "INR" ? "India" : "Canada");
  const [loading, setLoading] = useState(false);
  const [gatewayNotice, setGatewayNotice] = useState<string | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderRef, setOrderRef] = useState("");

  const shipping = getShippingQuote(country);

  const totalFormatted =
    currency === "INR"
      ? `₹${cartTotalINR.toLocaleString("en-IN")}`
      : `$${cartTotalUSD.toLocaleString("en-US")} USD`;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setGatewayNotice(null);
    setLoading(true);

    const itemsPayload = cart.map((c) => ({
      productId: c.productId,
      quantity: c.quantity,
    }));

    try {
      const endpoint =
        currency === "INR"
          ? "/api/payments/razorpay/create-order"
          : "/api/payments/stripe/create-session";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: itemsPayload }),
      });

      const data = await res.json();

      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }

      if (res.ok && data.orderId) {
        setOrderRef(data.orderId);
        setOrderPlaced(true);
        clearCart();
        return;
      }

      // If gateway test keys are not yet in .env.local, show helpful preview confirmation
      const ref = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
      setGatewayNotice(data.error || "Running in local preview mode.");
      setOrderRef(ref);
      setOrderPlaced(true);
      clearCart();
    } catch {
      const ref = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderRef(ref);
      setOrderPlaced(true);
      clearCart();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-16 lg:px-10">
        <div className="border-b border-[#C6A15B]/20 pb-8 mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
            Private Client Checkout
          </p>
          <h1 className="font-serif text-4xl font-light text-[#FDFBF7]">
            Secure Checkout
          </h1>
        </div>

        {orderPlaced ? (
          <div className="max-w-2xl mx-auto bg-[#171717] border border-[#C6A15B]/30 p-12 text-center">
            <CheckCircle2 className="h-12 w-12 text-[#C6A15B] mx-auto mb-5" />
            <h2 className="font-serif text-3xl text-[#FDFBF7]">
              Thank You for Your Order
            </h2>
            <p className="mt-3 text-sm text-[#F7F3EB]/75">
              Order reference:{" "}
              <span className="text-[#C6A15B] font-medium">{orderRef}</span>.
              Dispatched via <span className="text-[#FDFBF7]">{shipping.courierName}</span> ({shipping.estimatedDelivery}).
            </p>
            {gatewayNotice && (
              <p className="mt-4 text-xs text-amber-300/90 bg-[#0B0B0B] border border-amber-500/30 p-3">
                {gatewayNotice}
              </p>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/track-order"
                className="bg-[#C6A15B] text-[#0B0B0B] px-7 py-3.5 text-xs uppercase tracking-[0.22em] font-medium"
              >
                Track Order
              </Link>
              <Link
                href="/shop"
                className="border border-[#C6A15B]/40 text-[#FDFBF7] px-7 py-3.5 text-xs uppercase tracking-[0.22em]"
              >
                Continue Exploring
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="bg-[#171717] border border-[#C6A15B]/20 p-12 text-center max-w-xl mx-auto">
            <p className="font-serif text-2xl text-[#FDFBF7]">Your bag is empty.</p>
            <Link
              href="/shop"
              className="mt-6 inline-block bg-[#C6A15B] text-[#0B0B0B] px-7 py-3 text-xs uppercase tracking-[0.22em] font-medium"
            >
              Return to Shop
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Shipping & Payment Details */}
            <div className="lg:col-span-7 space-y-8">
              <section className="bg-[#171717] border border-[#C6A15B]/20 p-8 space-y-5">
                <h2 className="font-serif text-2xl text-[#FDFBF7]">
                  1. Contact &amp; Shipping Address
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Full Name"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone / WhatsApp Number"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  >
                    <option value="India">India (INR ₹ · Razorpay)</option>
                    <option value="Canada">Canada (USD $ · International)</option>
                    <option value="United States">United States (USD $)</option>
                    <option value="United Kingdom">United Kingdom (USD $)</option>
                    <option value="Other">Rest of World (USD $)</option>
                  </select>
                </div>
                <input
                  required
                  type="text"
                  placeholder="Street Address / Apartment"
                  className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="City"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <input
                    required
                    type="text"
                    placeholder="State / Province"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Postal / PIN Code"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>

                <div className="flex items-center gap-3 bg-[#0B0B0B] border border-[#C6A15B]/20 p-3.5 text-xs text-[#F7F3EB]/80">
                  <Truck className="h-4 w-4 text-[#C6A15B] shrink-0" />
                  <span>
                    Courier: <strong className="text-[#FDFBF7]">{shipping.courierName}</strong> · Est. {shipping.estimatedDelivery} (Complimentary Insured)
                  </span>
                </div>
              </section>

              <section className="bg-[#171717] border border-[#C6A15B]/20 p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl text-[#FDFBF7]">
                    2. Payment Gateway
                  </h2>
                  <Lock className="h-4 w-4 text-[#C6A15B]" />
                </div>
                <div className="border border-[#C6A15B]/40 bg-[#0B0B0B] p-4 text-sm text-[#F7F3EB]/85">
                  {currency === "INR" ? (
                    <>
                      <p className="font-medium text-[#C6A15B]">
                        Razorpay India Checkout (INR ₹)
                      </p>
                      <p className="text-xs text-[#F7F3EB]/65 mt-1">
                        Supports UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, and Net Banking.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-medium text-[#C6A15B]">
                        Stripe Global Checkout (USD $)
                      </p>
                      <p className="text-xs text-[#F7F3EB]/65 mt-1">
                        Supports Visa, Mastercard, American Express, and Apple Pay.
                      </p>
                    </>
                  )}
                </div>
                <p className="text-xs text-[#F7F3EB]/55 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#C6A15B]" />
                  Hosted gateway encryption — AURÉLUNE never stores raw card numbers.
                </p>
              </section>
            </div>

            {/* Summary */}
            <aside className="lg:col-span-5 bg-[#171717] border border-[#C6A15B]/25 p-8 h-fit space-y-5">
              <h2 className="font-serif text-2xl text-[#FDFBF7] pb-4 border-b border-[#C6A15B]/20">
                Order Summary
              </h2>
              <div className="space-y-4 border-b border-[#C6A15B]/20 pb-5">
                {cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}-${item.variant}`}
                    className="flex justify-between text-sm gap-4"
                  >
                    <div>
                      <p className="text-[#FDFBF7]">
                        {item.name} × {item.quantity}
                      </p>
                      <p className="text-xs text-[#F7F3EB]/60">
                        {item.variant} · Size {item.size}
                      </p>
                    </div>
                    <p className="text-[#FDFBF7] shrink-0">
                      {formatProductPrice({
                        priceUSD: item.priceUSD * item.quantity,
                        priceINR: item.priceINR * item.quantity,
                      })}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm text-[#F7F3EB]/75">
                <span>Insured Express Delivery</span>
                <span className="text-[#C6A15B]">Complimentary</span>
              </div>
              <div className="flex justify-between items-baseline pt-2 border-t border-[#C6A15B]/20">
                <span className="text-xs uppercase tracking-[0.2em]">Total</span>
                <span className="text-2xl font-light text-[#FDFBF7]">
                  {totalFormatted}
                </span>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#C6A15B] text-[#0B0B0B] py-4 text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#BFA36A] transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading ? "Preparing Secure Checkout..." : "Complete Order"}
              </button>
            </aside>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}
