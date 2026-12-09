"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    setResult(
      `Order ${orderId.trim().toUpperCase()}: Hand-inspection complete at our Ontario Atelier — Prepared for Insured Courier Dispatch.`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-3xl w-full px-6 py-20 lg:px-10">
        <div className="text-center mb-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
            Insured Courier Concierge
          </p>
          <h1 className="font-serif text-4xl font-light text-[#FDFBF7]">
            Track Your Order
          </h1>
        </div>

        <form
          onSubmit={handleTrack}
          className="bg-[#171717] border border-[#C6A15B]/25 p-8 flex flex-col sm:flex-row gap-3"
        >
          <input
            required
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Enter Order Reference (e.g., AUR-104820)"
            className="flex-1 bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
          />
          <button
            type="submit"
            className="bg-[#C6A15B] text-[#0B0B0B] px-8 py-3 text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#BFA36A] transition-colors cursor-pointer"
          >
            Track
          </button>
        </form>

        {result && (
          <div className="mt-6 bg-[#171717] border border-[#C6A15B] p-6 text-sm text-[#F7F3EB]">
            {result}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

