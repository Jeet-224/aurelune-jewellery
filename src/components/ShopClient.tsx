"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, SHOP_CATEGORIES } from "@/data/catalogue";
import { useStore } from "@/context/StoreContext";

export default function ShopClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const { currency } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceTier, setPriceTier] = useState<"all" | "under2k" | "2kto3500" | "over3500">("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedCategory === "New Arrivals" && !p.isNewArrival) return false;
      if (selectedCategory === "Bestsellers" && !p.isBestseller) return false;
      if (
        selectedCategory !== "All" &&
        selectedCategory !== "New Arrivals" &&
        selectedCategory !== "Bestsellers" &&
        p.category !== selectedCategory
      ) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${p.name} ${p.subtitle} ${p.metal} ${p.material} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (priceTier === "under2k" && p.priceUSD >= 2000) return false;
      if (priceTier === "2kto3500" && (p.priceUSD < 2000 || p.priceUSD > 3500)) return false;
      if (priceTier === "over3500" && p.priceUSD <= 3500) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.priceUSD - b.priceUSD;
      if (sortBy === "price-desc") return b.priceUSD - a.priceUSD;
      return 0;
    });
  }, [selectedCategory, searchQuery, priceTier, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      {/* Header */}
      <div className="border-b border-[#C6A15B]/20 pb-10 mb-10">
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
          AURÉLUNE Fine Jewellery
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#FDFBF7]">
          {selectedCategory === "All" ? "The Complete Collection" : selectedCategory}
        </h1>
        <p className="mt-3 text-sm text-[#F7F3EB]/70 max-w-2xl">
          Every piece is forged in 18k solid gold or Platinum 950 in our Ontario
          atelier. Displaying prices in{" "}
          <span className="text-[#C6A15B]">
            {currency === "INR" ? "Indian Rupees (INR ₹)" : "US Dollars (USD $)"}
          </span>
          .
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2.5 mb-8">
        {SHOP_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                active
                  ? "bg-[#C6A15B] text-[#0B0B0B] border-[#C6A15B] font-medium"
                  : "bg-[#171717] text-[#F7F3EB]/80 border-[#C6A15B]/20 hover:border-[#C6A15B]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Search, Price & Sort Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-12 bg-[#171717] p-4 border border-[#C6A15B]/15">
        <div className="md:col-span-5 relative">
          <Search className="h-4 w-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by piece, metal, or diamond..."
            aria-label="Search products"
            className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 pl-10 pr-4 py-2.5 text-sm text-[#FDFBF7] placeholder:text-[#F7F3EB]/45 focus:outline-none focus:border-[#C6A15B]"
          />
        </div>

        <div className="md:col-span-4 flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#C6A15B] shrink-0" />
          <select
            value={priceTier}
            onChange={(e) =>
              setPriceTier(e.target.value as "all" | "under2k" | "2kto3500" | "over3500")
            }
            aria-label="Filter by price"
            className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 px-3 py-2.5 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
          >
            <option value="all">All Price Tiers</option>
            <option value="under2k">
              {currency === "INR" ? "Under ₹1,70,000" : "Under $2,000 USD"}
            </option>
            <option value="2kto3500">
              {currency === "INR" ? "₹1,70,000 – ₹3,00,000" : "$2,000 – $3,500 USD"}
            </option>
            <option value="over3500">
              {currency === "INR" ? "Above ₹3,00,000" : "Above $3,500 USD"}
            </option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
            }
            aria-label="Sort products"
            className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 px-3 py-2.5 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs uppercase tracking-[0.2em] text-[#F7F3EB]/60 mb-6">
        Showing {filteredProducts.length}{" "}
        {filteredProducts.length === 1 ? "creation" : "creations"}
      </p>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="dark" />
          ))}
        </div>
      ) : (
        <div className="border border-[#C6A15B]/20 bg-[#171717] p-14 text-center">
          <p className="font-serif text-2xl text-[#FDFBF7]">
            No pieces matched your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
              setPriceTier("all");
            }}
            className="mt-6 bg-[#C6A15B] text-[#0B0B0B] px-6 py-3 text-xs uppercase tracking-[0.22em] font-medium cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}

