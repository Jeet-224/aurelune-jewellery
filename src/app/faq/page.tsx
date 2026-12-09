import React from "react";
import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";

export const metadata: Metadata = { title: "Frequently Asked Questions" };

export default function FaqPage() {
  return (
    <PolicyLayout
      eyebrow="Client Concierge"
      title="Frequently Asked Questions"
      sections={[
        {
          heading: "Are AURÉLUNE pieces solid gold?",
          body: "Yes. We craft exclusively in 18k solid gold (750 hallmark) and Platinum 950—never plated or hollow.",
        },
        {
          heading: "Why do prices appear in INR or USD?",
          body: "For our patrons in India, prices display in Indian Rupees (₹ INR) with Razorpay UPI & card support. For Canada and the rest of the world, prices display in US Dollars ($ USD). You can switch regions anytime in the top bar.",
        },
        {
          heading: "Are your diamonds ethically sourced?",
          body: "Every diamond is Kimberley-Process certified conflict-free, and solitaires over 0.50 ct include a GIA dossier.",
        },
        {
          heading: "Can I request a custom ring size?",
          body: "Yes. Contact concierge@aurelune.com or message us on WhatsApp for complimentary sizing guidance.",
        },
      ]}
    />
  );
}

