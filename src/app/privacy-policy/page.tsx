import React from "react";
import type { Metadata } from "next";
import PolicyLayout from "@/components/PolicyLayout";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Client Trust & Data Protection"
      title="Privacy Policy"
      sections={[
        {
          heading: "1. Information We Collect",
          body: "AURÉLUNE collects only the personal information necessary to fulfill your orders, provide concierge support, and maintain your client account—such as your name, email, phone number, and insured shipping address.",
        },
        {
          heading: "2. Payment Security",
          body: "We never store raw credit or debit card numbers on our servers. All payments are processed exclusively through PCI-DSS compliant payment gateways (Razorpay for India in INR, and Stripe for international orders in USD).",
        },
        {
          heading: "3. Data Confidentiality",
          body: "Your personal details are never sold or shared with third-party marketers. For privacy inquiries, write to concierge@aurelune.com.",
        },
      ]}
    />
  );
}

