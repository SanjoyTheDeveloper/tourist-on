'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const reviews = [
    {
      name: 'Rishikesh Thakur',
      subtitle: 'Maldives Luxury Escape',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      comment:
        "Our 5-day trip to Maldives was flawlessly organized. From the speedboat transfers to the overwater villa, Let's Wander made our vacation completely stress-free and unforgettable."
    },
    {
      name: 'Anika Rahman',
      subtitle: 'Sajek Valley Cloud Kingdom',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
      comment:
        "Sajek Valley was breathtaking! Our cottage bookings, sunset viewpoints, and private transport were arranged with incredible care. Easily the best travel service we have used."
    },
    {
      name: 'David & Emily',
      subtitle: 'Paris Romance & Swiss Alps',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      comment:
        'Top-tier service throughout our 7-day Europe tour. The mountain rail passes and boutique hotel stays exceeded every expectation we had.'
    }
  ];

  const current = reviews[index];

  return (
    <section id="testimonials" className="py-8 sm:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#FFF9E6] rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side: Big Green Quote + Over 10 Lac+ Happy Customers */}
          <div className="lg:col-span-5">
            {/* Green Double Quote Icon */}
            <div className="text-5xl font-black text-[#22C55E] leading-none mb-3 select-none font-serif">
              &ldquo;
            </div>
            <p className="text-[11px] font-medium text-slate-600 mb-2">
              See What Our Customers Says About Us
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
              Over 10 Lac+ <br />
              <span className="inline-block bg-[#FACC15] px-2.5 py-0.5 mt-1 rounded-sm">
                Happy Customers
              </span>
            </h2>
          </div>

          {/* Right Side: Single White Testimonial Card with < > Arrows */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm relative text-center">
              {/* Top-Right Prev/Next Arrows */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <button
                  onClick={() => setIndex((prev) => (prev - 1 + reviews.length) % reviews.length)}
                  aria-label="Previous testimonial"
                  className="w-7 h-7 rounded-full border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIndex((prev) => (prev + 1) % reviews.length)}
                  aria-label="Next testimonial"
                  className="w-7 h-7 rounded-full border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Centered Avatar with Yellow Ring */}
              <div className="w-14 h-14 rounded-full bg-[#FACC15] p-0.5 mx-auto mb-3 overflow-hidden shadow-sm">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>

              <h3 className="text-sm font-bold text-slate-900">{current.name}</h3>
              <p className="text-[11px] text-slate-400 mb-4">{current.subtitle}</p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
                {current.comment}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
