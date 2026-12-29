import React from 'react';
import { Calendar, ChevronDown, Sparkles, MapPin, CheckCircle2, ShieldCheck, Scissors } from 'lucide-react';
import { KAI_SQUIRE_BOOKING_URL, LOCATION_FULL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/barberData';
import { SquireBadge } from './Icons';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0F0F0F]">
      {/* Background glow effects & moody textures */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle radial red glow from top center */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#DC2626]/12 blur-[120px] rounded-full"></div>
        {/* Deep obsidian gradient */}
        <div className="absolute inset-0 bg-radial from-transparent via-[#0F0F0F]/60 to-[#0F0F0F]"></div>
        {/* Subtle dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        ></div>
      </div>

      <div className="relative max-w-5xl mx-auto text-center z-10 flex flex-col items-center">
        {/* Location Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-neutral-900/90 border border-neutral-800 backdrop-blur-md shadow-xl mb-6 sm:mb-8 group hover:border-[#DC2626]/50 transition-colors">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#DC2626]"></span>
          </span>
          <MapPin className="w-4 h-4 text-[#DC2626]" />
          <span className="text-xs sm:text-sm font-semibold tracking-wide text-neutral-200">
            {LOCATION_FULL}
          </span>
        </div>

        {/* Barber Persona Tag */}
        <div className="flex items-center justify-center gap-2 text-xs font-mono tracking-widest uppercase text-neutral-400 mb-4">
          <span className="text-[#DC2626] font-semibold">Malachi Garcia</span>
          <span>•</span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors underline decoration-[#DC2626]/40 underline-offset-4"
          >
            {INSTAGRAM_HANDLE}
          </a>
        </div>

        {/* Bold Headline */}
        <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-7xl tracking-tight text-white max-w-4xl leading-[1.08] mb-6">
          Taper, Fade &{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-[#DC2626]">
            Precision Cut
          </span>{' '}
          Specialist
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl text-neutral-300 max-w-3xl font-normal leading-relaxed mb-10">
          Book with me to change your look. Clean tapers, textured crops, and sharp fades in Melissa, Texas—reserve your chair in seconds.
        </p>

        {/* Call-to-Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-12">
          {/* Primary Crimson-Red CTA Button */}
          <a
            href={KAI_SQUIRE_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-base sm:text-lg font-bold tracking-wide transition-all duration-300 crimson-glow hover:scale-105 active:scale-95 shadow-xl shadow-red-950/40 cursor-pointer"
          >
            <Calendar className="w-5 h-5 transition-transform group-hover:rotate-12" />
            <span>Book Your Chair</span>
            <span className="inline-flex items-center gap-1 text-xs bg-red-950/80 border border-red-800/80 px-2 py-0.5 rounded text-white font-mono">
              <SquireBadge className="w-3 h-3 text-red-300" />
              Squire
            </span>
          </a>

          {/* Secondary CTA Button */}
          <a
            href="#gallery"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl bg-neutral-900/80 hover:bg-neutral-800/90 border border-neutral-800 hover:border-neutral-700 text-white text-base sm:text-lg font-semibold tracking-wide transition-all duration-200"
          >
            <span>See My Cuts</span>
            <ChevronDown className="w-4 h-4 text-[#DC2626]" />
          </a>
        </div>

        {/* Trust Badges & Booking Guarantee Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-3xl w-full text-left">
          <div className="p-3.5 rounded-xl bg-neutral-950/70 border border-neutral-800/80 backdrop-blur-sm flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-white">Direct on Squire</p>
              <p className="text-[11px] text-neutral-400">Instant chair confirmation</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-950/70 border border-neutral-800/80 backdrop-blur-sm flex items-start gap-3">
            <Scissors className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-white">Precision Detail</p>
              <p className="text-[11px] text-neutral-400">Razor sharp lineups</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-950/70 border border-neutral-800/80 backdrop-blur-sm flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-white">Dedicated Slot</p>
              <p className="text-[11px] text-neutral-400">No double booking</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-950/70 border border-neutral-800/80 backdrop-blur-sm flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-white">Lounge Experience</p>
              <p className="text-[11px] text-neutral-400">Buffalo Joe's Melissa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
