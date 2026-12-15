"use client";

import React from "react";
import Link from "next/link";
import { Printer, CheckCircle2, ShieldCheck, ArrowLeft } from "lucide-react";
import type { OrderReceipt } from "@/context/StoreContext";

function formatMoney(amount: number, currency: "INR" | "USD") {
  if (currency === "INR") {
    return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `$${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
}

export default function JewelleryReceipt({
  order,
  showBackToShop = true,
}: {
  order: OrderReceipt;
  showBackToShop?: boolean;
}) {
  const formattedDate = new Date(order.createdAt).toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="space-y-6">
      {/* Action Bar (hidden when printing) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 text-[#C6A15B]" />
          <div>
            <p className="font-serif text-xl text-[#FDFBF7]">
              Payment Verified &amp; Receipt Generated
            </p>
            <p className="text-xs text-[#F7F3EB]/65">
              Transaction ID: <span className="text-[#C6A15B]">{order.paymentId}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-[#C6A15B] text-[#0B0B0B] px-6 py-3 text-xs uppercase tracking-[0.22em] font-medium hover:bg-[#BFA36A] transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Download / Print Bill (PDF)
          </button>
          {showBackToShop && (
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border border-[#C6A15B]/40 text-[#FDFBF7] px-5 py-3 text-xs uppercase tracking-[0.2em] hover:border-[#C6A15B] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Continue Shopping
            </Link>
          )}
        </div>
      </div>

      {/* Official Luxury Jewellery Tax Invoice & Receipt */}
      <div className="print-sheet bg-[#FDFBF7] text-[#0B0B0B] border border-[#C6A15B] p-8 sm:p-12 shadow-2xl">
        {/* Letterhead */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 border-b border-[#0B0B0B]/15">
          <div>
            <p className="font-serif text-3xl sm:text-4xl tracking-[0.28em] text-[#0B0B0B]">
              AURÉLUNE
            </p>
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#C6A15B] font-semibold mt-1">
              Fine Jewellery Maison · Ontario, Canada
            </p>
            <p className="mt-4 text-xs text-[#171717]/75 leading-relaxed">
              Yorkville Atelier District, Toronto, ON, Canada
              <br />
              concierge@aurelune.com · +1 (416) 555-0194
              <br />
              Hallmark Reg: 750 / PT950 · Kimberley-Process Certified
            </p>
          </div>

          <div className="sm:text-right space-y-1.5">
            <span className="inline-block border border-[#C6A15B] bg-[#C6A15B]/15 text-[#0B0B0B] px-3 py-1 text-[10px] uppercase tracking-[0.25em] font-semibold">
              Tax Invoice &amp; Payment Receipt
            </span>
            <p className="text-xs text-[#171717]/70 pt-2">
              Invoice No.: <strong className="text-[#0B0B0B]">{order.invoiceNumber}</strong>
            </p>
            <p className="text-xs text-[#171717]/70">
              Order Ref.: <strong className="text-[#0B0B0B]">{order.orderNumber}</strong>
            </p>
            <p className="text-xs text-[#171717]/70">
              Date: <strong className="text-[#0B0B0B]">{formattedDate}</strong>
            </p>
            <p className="text-xs font-semibold text-emerald-700 uppercase tracking-[0.18em] pt-1">
              ● Status: {order.paymentStatus}
            </p>
          </div>
        </div>

        {/* Client & Dispatch Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-b border-[#0B0B0B]/15 text-xs">
          <div>
            <p className="uppercase tracking-[0.22em] text-[#C6A15B] font-semibold mb-2">
              Billed &amp; Shipped To
            </p>
            <p className="text-sm font-semibold text-[#0B0B0B]">{order.customer.fullName}</p>
            <p className="text-[#171717]/80 mt-1">{order.customer.street}</p>
            <p className="text-[#171717]/80">
              {order.customer.city}, {order.customer.stateProvince} {order.customer.postalCode}
            </p>
            <p className="text-[#171717]/80">{order.customer.country}</p>
            <p className="text-[#171717]/70 mt-2">
              Email: {order.customer.email} · Tel: {order.customer.phone}
            </p>
          </div>

          <div>
            <p className="uppercase tracking-[0.22em] text-[#C6A15B] font-semibold mb-2">
              Payment &amp; Insured Dispatch
            </p>
            <p className="text-[#171717]/80">
              Gateway: <strong className="text-[#0B0B0B]">{order.paymentGateway}</strong>
            </p>
            <p className="text-[#171717]/80 mt-1">
              Method: <strong className="text-[#0B0B0B]">{order.paymentMethod}</strong>
            </p>
            <p className="text-[#171717]/80 mt-1">
              Transaction ID: <strong className="text-[#0B0B0B]">{order.paymentId}</strong>
            </p>
            <p className="text-[#171717]/80 mt-1">
              Courier: <strong className="text-[#0B0B0B]">{order.shipping.courierName}</strong> ({order.shipping.estimatedDelivery})
            </p>
          </div>
        </div>

        {/* Itemized Jewellery Table */}
        <div className="py-8 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#0B0B0B]/20 text-[11px] uppercase tracking-[0.18em] text-[#171717]/70">
                <th className="pb-3 font-medium">Jewellery Creation</th>
                <th className="pb-3 font-medium">Metal &amp; Size</th>
                <th className="pb-3 font-medium text-center">Qty</th>
                <th className="pb-3 font-medium text-right">Unit Price</th>
                <th className="pb-3 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#0B0B0B]/10">
              {order.items.map((item, idx) => (
                <tr key={`${item.productId}-${idx}`}>
                  <td className="py-4 pr-4">
                    <p className="font-serif text-base sm:text-lg text-[#0B0B0B]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#171717]/60">
                      Includes AURÉLUNE Authenticity Certificate &amp; Hallmark
                    </p>
                  </td>
                  <td className="py-4 pr-4 text-xs text-[#171717]/80">
                    {item.variant}
                    <br />
                    <span className="text-[#171717]/60">Size: {item.size}</span>
                  </td>
                  <td className="py-4 text-center">{item.quantity}</td>
                  <td className="py-4 text-right">
                    {formatMoney(item.unitPrice, order.currency)}
                  </td>
                  <td className="py-4 text-right font-medium">
                    {formatMoney(item.lineTotal, order.currency)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals Summary */}
        <div className="flex flex-col items-end pt-6 border-t border-[#0B0B0B]/20">
          <div className="w-full sm:w-80 space-y-2.5 text-xs sm:text-sm">
            <div className="flex justify-between text-[#171717]/80">
              <span>Jewellery Subtotal</span>
              <span>{formatMoney(order.subtotal, order.currency)}</span>
            </div>
            <div className="flex justify-between text-[#171717]/80">
              <span>{order.taxLabel}</span>
              <span>{formatMoney(order.taxAmount, order.currency)}</span>
            </div>
            <div className="flex justify-between text-[#171717]/80">
              <span>Insured Armoured Courier</span>
              <span className="text-[#C6A15B] font-medium">Complimentary</span>
            </div>
            <div className="flex justify-between items-baseline pt-3 border-t border-[#C6A15B] text-base sm:text-lg font-semibold text-[#0B0B0B]">
              <span>Total Paid</span>
              <span>{formatMoney(order.grandTotal, order.currency)}</span>
            </div>
          </div>
        </div>

        {/* Authenticity Footer */}
        <div className="mt-10 pt-6 border-t border-[#0B0B0B]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-[#171717]/65">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#C6A15B] shrink-0" />
            <span>
              Computer-generated official AURÉLUNE invoice. Valid for insurance &amp; 14-day return assurance.
            </span>
          </div>
          <span className="uppercase tracking-[0.2em] text-[#0B0B0B] font-medium">
            Thank You for Choosing AURÉLUNE
          </span>
        </div>
      </div>
    </div>
  );
}

