"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0B0B0B] text-[#F7F3EB] border-t border-[#C6A15B]/25">
      {/* Newsletter Band */}
      <div className="border-b border-[#C6A15B]/15">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-lg">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B] mb-2">
              Private Salon Invitations
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#FDFBF7]">
              Receive early access to High Jewellery releases.
            </h3>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:min-w-[420px]"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="flex-1 bg-[#171717] border border-[#C6A15B]/30 px-4 py-3 text-sm text-[#FDFBF7] placeholder:text-[#F7F3EB]/45 focus:outline-none focus:border-[#C6A15B]"
            />
            <button
              type="submit"
              className="bg-[#C6A15B] text-[#0B0B0B] px-7 py-3 text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#BFA36A] transition-colors cursor-pointer"
            >
              {subscribed ? "Subscribed" : "Join"}
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <p className="font-serif text-2xl tracking-[0.28em] text-[#FDFBF7]">
            AURÉLUNE
          </p>
          <p className="text-[10px] uppercase tracking-[0.32em] text-[#C6A15B] mt-1 mb-5">
            Ontario · Canada
          </p>
          <p className="text-sm text-[#F7F3EB]/70 leading-relaxed">
            An independent fine jewellery maison crafting heirloom 18k gold and
            ethically sourced diamond pieces in Ontario, Canada.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#C6A15B] mb-5">
            Collections
          </h4>
          <ul className="space-y-3 text-sm text-[#F7F3EB]/75">
            <li><Link href="/shop?category=Rings" className="hover:text-[#C6A15B] transition-colors">Rings</Link></li>
            <li><Link href="/shop?category=Necklaces" className="hover:text-[#C6A15B] transition-colors">Necklaces</Link></li>
            <li><Link href="/shop?category=Earrings" className="hover:text-[#C6A15B] transition-colors">Earrings</Link></li>
            <li><Link href="/shop?category=Bracelets" className="hover:text-[#C6A15B] transition-colors">Bracelets</Link></li>
            <li><Link href="/shop?category=Engagement%20Collection" className="hover:text-[#C6A15B] transition-colors">Engagement &amp; Bridal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#C6A15B] mb-5">
            The Maison
          </h4>
          <ul className="space-y-3 text-sm text-[#F7F3EB]/75">
            <li><Link href="/about" className="hover:text-[#C6A15B] transition-colors">Our Story &amp; Craftsmanship</Link></li>
            <li><Link href="/contact" className="hover:text-[#C6A15B] transition-colors">Private Appointments</Link></li>
            <li><Link href="/faq" className="hover:text-[#C6A15B] transition-colors">Frequently Asked Questions</Link></li>
            <li><Link href="/track-order" className="hover:text-[#C6A15B] transition-colors">Order Tracking</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.22em] text-[#C6A15B] mb-5">
            Client Care &amp; Policies
          </h4>
          <ul className="space-y-3 text-sm text-[#F7F3EB]/75">
            <li><Link href="/shipping-policy" className="hover:text-[#C6A15B] transition-colors">Shipping Policy</Link></li>
            <li><Link href="/return-policy" className="hover:text-[#C6A15B] transition-colors">Return &amp; Refund Policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-[#C6A15B] transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-[#C6A15B] transition-colors">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#171717] px-6 py-6 lg:px-10">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F3EB]/50 tracking-wider">
          <p>© 2026 AURÉLUNE Fine Jewellery. All rights reserved.</p>
          <p>Ontario, Canada · Insured Worldwide Courier</p>
        </div>
      </div>
    </footer>
  );
}
