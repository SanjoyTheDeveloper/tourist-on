'use client';

import React from 'react';
import { MapPin, Calendar, Clock, Users } from 'lucide-react';

interface HeroProps {
  destination: string;
  setDestination: (val: string) => void;
  category: string;
  setCategory: (val: string) => void;
  departureDate: string;
  setDepartureDate: (val: string) => void;
  guests: string;
  setGuests: (val: string) => void;
  onSearch: () => void;
}

export default function Hero({
  destination,
  setDestination,
  category,
  setCategory,
  departureDate,
  setDepartureDate,
  guests,
  setGuests,
  onSearch
}: HeroProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-10">
      {/* Wide Rounded Coastal Hero Banner matching video */}
      <div
        className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[420px] sm:min-h-[480px] flex flex-col justify-between p-6 sm:p-12 lg:p-16 shadow-xl bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.2) 60%, rgba(0, 0, 0, 0.1) 100%), url('https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=85')`
        }}
      >
        {/* Top / Center Headline */}
        <div className="relative z-10 max-w-2xl mt-4 sm:mt-8">
          <p className="text-xs sm:text-sm font-medium text-white/95 mb-2 drop-shadow">
            Make Your Hassle-Free Travel Plans Now!
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-md">
            To The World Of An <br />
            Incredible Vacation.
          </h1>
        </div>

        {/* Bottom Floating White Search Bar matching video */}
        <div className="relative z-20 mt-10">
          <p className="text-xs font-medium text-white/90 mb-2.5 drop-shadow">
            Where Would You Like To Go?
          </p>

          <div className="bg-white rounded-xl p-1.5 sm:p-2 shadow-2xl border border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-0 items-center">
              
              {/* 1. Type Destination */}
              <div className="flex items-center gap-2.5 px-3.5 py-2 border-b sm:border-b-0 sm:border-r border-slate-200">
                <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && onSearch()}
                  placeholder="Type Destination"
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 outline-none"
                />
              </div>

              {/* 2. Departure Date */}
              <div className="flex items-center gap-2.5 px-3.5 py-2 border-b sm:border-b-0 sm:border-r border-slate-200">
                <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <input
                  type="text"
                  onFocus={(e) => (e.target.type = 'date')}
                  onBlur={(e) => { if (!e.target.value) e.target.type = 'text'; }}
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  placeholder="Departure Date"
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 outline-none"
                />
              </div>

              {/* 3. Duration / Category */}
              <div className="flex items-center gap-2.5 px-3.5 py-2 border-b sm:border-b-0 sm:border-r border-slate-200">
                <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-700 outline-none cursor-pointer"
                >
                  <option value="All">Duration / All</option>
                  <option value="International">International</option>
                  <option value="Domestic">Domestic</option>
                </select>
              </div>

              {/* 4. Guests + Green Explore Now Button */}
              <div className="flex items-center justify-between gap-2 pl-3.5 pr-1 py-1">
                <div className="flex items-center gap-2 flex-1">
                  <Users className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-700 outline-none cursor-pointer"
                  >
                    <option value="1">Guests</option>
                    <option value="2">2 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="6+">6+ Guests</option>
                  </select>
                </div>

                <button
                  onClick={onSearch}
                  className="bg-[#22C55E] hover:bg-[#16A34A] text-white px-5 py-2.5 rounded-lg text-xs font-semibold shadow-sm transition-all active:scale-95 flex-shrink-0"
                >
                  Explore Now
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
