"use client";

import React from "react";
import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStore } from "@/context/StoreContext";

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-5xl w-full px-6 py-16 lg:px-10">
        <div className="border-b border-[#C6A15B]/20 pb-8 mb-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
            Acquisitions &amp; Invoices
          </p>
          <h1 className="font-serif text-4xl font-light text-[#FDFBF7]">
            Order History
          </h1>
        </div>

        {orders.length === 0 ? (
          <div className="bg-[#171717] border border-[#C6A15B]/20 p-10 text-center space-y-4">
            <p className="font-serif text-2xl text-[#FDFBF7]">
              No completed orders yet.
            </p>
            <p className="text-sm text-[#F7F3EB]/70 max-w-md mx-auto">
              Once you complete a purchase, your verified order and printable
              jewellery tax invoice will appear right here.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-4 bg-[#C6A15B] text-[#0B0B0B] px-7 py-3 text-xs uppercase tracking-[0.22em] font-medium"
            >
              Explore Jewellery
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.orderNumber}
                className="bg-[#171717] border border-[#C6A15B]/25 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-xl text-[#FDFBF7]">
                      {order.orderNumber}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] bg-[#C6A15B]/15 text-[#C6A15B] border border-[#C6A15B]/40 px-2.5 py-0.5">
                      {order.paymentStatus}
                    </span>
                  </div>
                  <p className="text-xs text-[#F7F3EB]/65">
                    Invoice: {order.invoiceNumber} · {order.paymentGateway} ({order.paymentMethod})
                  </p>
                  <p className="text-xs text-[#F7F3EB]/65">
                    {order.items.map((i) => `${i.name} × ${i.quantity}`).join(", ")}
                  </p>
                </div>

                <div className="flex items-center gap-5">
                  <p className="text-base font-medium text-[#FDFBF7]">
                    {order.currency === "INR"
                      ? `₹${order.grandTotal.toLocaleString("en-IN")}`
                      : `$${order.grandTotal.toLocaleString("en-US")} USD`}
                  </p>
                  <Link
                    href={`/receipt/${order.orderNumber}`}
                    className="inline-flex items-center gap-2 bg-[#C6A15B] text-[#0B0B0B] px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#BFA36A] transition-colors"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    View Bill
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
