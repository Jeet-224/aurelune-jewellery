import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { calculateServerOrderTotal } from "@/lib/shipping";

export async function POST(request: NextRequest) {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  try {
    const body = await request.json();
    const items = Array.isArray(body.items) ? body.items : [];
    const { totalINR, resolvedItems } = calculateServerOrderTotal(items, "INR");

    if (resolvedItems.length === 0 || totalINR <= 0) {
      return NextResponse.json(
        { error: "No valid jewellery items found in bag." },
        { status: 400 }
      );
    }

    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          error:
            "Razorpay Test Keys are not configured in .env.local yet. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to test live Razorpay checkout.",
        },
        { status: 503 }
      );
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = await razorpay.orders.create({
      amount: Math.round(totalINR * 100), // Razorpay expects paise
      currency: "INR",
      receipt: `aur_${Date.now()}`,
      notes: { brand: "AURÉLUNE", region: "India" },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: "INR",
      keyId,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to initialize Razorpay order." },
      { status: 500 }
    );
  }
}

