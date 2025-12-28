"use client";

import { useState } from "react";
import { signInWithGoogle, signInWithEmail } from "@/lib/supabase/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleEmailLogin = async () => {
    await signInWithEmail(email);
    setSent(true);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold text-center">Login to SARVASVA</h1>

        <button
          onClick={signInWithGoogle}
          className="mt-6 w-full rounded-md border px-4 py-2 text-sm hover:bg-gray-100"
        >
          Continue with Google
        </button>

        <div className="my-4 text-center text-xs text-gray-500">
          OR
        </div>

        {!sent ? (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-md border px-3 py-2 text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              onClick={handleEmailLogin}
              className="mt-3 w-full rounded-md bg-black px-4 py-2 text-sm text-white"
            >
              Send Login Link
            </button>
          </>
        ) : (
          <p className="text-center text-sm text-green-600 mt-4">
            Check your email for the login link ✉️
          </p>
        )}
      </div>
    </main>
  );
}
