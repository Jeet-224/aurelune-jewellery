"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Minus,
  Plus,
  Check,
  Play,
} from "lucide-react";
import type { Product } from "@/data/catalogue";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, formatProductPrice } = useStore();

  type MediaItem = { type: "image" | "video"; src: string };
  const mediaItems: MediaItem[] = [
    ...product.gallery.map((src) => ({ type: "image" as const, src })),
    ...product.videos.map((src) => ({ type: "video" as const, src })),
  ];

  const [activeMedia, setActiveMedia] = useState<MediaItem>(
    mediaItems[0] || { type: "image", src: product.image }
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "One Size");
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants[0] || product.metal
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      priceUSD: product.priceUSD,
      priceINR: product.priceINR,
      size: selectedSize,
      variant: selectedVariant,
      quantity,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      priceUSD: product.priceUSD,
      priceINR: product.priceINR,
      size: selectedSize,
      variant: selectedVariant,
      quantity,
    });
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      {/* Breadcrumb */}
      <nav className="text-xs uppercase tracking-[0.2em] text-[#F7F3EB]/55 mb-10 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-[#C6A15B]">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-[#C6A15B]">Shop</Link>
        <span>/</span>
        <span className="text-[#C6A15B]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Photo & Video Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#171717] border border-[#C6A15B]/20">
            {activeMedia.type === "video" ? (
              <video
                key={activeMedia.src}
                src={activeMedia.src}
                controls
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <Image
                src={activeMedia.src}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            )}
          </div>

          {mediaItems.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
              {mediaItems.map((media, i) => {
                const isActive = activeMedia.src === media.src;
                return (
                  <button
                    key={`${media.src}-${i}`}
                    type="button"
                    onClick={() => setActiveMedia(media)}
                    className={`relative aspect-square overflow-hidden border transition-colors cursor-pointer bg-[#171717] ${
                      isActive
                        ? "border-[#C6A15B]"
                        : "border-[#C6A15B]/20 opacity-70 hover:opacity-100"
                    }`}
                  >
                    {media.type === "video" ? (
                      <div className="h-full w-full flex flex-col items-center justify-center gap-1 bg-[#171717] text-[#C6A15B]">
                        <Play className="h-5 w-5 fill-[#C6A15B]" />
                        <span className="text-[9px] uppercase tracking-[0.18em]">Film</span>
                      </div>
                    ) : (
                      <Image
                        src={media.src}
                        alt={`${product.name} view ${i + 1}`}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Product Info & Actions */}
        <div className="lg:col-span-5 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">
            {product.category} · {product.code}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#FDFBF7] mt-2">
            {product.name}
          </h1>
          <p className="text-sm text-[#F7F3EB]/70 mt-1">{product.subtitle}</p>

          <div className="mt-6 pb-6 border-b border-[#C6A15B]/20 flex items-baseline justify-between">
            <p className="text-2xl font-light tracking-wider text-[#FDFBF7]">
              {formatProductPrice(product)}
            </p>
            <span className="text-xs uppercase tracking-[0.18em] text-[#C6A15B]">
              {product.stock > 0 ? `In Stock (${product.stock} available)` : "Made to Order"}
            </span>
          </div>

          <p className="mt-6 text-sm text-[#F7F3EB]/80 leading-relaxed">
            {product.description}
          </p>

          {/* Metal Variant Selector */}
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#F7F3EB]/70 mb-3">
              Metal Finish: <span className="text-[#FDFBF7]">{selectedVariant}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.variants.map((variant) => (
                <button
                  key={variant}
                  type="button"
                  onClick={() => setSelectedVariant(variant)}
                  className={`px-4 py-2 text-xs border transition-colors cursor-pointer ${
                    selectedVariant === variant
                      ? "border-[#C6A15B] bg-[#C6A15B]/15 text-[#FDFBF7]"
                      : "border-[#C6A15B]/25 text-[#F7F3EB]/70 hover:border-[#C6A15B]"
                  }`}
                >
                  {variant}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#F7F3EB]/70 mb-3">
              Size: <span className="text-[#FDFBF7]">{selectedSize}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[48px] px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                    selectedSize === size
                      ? "border-[#C6A15B] bg-[#C6A15B] text-[#0B0B0B] font-medium"
                      : "border-[#C6A15B]/25 text-[#F7F3EB]/80 hover:border-[#C6A15B]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Buttons */}
          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-[#C6A15B]/30 bg-[#171717]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 text-[#F7F3EB] hover:text-[#C6A15B] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-4 text-sm">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock || 5, q + 1))}
                  aria-label="Increase quantity"
                  className="p-3 text-[#F7F3EB] hover:text-[#C6A15B] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 bg-[#C6A15B] text-[#0B0B0B] py-3.5 px-6 text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#BFA36A] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" /> Added to Bag
                  </>
                ) : (
                  "Add to Shopping Bag"
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`p-3.5 border transition-colors cursor-pointer ${
                  wishlisted
                    ? "border-[#C6A15B] text-[#C6A15B]"
                    : "border-[#C6A15B]/30 text-[#FDFBF7] hover:border-[#C6A15B]"
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-[#C6A15B]" : ""}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full border border-[#C6A15B] text-[#FDFBF7] py-3.5 px-6 text-xs uppercase tracking-[0.24em] hover:bg-[#C6A15B]/10 transition-colors cursor-pointer"
            >
              Buy Now — Express Checkout
            </button>
          </div>

          {/* Specifications */}
          <div className="mt-10 border-t border-[#C6A15B]/20 pt-6">
            <h2 className="text-xs uppercase tracking-[0.22em] text-[#C6A15B] mb-4">
              Specifications
            </h2>
            <dl className="space-y-3 text-sm">
              {product.specifications.map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between gap-4 border-b border-[#171717] pb-2"
                >
                  <dt className="text-[#F7F3EB]/60">{spec.label}</dt>
                  <dd className="text-[#FDFBF7] text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Delivery & Returns */}
          <div className="mt-8 space-y-3 bg-[#171717] p-5 border border-[#C6A15B]/15 text-xs text-[#F7F3EB]/75">
            <div className="flex items-start gap-3">
              <Truck className="h-4 w-4 text-[#C6A15B] shrink-0 mt-0.5" />
              <p>Complimentary insured courier delivery across Canada, India &amp; Worldwide (3–7 business days).</p>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="h-4 w-4 text-[#C6A15B] shrink-0 mt-0.5" />
              <p>14-day complimentary returns &amp; exchanges on unworn pieces in original presentation box.</p>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-4 w-4 text-[#C6A15B] shrink-0 mt-0.5" />
              <p>Accompanied by an AURÉLUNE Certificate of Authenticity &amp; Lifetime Care.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Creations */}
      {related.length > 0 && (
        <section className="mt-24 pt-16 border-t border-[#C6A15B]/20">
          <h2 className="font-serif text-3xl font-light text-[#FDFBF7] mb-10">
            You May Also Adore
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} variant="dark" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
