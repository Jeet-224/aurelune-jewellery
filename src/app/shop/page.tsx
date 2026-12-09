import React, { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShopClient from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop Fine Jewellery",
  description:
    "Explore AURÉLUNE 18k solid gold rings, diamond necklaces, earrings, bracelets, and bridal collections.",
};

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-6 py-24 text-center text-xs uppercase tracking-[0.25em] text-[#C6A15B]">
              Loading AURÉLUNE Collection...
            </div>
          }
        >
          <ShopClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

