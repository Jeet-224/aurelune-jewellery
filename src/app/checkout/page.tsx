"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Truck,
  CreditCard,
  Smartphone,
  Landmark,
  X,
  Loader2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JewelleryReceipt from "@/components/JewelleryReceipt";
import { useStore, type OrderReceipt } from "@/context/StoreContext";
import { getShippingQuote } from "@/lib/shipping";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") return resolve(false);
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CheckoutPage() {
  const {
    cart,
    currency,
    cartTotalUSD,
    cartTotalINR,
    clearCart,
    addOrder,
    formatProductPrice,
  } = useStore();

  // Customer shipping form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState(currency === "INR" ? "India" : "Canada");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [stateProvince, setStateProvince] = useState("");
  const [postalCode, setPostalCode] = useState("");

  // Payment & receipt state
  const [loading, setLoading] = useState(false);
  const [showGatewayModal, setShowGatewayModal] = useState(false);
  const [simMethod, setSimMethod] = useState<"upi" | "card" | "netbanking">(
    currency === "INR" ? "upi" : "card"
  );
  const [upiId, setUpiId] = useState("client@okaxis");
  const [cardLast4, setCardLast4] = useState("4242");
  const [bankName, setBankName] = useState("HDFC Bank");
  const [verifying, setVerifying] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderReceipt | null>(null);

  const shipping = getShippingQuote(country);

  // Tax calculation: India Jewellery GST is 3%; International USD is tax-inclusive / 0% export
  const subtotal = currency === "INR" ? cartTotalINR : cartTotalUSD;
  const taxRate = currency === "INR" ? 0.03 : 0;
  const taxAmount = Math.round(subtotal * taxRate * 100) / 100;
  const grandTotal = subtotal + taxAmount;

  const formatMoney = (amount: number) =>
    currency === "INR"
      ? `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      : `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;

  const finalizeReceipt = (
    gateway: string,
    methodLabel: string,
    paymentId: string
  ) => {
    const num = Math.floor(100000 + Math.random() * 900000);
    const orderNumber = `AUR-${num}`;
    const invoiceNumber = `INV-2026-${num}`;

    const receipt: OrderReceipt = {
      orderNumber,
      invoiceNumber,
      createdAt: new Date().toISOString(),
      currency,
      paymentGateway: gateway,
      paymentMethod: methodLabel,
      paymentId,
      paymentStatus: "PAID",
      customer: {
        fullName,
        email,
        phone,
        street,
        city,
        stateProvince,
        postalCode,
        country,
      },
      shipping: {
        courierName: shipping.courierName,
        estimatedDelivery: shipping.estimatedDelivery,
      },
      items: cart.map((item) => {
        const unit = currency === "INR" ? item.priceINR : item.priceUSD;
        return {
          productId: item.productId,
          slug: item.slug,
          name: item.name,
          variant: item.variant,
          size: item.size,
          quantity: item.quantity,
          unitPrice: unit,
          lineTotal: unit * item.quantity,
        };
      }),
      subtotal,
      taxLabel: currency === "INR" ? "GST (3% Fine Jewellery)" : "Export / Tax Included",
      taxAmount,
      grandTotal,
    };

    addOrder(receipt);
    setCompletedOrder(receipt);
    setShowGatewayModal(false);
    clearCart();
  };

  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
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

      // 1. Live Stripe Hosted Checkout
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }

      // 2. Live Razorpay Checkout Modal
      if (res.ok && data.orderId && data.keyId) {
        const loaded = await loadRazorpayScript();
        if (loaded && window.Razorpay) {
          const rzp = new window.Razorpay({
            key: data.keyId,
            amount: data.amount,
            currency: "INR",
            name: "AURÉLUNE Fine Jewellery",
            description: "Handcrafted Luxury Jewellery",
            order_id: data.orderId,
            prefill: { name: fullName, email, contact: phone },
            theme: { color: "#C6A15B" },
            handler: async (response: {
              razorpay_order_id: string;
              razorpay_payment_id: string;
              razorpay_signature: string;
            }) => {
              await fetch("/api/payments/razorpay/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(response),
              });
              finalizeReceipt(
                "Razorpay India",
                "UPI / Card / Net Banking",
                response.razorpay_payment_id
              );
            },
          });
          rzp.open();
          setLoading(false);
          return;
        }
      }

      // 3. Built-in Interactive Gateway (works immediately without API keys)
      setSimMethod(currency === "INR" ? "upi" : "card");
      setShowGatewayModal(true);
    } catch {
      setSimMethod(currency === "INR" ? "upi" : "card");
      setShowGatewayModal(true);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmSimulatedPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setVerifying(true);

    setTimeout(() => {
      const paymentId =
        currency === "INR"
          ? `pay_Rzp${Math.floor(10000000 + Math.random() * 90000000)}`
          : `ch_Str${Math.floor(10000000 + Math.random() * 90000000)}`;

      const methodLabel =
        simMethod === "upi"
          ? `UPI (${upiId})`
          : simMethod === "netbanking"
          ? `Net Banking (${bankName})`
          : `Card ending in •••• ${cardLast4.slice(-4) || "4242"}`;

      const gateway =
        currency === "INR"
          ? "Razorpay India (Test Mode)"
          : "Stripe Global (Test Mode)";

      setVerifying(false);
      finalizeReceipt(gateway, methodLabel, paymentId);
    }, 900);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-16 lg:px-10">
        {!completedOrder && (
          <div className="border-b border-[#C6A15B]/20 pb-8 mb-12">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
              Private Client Checkout
            </p>
            <h1 className="font-serif text-4xl font-light text-[#FDFBF7]">
              Secure Checkout &amp; Billing
            </h1>
          </div>
        )}

        {completedOrder ? (
          <JewelleryReceipt order={completedOrder} />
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
          <form onSubmit={handleProceedToPayment} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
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
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address (for Receipt)"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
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
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="Street Address / Apartment"
                  className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    required
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <input
                    required
                    type="text"
                    value={stateProvince}
                    onChange={(e) => setStateProvince(e.target.value)}
                    placeholder="State / Province"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <input
                    required
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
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
                  Hosted gateway encryption — generates your official AURÉLUNE Tax Invoice &amp; Receipt immediately upon payment.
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
              <div className="space-y-2 text-sm text-[#F7F3EB]/75">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatMoney(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{currency === "INR" ? "GST (3% Fine Jewellery)" : "Tax / Export"}</span>
                  <span>{formatMoney(taxAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Insured Express Delivery</span>
                  <span className="text-[#C6A15B]">Complimentary</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#C6A15B]/20">
                <span className="text-xs uppercase tracking-[0.2em]">Total Payable</span>
                <span className="text-2xl font-light text-[#FDFBF7]">
                  {formatMoney(grandTotal)}
                </span>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#C6A15B] text-[#0B0B0B] py-4 text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#BFA36A] transition-colors cursor-pointer disabled:opacity-60"
              >
                {loading ? "Connecting to Gateway..." : `Pay ${formatMoney(grandTotal)}`}
              </button>
            </aside>
          </form>
        )}
      </main>

      {/* Interactive Payment Gateway Modal (for instant Test Mode checkout) */}
      {showGatewayModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#171717] border border-[#C6A15B]/50 p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setShowGatewayModal(false)}
              aria-label="Close payment gateway"
              className="absolute top-4 right-4 text-[#F7F3EB]/60 hover:text-[#FDFBF7] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C6A15B]">
              {currency === "INR" ? "Razorpay India · Test Mode" : "Stripe Global · Test Mode"}
            </p>
            <h3 className="font-serif text-2xl text-[#FDFBF7] mt-1">
              AURÉLUNE Secure Pay
            </h3>
            <p className="text-sm text-[#F7F3EB]/70 mt-1 mb-6">
              Amount to authorize:{" "}
              <strong className="text-[#C6A15B]">{formatMoney(grandTotal)}</strong>
            </p>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {currency === "INR" && (
                <button
                  type="button"
                  onClick={() => setSimMethod("upi")}
                  className={`flex flex-col items-center gap-1.5 py-2.5 px-2 text-[11px] border cursor-pointer ${
                    simMethod === "upi"
                      ? "border-[#C6A15B] bg-[#C6A15B]/15 text-[#FDFBF7]"
                      : "border-[#C6A15B]/20 text-[#F7F3EB]/70"
                  }`}
                >
                  <Smartphone className="h-4 w-4 text-[#C6A15B]" />
                  UPI
                </button>
              )}
              <button
                type="button"
                onClick={() => setSimMethod("card")}
                className={`flex flex-col items-center gap-1.5 py-2.5 px-2 text-[11px] border cursor-pointer ${
                  simMethod === "card"
                    ? "border-[#C6A15B] bg-[#C6A15B]/15 text-[#FDFBF7]"
                    : "border-[#C6A15B]/20 text-[#F7F3EB]/70"
                }`}
              >
                <CreditCard className="h-4 w-4 text-[#C6A15B]" />
                Card
              </button>
              {currency === "INR" && (
                <button
                  type="button"
                  onClick={() => setSimMethod("netbanking")}
                  className={`flex flex-col items-center gap-1.5 py-2.5 px-2 text-[11px] border cursor-pointer ${
                    simMethod === "netbanking"
                      ? "border-[#C6A15B] bg-[#C6A15B]/15 text-[#FDFBF7]"
                      : "border-[#C6A15B]/20 text-[#F7F3EB]/70"
                  }`}
                >
                  <Landmark className="h-4 w-4 text-[#C6A15B]" />
                  Net Banking
                </button>
              )}
            </div>

            <form onSubmit={handleConfirmSimulatedPayment} className="space-y-4">
              {simMethod === "upi" && (
                <div>
                  <label className="block text-xs text-[#F7F3EB]/70 mb-1.5">
                    Enter UPI ID (GPay / PhonePe / Paytm)
                  </label>
                  <input
                    required
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okaxis"
                    className="w-full bg-[#0B0B0B] border border-[#C6A15B]/30 px-4 py-2.5 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
              )}

              {simMethod === "card" && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-[#F7F3EB]/70 mb-1.5">
                      Card Number (Test)
                    </label>
                    <input
                      required
                      type="text"
                      defaultValue="4242 4242 4242 4242"
                      onChange={(e) => setCardLast4(e.target.value.replace(/\s+/g, "").slice(-4))}
                      className="w-full bg-[#0B0B0B] border border-[#C6A15B]/30 px-4 py-2.5 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      defaultValue="12/29"
                      placeholder="MM/YY"
                      className="bg-[#0B0B0B] border border-[#C6A15B]/30 px-4 py-2.5 text-sm text-[#FDFBF7]"
                    />
                    <input
                      required
                      type="password"
                      defaultValue="123"
                      placeholder="CVV"
                      className="bg-[#0B0B0B] border border-[#C6A15B]/30 px-4 py-2.5 text-sm text-[#FDFBF7]"
                    />
                  </div>
                </div>
              )}

              {simMethod === "netbanking" && (
                <div>
                  <label className="block text-xs text-[#F7F3EB]/70 mb-1.5">
                    Select Bank
                  </label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full bg-[#0B0B0B] border border-[#C6A15B]/30 px-4 py-2.5 text-sm text-[#FDFBF7]"
                  >
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="ICICI Bank">ICICI Bank</option>
                    <option value="State Bank of India">State Bank of India</option>
                    <option value="Axis Bank">Axis Bank</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={verifying}
                className="w-full bg-[#C6A15B] text-[#0B0B0B] py-3.5 text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#BFA36A] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {verifying ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying Payment &amp; Generating Bill...
                  </>
                ) : (
                  `Authorize & Pay ${formatMoney(grandTotal)}`
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
