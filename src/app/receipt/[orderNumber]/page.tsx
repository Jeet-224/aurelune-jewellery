"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JewelleryReceipt from "@/components/JewelleryReceipt";
import { useStore } from "@/context/StoreContext";

function ReceiptContent() {
  const params = useParams<{ orderNumber: string }>();
  const { getOrderByNumber } = useStore();
  const order = getOrderByNumber(params.orderNumber);

  if (!order) {
    return (
      <div className="bg-[#171717] border border-[#C6A15B]/20 p-12 text-center space-y-4">
        <h1 className="font-serif text-3xl text-[#FDFBF7]">
          Receipt Not Found
        </h1>
        <p className="text-sm text-[#F7F3EB]/70">
          We could not locate invoice{" "}
          <span className="text-[#C6A15B]">{params.orderNumber}</span> in this
          browser session.
        </p>
        <Link
          href="/orders"
          className="inline-block bg-[#C6A15B] text-[#0B0B0B] px-7 py-3 text-xs uppercase tracking-[0.22em] font-medium"
        >
          View Order History
        </Link>
      </div>
    );
  }

  return <JewelleryReceipt order={order} />;
}

export default function ReceiptPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-5xl w-full px-6 py-14 lg:px-10">
        <Suspense
          fallback={
            <div className="py-20 text-center text-xs uppercase tracking-[0.25em] text-[#C6A15B]">
              Loading Jewellery Tax Invoice...
            </div>
          }
        >
          <ReceiptContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
