"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-16 lg:px-10">
        <div className="border-b border-[#C6A15B]/20 pb-8 mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
            Private Client Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#FDFBF7]">
            Contact AURÉLUNE
          </h1>
          <p className="mt-3 text-sm text-[#F7F3EB]/70 max-w-xl">
            Inquire about bespoke bridal commissions, sizing guidance, or private
            appointments at our Ontario salon.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-[#171717] border border-[#C6A15B]/20 p-8">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="h-10 w-10 text-[#C6A15B] mx-auto" />
                <h2 className="font-serif text-2xl text-[#FDFBF7]">
                  Inquiry Received
                </h2>
                <p className="text-sm text-[#F7F3EB]/75">
                  Thank you for writing to AURÉLUNE. A concierge specialist will
                  respond within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-serif text-2xl text-[#FDFBF7] mb-2">
                  Send a Message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject (e.g., Bespoke Ring Inquiry)"
                  className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="How may our Maison assist you?"
                  className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
                />
                <button
                  type="submit"
                  className="bg-[#C6A15B] text-[#0B0B0B] px-8 py-3.5 text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#BFA36A] transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Direct Channels */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#171717] border border-[#C6A15B]/20 p-8 space-y-6">
              <h2 className="font-serif text-2xl text-[#FDFBF7]">
                Ontario Flagship Salon
              </h2>

              <div className="space-y-4 text-sm text-[#F7F3EB]/80">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#C6A15B] mt-1 shrink-0" />
                  <p>Yorkville Atelier District, Toronto, Ontario, Canada</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#C6A15B] shrink-0" />
                  <p>concierge@aurelune.com</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#C6A15B] shrink-0" />
                  <p>+1 (416) 555-0194</p>
                </div>
              </div>

              <a
                href="https://wa.me/14165550194"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 border border-[#C6A15B] text-[#C6A15B] py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-[#C6A15B] hover:text-[#0B0B0B] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp Concierge
              </a>

              <div className="pt-4 border-t border-[#C6A15B]/15 text-xs text-[#F7F3EB]/60 flex gap-6 uppercase tracking-[0.18em]">
                <a href="#instagram" className="hover:text-[#C6A15B]">Instagram</a>
                <a href="#pinterest" className="hover:text-[#C6A15B]">Pinterest</a>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}

