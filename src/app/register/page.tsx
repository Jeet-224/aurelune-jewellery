"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const supabase = createClient();

    if (!supabase) {
      setMessage(
        "Supabase keys are not in .env.local yet. Once added, real account registration will activate automatically."
      );
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Account created! Please check your email to confirm your registration.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0B] text-[#FDFBF7]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-md bg-[#171717] border border-[#C6A15B]/25 p-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A15B] text-center">
            Private Membership
          </p>
          <h1 className="font-serif text-3xl font-light text-center text-[#FDFBF7] mt-2 mb-8">
            Create Account
          </h1>

          <form onSubmit={handleRegister} className="space-y-4">
            <input
              required
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name"
              className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
            />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
            />
            <input
              required
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min. 8 characters)"
              className="w-full bg-[#0B0B0B] border border-[#C6A15B]/25 px-4 py-3 text-sm text-[#FDFBF7] focus:outline-none focus:border-[#C6A15B]"
            />
            {message && (
              <p className="text-xs text-[#C6A15B] bg-[#0B0B0B] border border-[#C6A15B]/30 p-3">
                {message}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C6A15B] text-[#0B0B0B] py-3.5 text-xs uppercase tracking-[0.24em] font-medium hover:bg-[#BFA36A] transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#F7F3EB]/65">
            Already have an account?{" "}
            <Link href="/login" className="text-[#C6A15B] hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
