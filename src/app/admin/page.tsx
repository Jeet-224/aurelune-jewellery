import React, { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminDashboardClient from "@/components/AdminDashboardClient";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

async function AdminGate() {
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return <AdminDashboardClient supabaseConnected={false} />;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#FDFBF7] mb-3">
          Administrator Sign-In Required
        </h1>
        <p className="text-sm text-[#F7F3EB]/70 mb-8">
          Please sign in with an authorized AURÉLUNE administrator account.
        </p>
        <Link
          href="/login"
          className="inline-block bg-[#C6A15B] text-[#0B0B0B] px-8 py-3.5 text-xs uppercase tracking-[0.22em] font-medium"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  const { data: isAdmin } = await supabase.rpc("is_admin", { uid: user.id });

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#FDFBF7] mb-3">
          Access Restricted
        </h1>
        <p className="text-sm text-[#F7F3EB]/70 mb-8">
          Your account does not have administrator privileges.
        </p>
        <Link
          href="/"
          className="inline-block border border-[#C6A15B]/40 text-[#FDFBF7] px-8 py-3.5 text-xs uppercase tracking-[0.22em]"
        >
          Return to Storefront
        </Link>
      </div>
    );
  }

  return <AdminDashboardClient supabaseConnected={true} />;
}

export default function AdminPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="py-24 text-center text-xs uppercase tracking-[0.24em] text-[#C6A15B]">
              Verifying Administrator Access...
            </div>
          }
        >
          <AdminGate />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

