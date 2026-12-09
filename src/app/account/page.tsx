import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Package, Heart, MapPin, UserCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "My Account",
};

export default function AccountPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-16 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#C6A15B]/20 pb-8 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
              Client Salon
            </p>
            <h1 className="font-serif text-4xl font-light text-[#FDFBF7]">
              My Account
            </h1>
          </div>
          <Link
            href="/login"
            className="border border-[#C6A15B]/40 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#0B0B0B] transition-colors w-fit"
          >
            Sign In / Switch Account
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Package,
              title: "Order History",
              desc: "View past acquisitions and certificates.",
              href: "/orders",
            },
            {
              icon: MapPin,
              title: "Track Order",
              desc: "Follow insured courier delivery status.",
              href: "/track-order",
            },
            {
              icon: Heart,
              title: "Saved Wishlist",
              desc: "Review your curated AURÉLUNE pieces.",
              href: "/wishlist",
            },
            {
              icon: UserCheck,
              title: "Concierge Support",
              desc: "Request sizing or bespoke consultations.",
              href: "/contact",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="bg-[#171717] border border-[#C6A15B]/20 p-7 hover:border-[#C6A15B] transition-colors"
            >
              <card.icon className="h-6 w-6 text-[#C6A15B] mb-4 stroke-[1.5]" />
              <h2 className="font-serif text-xl text-[#FDFBF7]">{card.title}</h2>
              <p className="text-xs text-[#F7F3EB]/70 mt-2">{card.desc}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

