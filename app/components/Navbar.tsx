"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-coral-500 flex items-center justify-center text-white font-bold text-lg">
              H
            </div>
            <span className="text-xl font-bold text-white">
              Home<span className="text-indigo-400">Feed</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
              Features
            </a>
            <a href="#how-it-works" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
              How It Works
            </a>
            <a href="#for-you" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
              Who It&apos;s For
            </a>
            <a href="#neighborhoods" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">
              Neighborhoods
            </a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#waitlist"
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white rounded-full text-sm font-semibold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40"
            >
              Join Waitlist
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-slate-300 hover:text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-strong border-t border-white/10">
          <div className="px-4 py-4 flex flex-col gap-3">
            <a href="#features" className="text-slate-300 hover:text-white py-2 text-sm" onClick={() => setMobileOpen(false)}>Features</a>
            <a href="#how-it-works" className="text-slate-300 hover:text-white py-2 text-sm" onClick={() => setMobileOpen(false)}>How It Works</a>
            <a href="#for-you" className="text-slate-300 hover:text-white py-2 text-sm" onClick={() => setMobileOpen(false)}>Who It&apos;s For</a>
            <a href="#neighborhoods" className="text-slate-300 hover:text-white py-2 text-sm" onClick={() => setMobileOpen(false)}>Neighborhoods</a>
            <a
              href="#waitlist"
              className="mt-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-full text-sm font-semibold text-center"
              onClick={() => setMobileOpen(false)}
            >
              Join Waitlist
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
