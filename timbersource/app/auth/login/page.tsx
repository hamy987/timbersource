"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [magicSent, setMagicSent] = useState(false);
  const [authMode, setAuthMode] = useState<"password" | "magic">("magic");

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = getBrowserClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) {
      setError(error.message);
    } else {
      setMagicSent(true);
    }
    setLoading(false);
  };

  const handlePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = getBrowserClient();
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) {
        setError(error.message);
      } else {
        setMagicSent(true);
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError(error.message);
      } else {
        router.push("/dashboard");
        router.refresh();
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-parchment-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-forest-700 flex items-center justify-center">
              <svg className="w-5 h-5 text-parchment-50" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 2L3 7v11h5v-5h4v5h5V7L10 2z" />
              </svg>
            </div>
            <span className="font-display text-xl font-semibold text-bark-900">TimberSource</span>
          </Link>
          <h1 className="mt-6 text-2xl font-display font-semibold text-bark-900">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-2 text-sm text-bark-500">
            {mode === "login"
              ? "Sign in to manage your supplier listing"
              : "List your company and start receiving leads"}
          </p>
        </div>

        <div className="card p-8">
          {magicSent ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full bg-forest-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-forest-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-bark-900 mb-2">Check your email</h2>
              <p className="text-sm text-bark-600">
                We sent a link to <strong>{email}</strong>. Click it to sign in.
              </p>
              <button
                onClick={() => { setMagicSent(false); setEmail(""); }}
                className="mt-6 text-sm text-forest-600 hover:text-forest-700 underline"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <>
              {/* Auth mode toggle */}
              <div className="flex rounded-lg border border-parchment-200 p-1 mb-6 bg-parchment-50">
                {(["magic", "password"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setAuthMode(m)}
                    className={`flex-1 text-sm py-1.5 rounded-md transition-all font-medium ${
                      authMode === m
                        ? "bg-white text-bark-900 shadow-sm"
                        : "text-bark-500 hover:text-bark-700"
                    }`}
                  >
                    {m === "magic" ? "Magic link" : "Password"}
                  </button>
                ))}
              </div>

              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={authMode === "magic" ? handleMagicLink : handlePassword} className="space-y-4">
                <div>
                  <label className="label">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@firm.com"
                    className="input"
                  />
                </div>

                {authMode === "password" && (
                  <div>
                    <label className="label">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={8}
                      placeholder="••••••••"
                      className="input"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center"
                >
                  {loading
                    ? "Please wait..."
                    : authMode === "magic"
                    ? "Send magic link"
                    : mode === "login"
                    ? "Sign in"
                    : "Create account"}
                </button>
              </form>

              {authMode === "password" && (
                <p className="mt-4 text-center text-sm text-bark-500">
                  {mode === "login" ? "Don't have an account? " : "Already have an account? "}
                  <button
                    onClick={() => setMode(mode === "login" ? "signup" : "login")}
                    className="text-forest-600 hover:text-forest-700 font-medium underline"
                  >
                    {mode === "login" ? "Sign up" : "Sign in"}
                  </button>
                </p>
              )}
            </>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-bark-400">
          By continuing, you agree to our{" "}
          <Link href="/terms" className="underline hover:text-bark-600">Terms of Service</Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-bark-600">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
