import React from "react";
import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <PolicyLayout
      eyebrow="Legal & Conditions of Sale"
      title="Terms & Conditions"
      sections={[
        {
          heading: "1. Maison Creations & Pricing",
          body: "All AURÉLUNE pieces are handcrafted in Ontario, Canada. Prices are displayed in INR (₹) for visitors in India and USD ($) for international patrons, inclusive of our hallmark authenticity dossier.",
        },
        {
          heading: "2. Bespoke & Made-to-Order Pieces",
          body: "Custom-engraved or bespoke-sized rings require 10–14 business days for atelier crafting prior to insured dispatch.",
        },
        {
          heading: "3. Governing Law",
          body: "These terms are governed by the laws of the Province of Ontario, Canada, without limiting mandatory consumer protections in your jurisdiction.",
        },
      ]}
    />
  );
}

