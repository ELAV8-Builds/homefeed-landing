"use client";

import { useState, type FormEvent } from "react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("buyer");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    // Simulate API call (in production this would POST to a backend)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setSubmitted(true);
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <section id="waitlist" className="py-24 relative">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          <div className="glass-strong rounded-3xl p-12">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              You&apos;re on the list!
            </h2>
            <p className="text-lg text-slate-400 mb-2">
              We&apos;ll notify you at <span className="text-indigo-400 font-semibold">{email}</span> when
              HomeFeed launches in your area.
            </p>
            <p className="text-sm text-slate-500">
              Position <span className="text-white font-bold">#2,{Math.floor(Math.random() * 900) + 100}</span> on the waitlist
            </p>

            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-sm text-slate-400 mb-4">Share HomeFeed with friends to move up the list:</p>
              <div className="flex justify-center gap-3">
                <button className="px-4 py-2 glass rounded-full text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all">
                  📋 Copy Link
                </button>
                <button className="px-4 py-2 glass rounded-full text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all">
                  🐦 Twitter
                </button>
                <button className="px-4 py-2 glass rounded-full text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all">
                  💬 Text a Friend
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="waitlist" className="py-24 relative">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <div className="glass-strong rounded-3xl p-8 sm:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Be First to <span className="gradient-text">HomeFeed</span>
            </h2>
            <p className="mt-3 text-slate-400">
              Join 2,400+ people waiting for the social network that real estate
              has been missing.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-1.5">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                disabled={submitting}
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                I&apos;m interested as a...
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "buyer", label: "🏠 Buyer" },
                  { id: "agent", label: "🏆 Agent" },
                  { id: "investor", label: "📈 Investor" },
                  { id: "curious", label: "👀 Curious" },
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setRole(option.id)}
                    disabled={submitting}
                    className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      role === option.id
                        ? "bg-indigo-500/20 border-indigo-500 text-indigo-300 border"
                        : "bg-slate-800/50 border border-slate-700 text-slate-400 hover:border-slate-600"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="text-sm text-coral-500 bg-coral-500/10 border border-coral-500/20 rounded-lg px-4 py-2">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white rounded-xl text-lg font-semibold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Joining...
                </>
              ) : (
                "Join the Waitlist — It's Free"
              )}
            </button>

            <p className="text-xs text-slate-500 text-center">
              No spam. We&apos;ll only email you when HomeFeed launches in your area.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
