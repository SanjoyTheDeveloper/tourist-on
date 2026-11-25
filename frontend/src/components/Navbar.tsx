'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenCallback?: () => void;
}

export default function Navbar({ onOpenCallback }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Left: Brand Wordmark matching video */}
          <Link href="/" className="flex items-center">
            <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Let&apos;s <span className="text-[#22C55E]">Wander</span>
            </span>
          </Link>

          {/* Center: Clean Navigation Links */}
          <div className="hidden md:flex items-center gap-7 text-xs sm:text-[13px] font-medium text-slate-500">
            <Link href="/" className="text-slate-900 font-bold hover:text-[#16A34A] transition-colors">
              Home
            </Link>
            <a href="#international" className="hover:text-slate-900 transition-colors">
              All Packages
            </a>
            <a href="#domestic" className="hover:text-slate-900 transition-colors">
              Destinations
            </a>
            <a href="#themes" className="hover:text-slate-900 transition-colors">
              Themes
            </a>
            <a href="#testimonials" className="hover:text-slate-900 transition-colors">
              Reviews
            </a>
            <Link href="/admin" className="text-[#065F46] font-semibold hover:underline">
              Admin
            </Link>
          </div>

          {/* Right: Dark Action Button matching video */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={onOpenCallback}
              className="bg-[#18181B] hover:bg-black text-white px-5 py-2.5 rounded-lg text-xs font-semibold shadow-sm transition-all active:scale-95"
            >
              Get Callback
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2.5 text-sm font-medium text-slate-700">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 font-bold text-slate-900">Home</Link>
          <a href="#international" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">All Packages</a>
          <a href="#domestic" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">Destinations</a>
          <a href="#themes" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">Holiday Themes</a>
          <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-[#065F46] font-semibold">Admin Dashboard</Link>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              if (onOpenCallback) onOpenCallback();
            }}
            className="w-full mt-2 bg-[#18181B] text-white py-2.5 rounded-lg text-xs font-semibold"
          >
            Get Callback
          </button>
        </div>
      )}
    </nav>
  );
}
