"use client";

import React from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/catalogue";
import { useStore } from "@/context/StoreContext";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-16 lg:px-10">
        <div className="border-b border-[#C6A15B]/20 pb-8 mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
            Saved Creations
          </p>
          <h1 className="font-serif text-4xl font-light text-[#FDFBF7]">
            Your Wishlist
          </h1>
        </div>

        {savedProducts.length === 0 ? (
          <div className="border border-[#C6A15B]/20 bg-[#171717] p-14 text-center max-w-2xl mx-auto">
            <Heart className="h-10 w-10 text-[#C6A15B] mx-auto mb-4 stroke-[1.25]" />
            <h2 className="font-serif text-2xl text-[#FDFBF7]">
              No pieces saved yet.
            </h2>
            <p className="mt-2 text-sm text-[#F7F3EB]/70">
              Tap the heart icon on any AURÉLUNE creation to curate your personal wishlist.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-2 bg-[#C6A15B] text-[#0B0B0B] px-8 py-3.5 text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#BFA36A] transition-colors"
            >
              Browse Jewellery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="dark" />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

