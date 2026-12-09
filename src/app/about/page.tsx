import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About the Maison",
  description:
    "Discover the philosophy, heritage, and Ontario craftsmanship behind AURÉLUNE Fine Jewellery.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1">
        {/* Hero Header */}
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 border-b border-[#C6A15B]/20">
          <p className="text-[11px] uppercase tracking-[0.32em] text-[#C6A15B] mb-3">
            The Maison · Ontario, Canada
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-light leading-tight max-w-3xl">
            Quiet Architecture in 18k Gold &amp; Light.
          </h1>
          <p className="mt-6 text-base text-[#F7F3EB]/75 max-w-2xl leading-relaxed">
            AURÉLUNE is an independent fine jewellery house rooted in Ontario,
            Canada, dedicated to creating heirloom-grade pieces that honour
            classical proportion and modern ethical sourcing.
          </p>
        </section>

        {/* Story & Craftsmanship */}
        <section className="bg-[#F7F3EB] text-[#0B0B0B] py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative aspect-[4/3] overflow-hidden border border-[#0B0B0B]/15">
              <Image
                src="/images/craftsmanship-atelier.jpg"
                alt="AURÉLUNE master jeweller at the Ontario bench"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B] font-medium">
                Brand History &amp; Craftsmanship
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-light">
                Every facet finished by hand.
              </h2>
              <p className="text-sm sm:text-base text-[#171717]/80 leading-relaxed">
                Each AURÉLUNE creation begins as a hand-sketched silhouette in
                our Ontario studio before being cast in recycled 18k solid gold
                or Platinum 950. Our setters inspect every prong and pavé seat
                under 40x magnification to guarantee a lifetime of brilliance.
              </p>
              <p className="text-sm sm:text-base text-[#171717]/80 leading-relaxed">
                We partner exclusively with Kimberley-Process compliant diamond
                sightholders and traceable Canadian refiners—ensuring beauty
                without compromise.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy, Mission, Vision, Quality */}
        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: "Brand Philosophy",
              text: "True luxury whispers. We reject fleeting trends in favour of balanced geometry, tactile weight, and enduring comfort.",
            },
            {
              title: "Quality Commitment",
              text: "Every piece is hallmarked 750 (18k) or PT950, accompanied by a numbered AURÉLUNE Certificate of Authenticity and lifetime ultrasonic care.",
            },
            {
              title: "Our Mission",
              text: "To craft meaningful fine jewellery in Ontario for discerning patrons across Canada, India, and the world—delivered with transparent pricing and personal concierge care.",
            },
            {
              title: "Our Vision",
              text: "To become a generational jewellery house celebrated for ethical provenance, architectural restraint, and luminous craftsmanship.",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-[#171717] border border-[#C6A15B]/20 p-8"
            >
              <h3 className="font-serif text-2xl text-[#C6A15B] mb-3">
                {card.title}
              </h3>
              <p className="text-sm text-[#F7F3EB]/80 leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </section>

        <section className="pb-20 text-center">
          <Link
            href="/shop"
            className="inline-block bg-[#C6A15B] text-[#0B0B0B] px-9 py-4 text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#BFA36A] transition-colors"
          >
            Explore the Collection
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}

