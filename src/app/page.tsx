import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Sparkles, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import {
  FEATURED_COLLECTIONS,
  PRODUCTS,
  TESTIMONIALS,
} from "@/data/catalogue";

export default function HomePage() {
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative min-h-[85vh] flex items-center overflow-hidden border-b border-[#C6A15B]/20">
          <Image
            src="/images/hero-jewellery.jpg"
            alt="AURÉLUNE 18k champagne gold ring and diamond chain on dark obsidian"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/75 to-transparent" />

          <div className="relative z-10 mx-auto max-w-7xl w-full px-6 py-24 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.35em] text-[#C6A15B] mb-5">
                Ontario · Haute Joaillerie
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light leading-[1.08] tracking-tight text-[#FDFBF7]">
                Sculpted in Light.
                <br />
                <span className="italic text-[#C6A15B]">Forged for Eternity.</span>
              </h1>
              <p className="mt-6 text-sm sm:text-base text-[#F7F3EB]/80 leading-relaxed max-w-lg">
                Discover AURÉLUNE—timeless 18k solid gold and ethically sourced
                diamonds, handcrafted in small batches in Ontario, Canada.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-3 bg-[#C6A15B] text-[#0B0B0B] px-8 py-4 text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#BFA36A] transition-colors"
                >
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 border border-[#C6A15B]/50 text-[#FDFBF7] px-8 py-4 text-xs uppercase tracking-[0.24em] hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"
                >
                  Our Heritage
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FEATURED COLLECTIONS */}
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
                Curated Categories
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#FDFBF7]">
                Featured Collections
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs uppercase tracking-[0.22em] text-[#C6A15B] hover:text-[#FDFBF7] transition-colors inline-flex items-center gap-2"
            >
              Explore All Pieces <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_COLLECTIONS.map((col) => (
              <Link
                key={col.title}
                href={`/shop?category=${encodeURIComponent(col.slug)}`}
                className="group relative aspect-[3/4] overflow-hidden border border-[#C6A15B]/20 bg-[#171717]"
              >
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-2xl text-[#FDFBF7] group-hover:text-[#C6A15B] transition-colors">
                    {col.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#F7F3EB]/75">{col.caption}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <div className="gold-divider mx-auto max-w-7xl" />

        {/* 3. BESTSELLING JEWELLERY */}
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
              Signature Icons
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#FDFBF7]">
              Bestselling Jewellery
            </h2>
            <p className="mt-3 text-sm text-[#F7F3EB]/70">
              Our most coveted silhouettes, cherished for their architectural
              balance and enduring brilliance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} variant="dark" />
            ))}
          </div>
        </section>

        {/* 4. BRAND STORY (Warm Ivory Editorial Contrast Section) */}
        <section className="bg-[#F7F3EB] text-[#0B0B0B] py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] font-medium">
                  The Maison · Ontario, Canada
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-light leading-tight text-[#0B0B0B]">
                  Where Parisian restraint meets Canadian craftsmanship.
                </h2>
                <p className="text-sm sm:text-base text-[#171717]/80 leading-relaxed">
                  Founded in Ontario, AURÉLUNE was born from a simple conviction:
                  fine jewellery should feel deeply personal, whisper rather than
                  shout, and outlast every passing season. Every piece is cast
                  in 18k recycled solid gold and set with GIA-certified,
                  conflict-free diamonds.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#0B0B0B]/15">
                  <div className="flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.15em] font-medium">18k Solid Gold</p>
                      <p className="text-xs text-[#171717]/70 mt-1">Never plated, hallmarked for purity</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.15em] font-medium">Ethical Gems</p>
                      <p className="text-xs text-[#171717]/70 mt-1">Kimberley-process certified stones</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-[#C6A15B] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.15em] font-medium">Lifetime Care</p>
                      <p className="text-xs text-[#171717]/70 mt-1">Complimentary annual polishing</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden border border-[#0B0B0B]/15">
                <Image
                  src="/images/craftsmanship-atelier.jpg"
                  alt="Master jeweller setting a diamond at the AURÉLUNE Ontario atelier"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. NEW ARRIVALS */}
        <section className="bg-[#171717] py-24 border-y border-[#C6A15B]/15">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
                  Atelier Releases
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#FDFBF7]">
                  New Arrivals
                </h2>
              </div>
              <Link
                href="/shop?category=New%20Arrivals"
                className="text-xs uppercase tracking-[0.22em] text-[#C6A15B] hover:text-[#FDFBF7] transition-colors inline-flex items-center gap-2"
              >
                View New Season <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} variant="dark" />
              ))}
            </div>
          </div>
        </section>

        {/* 6. CLIENT TESTIMONIALS */}
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="text-center mb-14">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
              Patron Reflections
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#FDFBF7]">
              Words From Our Clients
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="bg-[#171717] border border-[#C6A15B]/20 p-8 flex flex-col justify-between"
              >
                <p className="font-serif italic text-lg text-[#F7F3EB]/90 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-6 pt-4 border-t border-[#C6A15B]/15">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C6A15B]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#F7F3EB]/55 mt-0.5">
                    {item.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* 7. SOCIAL / INSTAGRAM JOURNAL */}
        <section className="bg-[#FDFBF7] text-[#0B0B0B] py-20 border-t border-[#C6A15B]/25">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] font-medium mb-2">
                  @aurelune.maison
                </p>
                <h2 className="font-serif text-3xl font-light text-[#0B0B0B]">
                  Inside the Atelier
                </h2>
              </div>
              <Link
                href="/contact"
                className="text-xs uppercase tracking-[0.22em] text-[#0B0B0B] border-b border-[#C6A15B] pb-1 hover:text-[#C6A15B] transition-colors"
              >
                Book a Private Viewing
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                "/images/hero-jewellery.jpg",
                "/images/collection-rings.jpg",
                "/images/collection-necklaces.jpg",
                "/images/collection-bracelets.jpg",
              ].map((src, idx) => (
                <div
                  key={src}
                  className="relative aspect-square overflow-hidden border border-[#0B0B0B]/10 group"
                >
                  <Image
                    src={src}
                    alt={`AURÉLUNE atelier journal ${idx + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
