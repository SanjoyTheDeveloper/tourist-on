'use client';

import React from 'react';
import { Clock, Star, MapPin, ArrowRight } from 'lucide-react';
import { TourPackage } from '@/types';

interface PackageCardProps {
  pkg: TourPackage;
  onBook: (pkg: TourPackage) => void;
}

export default function PackageCard({ pkg, onBook }: PackageCardProps) {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between">
      {/* Image Thumbnail Container */}
      <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-slate-100">
        <img
          src={pkg.imageUrl}
          alt={pkg.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Category Pill Tag */}
        <div className="absolute top-3.5 left-3.5">
          <span className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-sm backdrop-blur-md ${
            pkg.category === 'International' 
              ? 'bg-slate-900/80 text-white' 
              : 'bg-[#065F46]/85 text-white'
          }`}>
            {pkg.category}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-3.5 right-3.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1 text-[11px] font-extrabold text-slate-800">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span>{pkg.rating?.toFixed(1) || '4.8'}</span>
        </div>

        {/* Location pill on bottom left of image */}
        <div className="absolute bottom-3.5 left-3.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 text-white text-xs font-semibold">
          <MapPin className="w-3 h-3 text-emerald-400" />
          <span>{pkg.location}</span>
        </div>
      </div>

      {/* Card Content Details */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
        <div>
          {/* Duration Badge */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2">
            <Clock className="w-3.5 h-3.5 text-[#065F46]" />
            <span>{pkg.duration}</span>
          </div>

          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#065F46] transition-colors line-clamp-1">
            {pkg.title}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
            Experience signature guided tours, luxury airport transfers, and premium accommodations.
          </p>
        </div>

        {/* Price & Book Action */}
        <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Starting at</span>
            <div className="text-lg sm:text-xl font-black text-slate-900">
              ৳{pkg.price ? pkg.price.toLocaleString('en-US') : '0'}
              <span className="text-xs font-normal text-slate-400"> /person</span>
            </div>
          </div>

          <button
            onClick={() => onBook(pkg)}
            className="flex items-center gap-1.5 bg-[#065F46] hover:bg-[#054d38] text-white px-4 py-2.5 rounded-full text-xs font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <span>Book Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
