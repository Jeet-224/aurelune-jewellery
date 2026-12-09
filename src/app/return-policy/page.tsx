import React from "react";
import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";

export const metadata: Metadata = { title: "Return & Refund Policy" };

export default function ReturnPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Client Assurance"
      title="Return & Refund Policy"
      sections={[
        {
          heading: "1. 14-Day Complimentary Returns",
          body: "If a ready-to-ship piece does not delight you, you may request a complimentary insured return or exchange within 14 days of delivery, provided the piece is unworn and accompanied by its original box and GIA certificate.",
        },
        {
          heading: "2. Refund Processing",
          body: "Approved refunds are returned to your original payment method (UPI/Card via Razorpay or International Card via Stripe) within 5–7 business days of atelier inspection.",
        },
        {
          heading: "3. Custom Engravings",
          body: "Bespoke commissions and custom-engraved pieces are final sale unless a manufacturing defect is identified.",
        },
      ]}
    />
  );
}

