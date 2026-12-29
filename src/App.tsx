import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { Services } from './components/Services';
import { StyleFinder } from './components/StyleFinder';
import { Testimonials } from './components/Testimonials';
import { LocationCard } from './components/LocationCard';
import { BookingBarMobile } from './components/BookingBarMobile';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white selection:bg-[#DC2626] selection:text-white flex flex-col font-sans">
      {/* 1) Sticky Top Navbar */}
      <Navbar />

      <main className="flex-grow">
        {/* 2) Hero Section */}
        <Hero />

        {/* 3) Featured Cuts Gallery (Main Visual Focus) */}
        <Gallery />

        {/* Interactive Consultation / Style Matcher */}
        <StyleFinder />

        {/* 4) Services & Pricing Menu */}
        <Services />

        {/* 5) Client Reviews */}
        <Testimonials />

        {/* 5b) "Book Your Session" Location Card & Lounge Info */}
        <LocationCard />
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Sticky Quick Booking Bar */}
      <BookingBarMobile />
    </div>
  );
};

export default App;
