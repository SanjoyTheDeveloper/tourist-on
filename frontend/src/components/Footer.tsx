'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MessageSquare, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A1F14] text-slate-300 pt-14 pb-8 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 4-Column Dark Forest Footer matching f_16 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">

          {/* Column 1: Let's Wander Contact Info */}
          <div>
            <Link href="/" className="inline-block text-lg font-extrabold text-white tracking-tight mb-5">
              Let&apos;s Wander
            </Link>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>+91 9876543210</span>
                <span>+880 1712-345678</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>hello@letswander.travel</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                <span>Chat with Experts</span>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Let&apos;s Wander Holidays, 2nd Floor, Horizon Plaza, Downtown Travel District
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: THEMES */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">THEMES</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="#themes" className="hover:text-white transition-colors">Adventure Tours</a></li>
              <li><a href="#themes" className="hover:text-white transition-colors">Art And Culture</a></li>
              <li><a href="#themes" className="hover:text-white transition-colors">Beaches, Leisure And Wildlife</a></li>
              <li><a href="#themes" className="hover:text-white transition-colors">Family Holidays</a></li>
              <li><a href="#themes" className="hover:text-white transition-colors">Honeymoon Tour</a></li>
            </ul>
          </div>

          {/* Column 3: TOP PACKAGES */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">TOP PACKAGES</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="#international" className="hover:text-white transition-colors">Dubai Packages</a></li>
              <li><a href="#international" className="hover:text-white transition-colors">Maldives Packages</a></li>
              <li><a href="#international" className="hover:text-white transition-colors">Europe Packages</a></li>
              <li><a href="#international" className="hover:text-white transition-colors">Thailand Packages</a></li>
              <li><a href="#domestic" className="hover:text-white transition-colors">Domestic Packages</a></li>
            </ul>
          </div>

          {/* Column 4: QUICK LINKS */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-4">QUICK LINKS</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#callback" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a></li>
              <li><Link href="/admin" className="text-emerald-400 font-semibold hover:underline">Admin Dashboard</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
          <div className="flex flex-wrap items-center gap-6">
            <span>TERMS &amp; CONDITIONS</span>
            <span>PRIVACY POLICY</span>
            <span>CANCELLATION POLICY</span>
            <span>BECOME A PARTNER</span>
          </div>
          <p className="normal-case text-xs text-slate-400">© 2026 Let&apos;s Wander</p>
        </div>

      </div>
    </footer>
  );
}
