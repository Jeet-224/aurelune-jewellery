import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

export const metadata: Metadata = {
  title: {
    default: "AURÉLUNE | Fine Jewellery Maison — Ontario, Canada",
    template: "%s | AURÉLUNE",
  },
  description:
    "Discover AURÉLUNE, an independent fine jewellery maison based in Ontario, Canada. Timeless 18k gold, ethically sourced diamonds, and bespoke craftsmanship.",
  keywords: [
    "AURÉLUNE",
    "luxury jewellery",
    "fine jewellery Canada",
    "Ontario jeweller",
    "18k gold rings",
    "diamond necklaces",
    "bridal engagement rings",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0B0B0B] text-[#FDFBF7] font-sans">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
