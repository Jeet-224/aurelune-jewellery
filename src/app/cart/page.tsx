"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStore } from "@/context/StoreContext";

export default function CartPage() {
  const {
    cart,
    currency,
    removeFromCart,
    updateCartQuantity,
    cartTotalUSD,
    cartTotalINR,
    formatProductPrice,
  } = useStore();

  const totalFormatted =
    currency === "INR"
      ? `₹${cartTotalINR.toLocaleString("en-IN")}`
      : `$${cartTotalUSD.toLocaleString("en-US")} USD`;

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-16 lg:px-10">
        <div className="border-b border-[#C6A15B]/20 pb-8 mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
            Your Selection
          </p>
          <h1 className="font-serif text-4xl font-light text-[#FDFBF7]">
            Shopping Bag
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="border border-[#C6A15B]/20 bg-[#171717] p-14 text-center max-w-2xl mx-auto">
            <ShoppingBag className="h-10 w-10 text-[#C6A15B] mx-auto mb-4 stroke-[1.25]" />
            <h2 className="font-serif text-2xl text-[#FDFBF7]">
              Your shopping bag is currently empty.
            </h2>
            <p className="mt-2 text-sm text-[#F7F3EB]/70">
              Explore our signature 18k gold and diamond creations handcrafted in Ontario.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-2 bg-[#C6A15B] text-[#0B0B0B] px-8 py-3.5 text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#BFA36A] transition-colors"
            >
              Explore Collection <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-6">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.variant}`}
                  className="flex flex-col sm:flex-row gap-6 bg-[#171717] border border-[#C6A15B]/20 p-5"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative h-36 w-28 shrink-0 overflow-hidden border border-[#C6A15B]/15"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-serif text-xl text-[#FDFBF7] hover:text-[#C6A15B]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#F7F3EB]/65 mt-1">
                          {item.variant} · Size {item.size}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-[#FDFBF7]">
                        {formatProductPrice({
                          priceUSD: item.priceUSD * item.quantity,
                          priceINR: item.priceINR * item.quantity,
                        })}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center border border-[#C6A15B]/30 bg-[#0B0B0B]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.size,
                              item.variant,
                              item.quantity - 1
                            )
                          }
                          aria-label="Decrease quantity"
                          className="p-2 text-[#F7F3EB] hover:text-[#C6A15B] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-3 text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.size,
                              item.variant,
                              item.quantity + 1
                            )
                          }
                          aria-label="Increase quantity"
                          className="p-2 text-[#F7F3EB] hover:text-[#C6A15B] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.size, item.variant)
                        }
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#F7F3EB]/60 hover:text-[#C6A15B] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-[#171717] border border-[#C6A15B]/25 p-8 h-fit">
              <h2 className="font-serif text-2xl text-[#FDFBF7] pb-4 border-b border-[#C6A15B]/20">
                Order Summary
              </h2>
              <div className="space-y-3 py-5 text-sm border-b border-[#C6A15B]/20">
                <div className="flex justify-between text-[#F7F3EB]/75">
                  <span>Subtotal</span>
                  <span>{totalFormatted}</span>
                </div>
                <div className="flex justify-between text-[#F7F3EB]/75">
                  <span>Insured Courier</span>
                  <span className="text-[#C6A15B]">Complimentary</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline py-5">
                <span className="text-xs uppercase tracking-[0.2em] text-[#F7F3EB]/75">
                  Estimated Total
                </span>
                <span className="text-xl font-medium text-[#FDFBF7]">
                  {totalFormatted}
                </span>
              </div>

              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#C6A15B] text-[#0B0B0B] py-4 text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#BFA36A] transition-colors"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-[11px] text-[#F7F3EB]/55 text-center">
                {currency === "INR"
                  ? "Razorpay UPI, Cards & Net Banking supported at checkout."
                  : "International Cards & Express Checkout supported."}
              </p>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

