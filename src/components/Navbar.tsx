"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, Heart, ShoppingBag, User, Globe } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { label: "Shop All", href: "/shop" },
  { label: "Rings", href: "/shop?category=Rings" },
  { label: "Necklaces", href: "/shop?category=Necklaces" },
  { label: "Earrings", href: "/shop?category=Earrings" },
  { label: "Bracelets", href: "/shop?category=Bracelets" },
  { label: "About Maison", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currency, setCurrency, cartCount, wishlist } = useStore();

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#C6A15B]/20">
      {/* Luxury Announcement Bar + Region Currency Selector */}
      <div className="bg-[#171717] text-[#F7F3EB] text-[11px] tracking-[0.2em] uppercase py-2 px-4 border-b border-[#C6A15B]/15">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
          <span className="hidden sm:inline text-[#C6A15B]">Ontario, Canada</span>
          <span className="mx-auto sm:mx-0 text-center">
            Complimentary Insured Courier · India (INR) &amp; Worldwide (USD)
          </span>
          <button
            type="button"
            onClick={() => setCurrency(currency === "INR" ? "USD" : "INR")}
            aria-label="Switch currency between INR and USD"
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-[#C6A15B] hover:text-[#FDFBF7] transition-colors cursor-pointer shrink-0"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{currency === "INR" ? "India · ₹ INR" : "Global · $ USD"}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex h-20 items-center justify-between">
          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="p-2 text-[#FDFBF7] hover:text-[#C6A15B] transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Left Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.slice(0, 4).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-xs uppercase tracking-[0.18em] text-[#F7F3EB]/85 hover:text-[#C6A15B] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Center Brand Logo */}
          <Link
            href="/"
            className="flex flex-col items-center group"
            aria-label="AURÉLUNE Home"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.28em] text-[#FDFBF7] font-normal group-hover:text-[#C6A15B] transition-colors">
              AURÉLUNE
            </span>
            <span className="text-[9px] uppercase tracking-[0.38em] text-[#C6A15B] mt-0.5">
              Ontario · Maison
            </span>
          </Link>

          {/* Right Navigation + Utility Icons */}
          <div className="flex items-center gap-5">
            <nav className="hidden lg:flex items-center gap-7 mr-2" aria-label="Secondary">
              {NAV_LINKS.slice(4).map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-xs uppercase tracking-[0.18em] text-[#F7F3EB]/85 hover:text-[#C6A15B] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/shop"
              aria-label="Search jewellery"
              className="text-[#FDFBF7]/85 hover:text-[#C6A15B] transition-colors"
            >
              <Search className="h-[18px] w-[18px] stroke-[1.5]" />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative hidden sm:inline-flex text-[#FDFBF7]/85 hover:text-[#C6A15B] transition-colors"
            >
              <Heart className="h-[18px] w-[18px] stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#C6A15B] text-[9px] font-medium text-[#0B0B0B]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/account"
              aria-label="My Account"
              className="hidden sm:inline-flex text-[#FDFBF7]/85 hover:text-[#C6A15B] transition-colors"
            >
              <User className="h-[18px] w-[18px] stroke-[1.5]" />
            </Link>

            <Link
              href="/cart"
              aria-label="Shopping Bag"
              className="relative text-[#FDFBF7]/85 hover:text-[#C6A15B] transition-colors"
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.5]" />
              <span className="absolute -top-1.5 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#C6A15B] text-[9px] font-medium text-[#0B0B0B]">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B0B0B] border-t border-[#C6A15B]/20 px-6 py-6">
          <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-[#F7F3EB] hover:text-[#C6A15B] py-1.5 border-b border-[#171717]"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#C6A15B]">
              <div className="flex items-center gap-5">
                <Link href="/wishlist" onClick={() => setMobileOpen(false)}>
                  Wishlist ({wishlist.length})
                </Link>
                <Link href="/account" onClick={() => setMobileOpen(false)}>
                  Account
                </Link>
                <Link href="/cart" onClick={() => setMobileOpen(false)}>
                  Bag ({cartCount})
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setCurrency(currency === "INR" ? "USD" : "INR")}
                className="border border-[#C6A15B]/40 px-2.5 py-1 text-[10px]"
              >
                {currency}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
