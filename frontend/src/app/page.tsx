'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PackageCarouselSection from '@/components/PackageCarouselSection';
import ThemeFilter from '@/components/ThemeFilter';
import HowItWorks from '@/components/HowItWorks';
import DreamNextTrip from '@/components/DreamNextTrip';
import Testimonials from '@/components/Testimonials';
import CallbackSection from '@/components/CallbackSection';
import BookingModal from '@/components/BookingModal';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';
import { TourPackage } from '@/types';
import { api } from '@/lib/api';

export default function HomePage() {
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [destination, setDestination] = useState('');
  const [category, setCategory] = useState('All');
  const [departureDate, setDepartureDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [activeTheme, setActiveTheme] = useState('All');

  // Modal & Toast state
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);
  const [toast, setToast] = useState<{ title: string; message: string; type?: 'success' | 'error' } | null>(null);

  const showToast = (title: string, message: string, type: 'success' | 'error' = 'success') => {
    setToast({ title, message, type });
    setTimeout(() => setToast(null), 4500);
  };

  const sortPackages = (data: TourPackage[]) => {
    return [...data].sort((a, b) => {
      const numA = parseInt(a.id.replace(/\D/g, ''), 10) || 0;
      const numB = parseInt(b.id.replace(/\D/g, ''), 10) || 0;
      const isNewA = numA > 10 ? 1 : 0;
      const isNewB = numB > 10 ? 1 : 0;
      if (isNewA !== isNewB) return isNewB - isNewA;
      if (isNewA === 1) return numB - numA;
      return numA - numB;
    });
  };

  const fetchPackages = async (cat?: string, search?: string, silent = false) => {
    if (!silent) setLoading(true);
    try {
      const data = await api.getPackages(cat, search);
      const sorted = sortPackages(data);
      setPackages(sorted);
      if ((!cat || cat === 'All') && !search && typeof window !== 'undefined') {
        sessionStorage.setItem('lw_packages_cache', JSON.stringify(sorted));
      }
    } catch (err) {
      console.warn('Could not fetch packages from API:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const cached = sessionStorage.getItem('lw_packages_cache');
      if (cached) {
        try {
          setPackages(JSON.parse(cached));
          setLoading(false);
          fetchPackages(category, destination, true);
          return;
        } catch {}
      }
    }
    fetchPackages(category, destination);
  }, []);

  const handleSearch = () => {
    fetchPackages(category, destination);
    const el = document.getElementById('international');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleThemeSelect = (theme: string) => {
    setActiveTheme(theme);
    if (theme === 'All') {
      fetchPackages('All', '');
    } else if (theme === 'Beach') {
      fetchPackages('All', 'beach');
    } else if (theme === 'Mountains') {
      fetchPackages('All', 'valley');
    } else if (theme === 'Adventure') {
      fetchPackages('All', 'safari');
    } else {
      fetchPackages('All', '');
    }
    const el = document.getElementById('international');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const internationalPackages = packages.filter(
    (p) => p.category?.toLowerCase() === 'international'
  );
  const domesticPackages = packages.filter(
    (p) => p.category?.toLowerCase() === 'domestic'
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Booking Modal */}
      <BookingModal
        pkg={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onSuccess={(bookingId) => {
          showToast(
            'Booking Confirmed!',
            `Your reservation (${bookingId}) has been saved successfully.`
          );
        }}
      />

      {/* Navbar */}
      <Navbar onOpenCallback={() => setCallbackModalOpen(true)} />

      <main className="flex-1">
        {/* 1. Hero Banner + Floating Search Bar */}
        <Hero
          destination={destination}
          setDestination={setDestination}
          category={category}
          setCategory={setCategory}
          departureDate={departureDate}
          setDepartureDate={setDepartureDate}
          guests={guests}
          setGuests={setGuests}
          onSearch={handleSearch}
        />

        {/* 2. Popular International Packages (4-Column Portrait Carousel) */}
        <PackageCarouselSection
          id="international"
          titlePrefix="Popular"
          highlightedText="International"
          highlightBgClass="bg-[#DCFCE7] text-[#166534]"
          titleSuffix="Packages"
          viewAllLabel="View All (200+)"
          packages={internationalPackages}
          loading={loading}
          onBook={(p) => setSelectedPackage(p)}
          onViewAll={() => fetchPackages('All', '')}
        />

        {/* 3. Browse Packages Through Holiday Themes (Bento Grid) */}
        <ThemeFilter
          activeTheme={activeTheme}
          onSelectTheme={handleThemeSelect}
        />

        {/* 4. Best Selling Packages Within Domestic (4-Column Portrait Carousel) */}
        <PackageCarouselSection
          id="domestic"
          titlePrefix="Best Selling Packages"
          highlightedText="Within Domestic"
          highlightBgClass="bg-[#FFEDD5] text-[#9A3412]"
          viewAllLabel="View All (200+)"
          packages={domesticPackages}
          loading={loading}
          onBook={(p) => setSelectedPackage(p)}
          onViewAll={() => fetchPackages('All', '')}
        />

        {/* 5. In 3 Easy Steps: How It Works */}
        <HowItWorks />

        {/* 6. Dream Your Next Trip (Asymmetric Bento Grid) */}
        <DreamNextTrip
          packages={packages}
          onBook={(p) => setSelectedPackage(p)}
          onExploreAdventure={() => handleThemeSelect('Adventure')}
        />

        {/* 7. Over 10 Lac+ Happy Customers */}
        <Testimonials />

        {/* 8. Did Not Find What You Are Looking For? Callback Banner & Modal */}
        <CallbackSection
          isModalOpen={callbackModalOpen}
          onOpenModal={() => setCallbackModalOpen(true)}
          onCloseModal={() => setCallbackModalOpen(false)}
          onSuccess={(msg) => showToast('Request Received!', msg)}
        />
      </main>

      {/* Dark Forest Footer */}
      <Footer />
    </div>
  );
}
