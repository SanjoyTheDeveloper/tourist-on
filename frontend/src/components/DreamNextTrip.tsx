'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { TourPackage } from '@/types';

interface DreamNextTripProps {
  packages: TourPackage[];
  onBook: (pkg: TourPackage) => void;
  onExploreAdventure: () => void;
}

export default function DreamNextTrip({ packages, onBook, onExploreAdventure }: DreamNextTripProps) {
  // Display top 4 real packages from the database
  const topFour = packages.slice(0, 4);

  return (
    <section className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          Dream <span className="text-[#16A34A]">Your Next Trip</span>
        </h2>
        <p className="text-xs font-bold text-slate-700 mt-1">
          Travellers&apos; Choice: Most Visited Places
        </p>
      </div>

      {/* 3-Column Asymmetric Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        
        {/* Left 2 Columns: 2x2 Grid of 4 Real Trending Packages from Database */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {topFour.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => onBook(pkg)}
              className="group relative h-44 sm:h-48 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all bg-slate-900"
            >
              <img
                src={pkg.imageUrl}
                alt={pkg.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/30"></div>

              {/* Top Row: Trending Badge & Price */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="bg-[#EF4444] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md shadow">
                  Trending
                </span>
                <div className="text-right text-white">
                  <div className="text-xs font-extrabold">
                    ৳{pkg.price ? pkg.price.toLocaleString('en-US') : '0'}
                  </div>
                  <div className="text-[9px] text-white/80">Onwards</div>
                </div>
              </div>

              {/* Bottom Left: Location & Duration */}
              <div className="absolute bottom-3.5 left-3.5 text-white">
                <h3 className="text-lg font-extrabold leading-tight drop-shadow">{pkg.location}</h3>
                <p className="text-[11px] text-white/85">{pkg.duration}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Tall "Explore All Adventure Packages" Card */}
        <div
          onClick={onExploreAdventure}
          className="relative rounded-2xl overflow-hidden min-h-[260px] lg:min-h-full flex flex-col justify-center p-7 sm:p-8 cursor-pointer group shadow-md hover:shadow-xl transition-all"
        >
          <img
            src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=900&q=80"
            alt="Explore All Adventure Packages"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/45 group-hover:bg-black/35 transition-colors"></div>

          <div className="relative z-10 text-white">
            <h3 className="text-2xl sm:text-3xl font-extrabold leading-[1.15] tracking-tight drop-shadow">
              Explore All <br />
              <span className="text-[#EF4444]">Adventure</span> <br />
              Packages
            </h3>
            <button
              type="button"
              className="mt-5 inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-900 px-4 py-2 rounded-lg text-xs font-bold shadow transition-all"
            >
              <span>Explore All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
