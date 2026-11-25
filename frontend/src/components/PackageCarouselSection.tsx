'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TourPackage } from '@/types';

interface PackageCarouselSectionProps {
  id: string;
  titlePrefix: string;
  highlightedText: string;
  highlightBgClass: string;
  titleSuffix?: string;
  viewAllLabel: string;
  packages: TourPackage[];
  loading: boolean;
  onBook: (pkg: TourPackage) => void;
  onViewAll: () => void;
}

export default function PackageCarouselSection({
  id,
  titlePrefix,
  highlightedText,
  highlightBgClass,
  titleSuffix = '',
  viewAllLabel,
  packages,
  loading,
  onBook,
  onViewAll
}: PackageCarouselSectionProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const visiblePackages = showAll
    ? packages
    : packages.slice(startIndex, startIndex + 4).length > 0
      ? packages.slice(startIndex, startIndex + 4)
      : packages.slice(0, 4);

  const canPrev = startIndex > 0;
  const canNext = startIndex + 4 < packages.length;

  const handlePrev = () => {
    if (canPrev) setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    if (canNext) setStartIndex((prev) => Math.min(packages.length - 4, prev + 1));
  };

  return (
    <section id={id} className="py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-6 gap-4">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          {titlePrefix}{' '}
          <span className={`${highlightBgClass} px-2 py-0.5 rounded-md`}>
            {highlightedText}
          </span>
          {titleSuffix ? ` ${titleSuffix}` : ''}
        </h2>

        <button
          onClick={() => {
            setShowAll(!showAll);
            onViewAll();
          }}
          className="bg-[#18181B] hover:bg-black text-white px-4 py-2 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all active:scale-95 flex-shrink-0"
        >
          <span>{showAll ? 'Show Carousel' : viewAllLabel}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Cards Row with Carousel Arrows */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-72 sm:h-80 bg-slate-100 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : visiblePackages.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-sm text-slate-500">
          No packages found matching your search.
        </div>
      ) : (
        <div className="relative">
          {/* Left Circular Arrow */}
          {!showAll && canPrev && (
            <button
              onClick={handlePrev}
              aria-label="Previous packages"
              className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white text-slate-700 hover:text-black shadow-lg border border-slate-200 items-center justify-center transition-transform hover:scale-110"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {/* 4-Column Portrait Photo Cards matching video */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visiblePackages.map((pkg) => (
              <div
                key={pkg.id}
                onClick={() => onBook(pkg)}
                className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 bg-slate-900"
              >
                {/* Full-bleed Photo */}
                <img
                  src={pkg.imageUrl}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Top & Bottom Dark Scrims */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35"></div>

                {/* Top Left: Package Count / Duration */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-white">
                  <span className="text-[11px] font-medium text-white/90 drop-shadow">
                    {pkg.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-black/35 backdrop-blur-sm px-2 py-0.5 rounded-full">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    {pkg.rating?.toFixed(1) || '4.8'}
                  </span>
                </div>

                {/* Bottom Overlay: Location + Price + Hover Book CTA */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-extrabold tracking-tight leading-tight drop-shadow">
                    {pkg.location}
                  </h3>
                  <p className="text-[11px] text-white/80 line-clamp-1 mt-0.5">
                    {pkg.title}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="text-xs font-bold text-white">
                      ৳{pkg.price ? pkg.price.toLocaleString('en-US') : '0'}{' '}
                      <span className="font-normal text-white/75 text-[10px]">Onwards</span>
                    </div>
                    <span className="text-[11px] font-bold bg-[#22C55E] group-hover:bg-[#16A34A] text-white px-3 py-1 rounded-md shadow transition-colors">
                      Book Now
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Circular Arrow */}
          {!showAll && canNext && (
            <button
              onClick={handleNext}
              aria-label="Next packages"
              className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white text-slate-700 hover:text-black shadow-lg border border-slate-200 items-center justify-center transition-transform hover:scale-110"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
