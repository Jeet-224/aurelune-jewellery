import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { calculateServerOrderTotal } from "@/lib/shipping";

export async function POST(request: NextRequest) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  try {
    const body = await request.json();
    const items = Array.isArray(body.items) ? body.items : [];
    const { resolvedItems } = calculateServerOrderTotal(items, "USD");

    if (resolvedItems.length === 0) {
      return NextResponse.json(
        { error: "No valid jewellery items found in bag." },
        { status: 400 }
      );
    }

    if (!secretKey) {
      return NextResponse.json(
        {
          error:
            "Stripe Test Keys are not configured in .env.local yet. Add STRIPE_SECRET_KEY to enable live USD card checkout.",
        },
        { status: 503 }
      );
    }

    const stripe = new Stripe(secretKey);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: resolvedItems.map((item) => ({
        price_data: {
          currency: "usd",
          product_data: { name: item.name },
          unit_amount: Math.round(item.unitPrice * 100), // Stripe expects cents
        },
        quantity: item.quantity,
      })),
      success_url: `${siteUrl}/checkout?status=success`,
      cancel_url: `${siteUrl}/checkout?status=cancelled`,
    });

    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch {
    return NextResponse.json(
      { error: "Unable to initialize Stripe checkout session." },
      { status: 500 }
    );
  }
}

