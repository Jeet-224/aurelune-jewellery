import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface PolicyLayoutProps {
  eyebrow: string;
  title: string;
  sections: { heading: string; body: string }[];
}

export default function PolicyLayout({
  eyebrow,
  title,
  sections,
}: PolicyLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 mx-auto max-w-4xl w-full px-6 py-16 lg:px-10">
        <div className="border-b border-[#C6A15B]/20 pb-8 mb-12">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] mb-2">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#FDFBF7]">
            {title}
          </h1>
        </div>

        <div className="space-y-10">
          {sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-serif text-2xl text-[#C6A15B]">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#F7F3EB]/80 leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

