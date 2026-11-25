'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ThemeFilterProps {
  activeTheme: string;
  onSelectTheme: (theme: string) => void;
}

export default function ThemeFilter({ activeTheme, onSelectTheme }: ThemeFilterProps) {
  return (
    <section id="themes" className="py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Bento Grid matching f_09 in Travel_Website.mp4 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        
        {/* Left Large Card (5 columns on lg) */}
        <div
          onClick={() => onSelectTheme('All')}
          className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[280px] sm:min-h-[340px] flex flex-col justify-center p-7 sm:p-10 cursor-pointer group shadow-md"
        >
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
            alt="Browse Packages Through Holiday Themes"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/45 transition-colors"></div>

          <div className="relative z-10 text-white max-w-xs">
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-[1.2] tracking-tight">
              Browse <br />
              Packages Through <br />
              <span className="text-[#4ADE80]">Holiday Themes</span>
            </h2>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTheme('All');
              }}
              className="mt-5 inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-900 px-4 py-2 rounded-lg text-xs font-bold shadow transition-all"
            >
              <span>Explore All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right 2x2 Grid of 4 Theme Cards (7 columns on lg) */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5">
          
          {/* 1. Beach Lovers */}
          <button
            type="button"
            onClick={() => onSelectTheme('Beach')}
            className={`relative rounded-2xl overflow-hidden h-40 sm:h-[162px] flex items-center justify-center p-4 group shadow-md transition-all ${
              activeTheme === 'Beach' ? 'ring-4 ring-[#22C55E]' : ''
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
              alt="Beach Lovers"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
            <span className="relative z-10 text-white font-serif text-xl sm:text-2xl font-bold tracking-wide drop-shadow-md text-center">
              Beach Lovers
            </span>
          </button>

          {/* 2. EXPLORE MOUNTAINS */}
          <button
            type="button"
            onClick={() => onSelectTheme('Mountains')}
            className={`relative rounded-2xl overflow-hidden h-40 sm:h-[162px] flex flex-col items-center justify-center p-4 group shadow-md transition-all ${
              activeTheme === 'Mountains' ? 'ring-4 ring-[#22C55E]' : ''
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
              alt="Explore Mountains"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
            <span className="relative z-10 text-[10px] font-bold uppercase tracking-widest text-amber-300 drop-shadow">
              EXPLORE
            </span>
            <span className="relative z-10 text-white font-extrabold text-lg sm:text-xl tracking-wider uppercase drop-shadow-md">
              MOUNTAINS
            </span>
          </button>

          {/* 3. Adventure */}
          <button
            type="button"
            onClick={() => onSelectTheme('Adventure')}
            className={`relative rounded-2xl overflow-hidden h-40 sm:h-[162px] flex items-center justify-center p-4 group shadow-md transition-all ${
              activeTheme === 'Adventure' ? 'ring-4 ring-[#22C55E]' : ''
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80"
              alt="Adventure"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/25 transition-colors"></div>
            <span className="relative z-10 text-white italic font-serif text-2xl sm:text-3xl font-bold drop-shadow-md">
              Adventure
            </span>
          </button>

          {/* 4. Temples / Heritage */}
          <button
            type="button"
            onClick={() => onSelectTheme('Honeymoon')}
            className={`relative rounded-2xl overflow-hidden h-40 sm:h-[162px] flex items-center justify-center p-4 group shadow-md transition-all ${
              activeTheme === 'Honeymoon' ? 'ring-4 ring-[#22C55E]' : ''
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80"
              alt="Temples & Culture"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/25 transition-colors"></div>
            <span className="relative z-10 text-white font-bold text-xl sm:text-2xl tracking-tight drop-shadow-md">
              Temples
            </span>
          </button>

        </div>
      </div>
    </section>
  );
}
