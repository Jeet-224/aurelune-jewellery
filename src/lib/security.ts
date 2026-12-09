import { createServerSupabaseClient } from "@/lib/supabase/server";

/**
 * Strips HTML tags and trims user input to help prevent XSS payloads.
 */
export function sanitizeText(input: unknown, maxLength = 500): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Simple per-IP in-memory rate limiter for API protection
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  identifier: string,
  maxRequests = 20,
  windowMs = 60_000
): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(identifier);

  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(identifier, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (entry.count >= maxRequests) {
    return false;
  }

  entry.count += 1;
  return true;
}

/**
 * Verifies that the incoming request is from an authenticated user
 * with the 'admin' or 'super_admin' role in Supabase.
 */
export async function requireAdmin(): Promise<{
  authorized: boolean;
  userId?: string;
  error?: string;
}> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { authorized: false, error: "Supabase is not configured yet." };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { authorized: false, error: "Authentication required." };
  }

  const { data: isAdmin } = await supabase.rpc("is_admin", { uid: user.id });
  if (!isAdmin) {
    return { authorized: false, error: "Forbidden: Admin access required." };
  }

  return { authorized: true, userId: user.id };
}

