"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Play } from "lucide-react";
import type { Product } from "@/data/catalogue";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
  variant?: "dark" | "light";
}

export default function ProductCard({ product, variant = "dark" }: ProductCardProps) {
  const isLight = variant === "light";
  const { formatProductPrice, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col">
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden border transition-colors ${
          isLight
            ? "bg-[#FDFBF7] border-[#0B0B0B]/10 group-hover:border-[#C6A15B]"
            : "bg-[#171717] border-[#C6A15B]/15 group-hover:border-[#C6A15B]/60"
        }`}
      >
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Subtle Tag */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          {(product.isNewArrival || product.isBestseller) && (
            <span className="bg-[#0B0B0B]/85 backdrop-blur-sm px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] border border-[#C6A15B]/30">
              {product.isNewArrival ? "New Arrival" : "Bestseller"}
            </span>
          )}
          {product.videos && product.videos.length > 0 && (
            <span className="inline-flex items-center gap-1 bg-[#0B0B0B]/85 backdrop-blur-sm px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-[#FDFBF7] border border-[#C6A15B]/30">
              <Play className="h-2.5 w-2.5 fill-[#C6A15B] text-[#C6A15B]" />
              Video
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0B0B]/70 transition-colors cursor-pointer ${
            saved ? "text-[#C6A15B]" : "text-[#FDFBF7] hover:text-[#C6A15B]"
          }`}
        >
          <Heart className={`h-4 w-4 stroke-[1.5] ${saved ? "fill-[#C6A15B]" : ""}`} />
        </button>
      </div>

      <div className="pt-4 flex flex-col gap-1">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">
          {product.category}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className={`font-serif text-xl tracking-wide transition-colors ${
            isLight
              ? "text-[#0B0B0B] hover:text-[#C6A15B]"
              : "text-[#FDFBF7] hover:text-[#C6A15B]"
          }`}
        >
          {product.name}
        </Link>
        <p
          className={`text-xs ${
            isLight ? "text-[#171717]/70" : "text-[#F7F3EB]/65"
          }`}
        >
          {product.subtitle}
        </p>
        <p
          className={`mt-1 text-sm font-medium tracking-wider ${
            isLight ? "text-[#0B0B0B]" : "text-[#F7F3EB]"
          }`}
        >
          {formatProductPrice(product)}
        </p>
      </div>
    </article>
  );
}
