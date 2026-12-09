import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Order History",
};

export default function OrdersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-5xl w-full px-6 py-16 lg:px-10">
        <div className="border-b border-[#C6A15B]/20 pb-8 mb-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
            Acquisitions
          </p>
          <h1 className="font-serif text-4xl font-light text-[#FDFBF7]">
            Order History
          </h1>
        </div>

        <div className="bg-[#171717] border border-[#C6A15B]/20 p-10 text-center space-y-4">
          <p className="font-serif text-2xl text-[#FDFBF7]">
            Sign in to view your verified order history.
          </p>
          <p className="text-sm text-[#F7F3EB]/70 max-w-md mx-auto">
            Once we connect your Supabase database in Phase 4 &amp; 5, all
            completed orders, invoices, and GIA certificates will appear here.
          </p>
          <Link
            href="/shop"
            className="inline-block mt-4 bg-[#C6A15B] text-[#0B0B0B] px-7 py-3 text-xs uppercase tracking-[0.22em] font-medium"
          >
            Explore Jewellery
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

