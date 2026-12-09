import { NextRequest, NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { checkRateLimit, isValidEmail, sanitizeText } from "@/lib/security";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`contact:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const subject = sanitizeText(body.subject, 200);
    const message = sanitizeText(body.message, 2000);

    if (!name || !isValidEmail(email) || !message) {
      return NextResponse.json(
        { error: "Please provide a valid name, email, and message." },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("contact_messages").insert({
        name,
        email,
        subject: subject || "General Concierge Inquiry",
        message,
      });

      if (error) {
        return NextResponse.json(
          { error: "Unable to save inquiry right now." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

