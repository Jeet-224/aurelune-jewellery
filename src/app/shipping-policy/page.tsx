import React from "react";
import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";

export const metadata: Metadata = { title: "Shipping Policy" };

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Insured Global Dispatch"
      title="Shipping Policy"
      sections={[
        {
          heading: "1. Complimentary Insured Courier",
          body: "Every AURÉLUNE order ships complimentary via fully insured armoured/signature-required courier from our Ontario studio. Signature upon delivery is mandatory for your protection.",
        },
        {
          heading: "2. Estimated Delivery Windows",
          body: "Canada & North America: 2–4 business days. India & International destinations: 5–8 business days including customs clearance.",
        },
        {
          heading: "3. Discreet Luxury Packaging",
          body: "All parcels arrive in unmarked outer security packaging concealing the AURÉLUNE matte-black presentation box within.",
        },
      ]}
    />
  );
}

