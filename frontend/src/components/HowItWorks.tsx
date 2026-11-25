'use client';

import React from 'react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Select Your Package',
      desc: 'Browse curated international and domestic packages tailored to your dates, group size, and travel style.'
    },
    {
      num: '02',
      title: 'Get Multiple Free Quotes',
      desc: 'Compare transparent itineraries, hotel options, and guided experiences prepared by destination experts.'
    },
    {
      num: '03',
      title: 'Customize & Book',
      desc: 'Personalize every detail of your trip and confirm instantly with zero hidden charges.'
    }
  ];

  return (
    <section id="how-it-works" className="py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#0B5334] rounded-2xl sm:rounded-3xl px-6 sm:px-12 lg:px-16 py-10 sm:py-14 text-white shadow-xl">
        
        {/* Centered Header */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-[11px] font-medium text-emerald-200/90 mb-1">
            In 3 Easy Steps
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            How It Works
          </h2>
        </div>

        {/* 3 Columns with Large Watermark Numbers matching f_11 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {steps.map((s) => (
            <div key={s.num} className="relative pt-5">
              {/* Giant Watermark Number */}
              <span className="absolute -top-3 left-0 text-6xl sm:text-7xl font-black text-white/10 select-none leading-none pointer-events-none">
                {s.num}
              </span>
              <div className="relative z-10">
                <h3 className="text-sm sm:text-base font-bold text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-xs text-emerald-100/80 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
