import React from 'react';
import { Scissors, ExternalLink, ArrowUp } from 'lucide-react';
import { KAI_SQUIRE_BOOKING_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, LOCATION_NAME, LOCATION_CITY } from '../data/barberData';
import { InstagramIcon, SquireBadge } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0A0A0A] border-t border-neutral-900 pt-16 pb-24 md:pb-16 px-4 sm:px-6 lg:px-8 text-neutral-400">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-neutral-800/80">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#DC2626]">
                <Scissors className="w-5 h-5 -rotate-45" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white tracking-tight">
                  Malachi Garcia
                </h3>
                <p className="text-xs font-mono text-neutral-400">
                  <span className="text-[#DC2626]">@</span>lacemeupkai_
                </p>
              </div>
            </div>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Independent Barber & Precision Cut Specialist located inside {LOCATION_NAME} in {LOCATION_CITY}. Delivering sharp tapers, custom drop fades, and luxury hot towel services.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-[#DC2626] text-neutral-300 hover:text-white text-xs transition-colors"
              >
                <InstagramIcon className="w-4 h-4 text-[#DC2626]" />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>

              <a
                href={KAI_SQUIRE_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-800/40 hover:border-[#DC2626] text-red-300 hover:text-white text-xs transition-colors"
              >
                <SquireBadge className="w-3.5 h-3.5" />
                <span>Squire Verified</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Featured Cuts Gallery
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services & Pricing
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">
                  Location & Hours
                </a>
              </li>
              <li>
                <a
                  href={KAI_SQUIRE_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#DC2626] hover:text-red-400 font-medium inline-flex items-center gap-1"
                >
                  Book on Squire <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Policies */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              Shop Location
            </h4>
            <p className="text-sm text-neutral-300 font-medium">
              Buffalo Joe's Barber Lounge
            </p>
            <p className="text-xs text-neutral-400 mt-1">
              2803 Central Street • Melissa, Texas 75454
            </p>
            <p className="text-xs text-neutral-500 mt-3 leading-relaxed">
              Appointments prioritized via Squire. Walk-ins subject to availability.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Malachi Garcia (@lacemeupkai_). All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span className="text-neutral-600 font-mono text-[11px]">
              Solo Pro Express Website
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
