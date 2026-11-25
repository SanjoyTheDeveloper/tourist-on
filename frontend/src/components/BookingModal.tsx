'use client';

import React, { useState } from 'react';
import { X, Calendar, Users, CheckCircle2, ShieldCheck, Loader2 } from 'lucide-react';
import { TourPackage } from '@/types';
import { api } from '@/lib/api';

interface BookingModalProps {
  pkg: TourPackage | null;
  onClose: () => void;
  onSuccess: (bookingId: string) => void;
}

export default function BookingModal({ pkg, onClose, onSuccess }: BookingModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [loading, setLoading] = useState(false);

  if (!pkg) return null;

  const totalPrice = (pkg.price || 0) * guests;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !email || !phone || !travelDate) return;
    setLoading(true);

    try {
      const res = await api.createBooking({
        packageId: pkg.id,
        packageTitle: pkg.title,
        customerName,
        email,
        phone,
        travelDate,
        guests,
        status: 'Confirmed'
      });

      onSuccess(res.bookingId);
      onClose();
    } catch (err: any) {
      alert(`Booking submission error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200">
        
        {/* Header Preview of Package */}
        <div className="relative h-36 bg-slate-900 overflow-hidden">
          <img
            src={pkg.imageUrl}
            alt={pkg.title}
            className="w-full h-full object-cover opacity-60"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <span className="text-[10px] font-bold bg-[#065F46] px-2 py-0.5 rounded-full uppercase tracking-wider">
              {pkg.category}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold mt-1 truncate">{pkg.title}</h3>
            <p className="text-xs text-slate-200">{pkg.location} • {pkg.duration}</p>
          </div>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Sarah Jenkins"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#065F46]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. sarah@example.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#065F46]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +1 555-234-5678"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#065F46]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Travel Date *</label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#065F46]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Number of Guests</label>
            <div className="flex items-center gap-3">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setGuests(num)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    guests === num
                      ? 'bg-[#065F46] text-white border-[#065F46] shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing Summary */}
          <div className="p-3.5 bg-emerald-50/70 border border-emerald-100 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[11px] text-emerald-800 font-medium">Estimated Package Total:</span>
              <div className="text-lg font-black text-[#065F46]">
                ৳{totalPrice.toLocaleString('en-US')}
                <span className="text-xs font-normal text-slate-500"> ({guests} guests)</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Free Cancellation</span>
            </div>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-[#065F46] hover:bg-[#054d38] text-white py-3.5 rounded-2xl font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all active:scale-[0.99] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Confirming your reservation...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Booking & Reserve</span>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
}
