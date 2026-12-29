import React from 'react';
import { MapPin, Calendar, Clock, Navigation, Sparkles } from 'lucide-react';
import { KAI_SQUIRE_BOOKING_URL, SHOP_HOURS, LOCATION_NAME, LOCATION_CITY } from '../data/barberData';
import { SquireBadge } from './Icons';

export const LocationCard: React.FC = () => {
  return (
    <section id="location" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0C0C0C] scroll-mt-20 border-t border-neutral-900">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#DC2626]/8 blur-[140px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        {/* Main "Book Your Session" Location Card */}
        <div className="relative rounded-3xl bg-[#141414] border border-neutral-800 overflow-hidden shadow-2xl">
          {/* Top highlight bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-[#DC2626] to-transparent"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left Column: Details & Book CTA */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                {/* Location Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/60 border border-red-800/60 text-[#DC2626] text-xs font-mono font-bold tracking-wider uppercase mb-5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Reserve Your Chair</span>
                </div>

                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight mb-3">
                  Book Your Session
                </h2>

                <div className="text-lg sm:text-xl font-bold text-neutral-100 flex items-center gap-2 mb-6">
                  <span className="text-[#DC2626]">{LOCATION_CITY}</span>
                  <span className="text-neutral-500">•</span>
                  <span>{LOCATION_NAME}</span>
                </div>

                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
                  Step into Buffalo Joe's Barber Lounge for precision craftsmanship in a relaxed, modern environment. Malachi Garcia delivers sharp tapers, custom fades, and premium hot towel treatments with zero compromise.
                </p>

                {/* Hours Block */}
                <div className="space-y-3 mb-8 bg-neutral-900/70 border border-neutral-800/80 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 uppercase tracking-wider mb-2">
                    <Clock className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span>Barber Chair Hours</span>
                  </div>

                  {SHOP_HOURS.map((slot, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs sm:text-sm py-1.5 border-b border-neutral-800/60 last:border-0"
                    >
                      <span className="text-neutral-300 font-medium">{slot.day}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-mono">{slot.hours}</span>
                        {slot.status === 'High Demand' && (
                          <span className="text-[10px] font-bold text-red-400 bg-red-950/80 px-1.5 py-0.5 rounded">
                            Busy
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prominent Red "Book on Squire" CTA Button */}
              <div className="space-y-3 pt-2">
                <a
                  href={KAI_SQUIRE_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-3 py-4 px-8 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-base sm:text-lg font-bold tracking-wide transition-all duration-300 crimson-glow hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-red-950/50 cursor-pointer text-center"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book on Squire</span>
                  <SquireBadge className="w-4 h-4 text-white/90" />
                </a>

                <p className="text-center text-xs text-neutral-400 flex items-center justify-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Select service, choose your time, and lock in your chair instantly</span>
                </p>
              </div>
            </div>

            {/* Right Column: Visual Lounge Info & Directions */}
            <div className="lg:col-span-5 bg-neutral-950 p-6 sm:p-10 border-t lg:border-t-0 lg:border-l border-neutral-800 flex flex-col justify-between">
              <div>
                <div className="p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-red-950/60 border border-red-800/60 flex items-center justify-center text-[#DC2626]">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">
                        Buffalo Joe's Barber Lounge
                      </h4>
                      <p className="text-xs text-neutral-400">
                        2803 Central Street • Melissa, TX 75454
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    Centrally located in Melissa, Texas just off US-75. Easy access from Anna, McKinney, Prosper, and greater Collin County.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3 mb-6">
                  <p className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                    Chair Protocol & Guidelines:
                  </p>
                  <ul className="text-xs text-neutral-300 space-y-2">
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0"></span>
                      Arrive 5 minutes prior to scheduled chair time
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0"></span>
                      Clean hair for the sharpest razor work
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] shrink-0"></span>
                      Instant reservation & card payment through Squire
                    </li>
                  </ul>
                </div>
              </div>

              {/* Direct Maps / Navigation Link */}
              <a
                href="https://maps.apple.com/?q=Buffalo+Joe's+Barber+Lounge+Melissa+Texas"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white text-xs font-bold transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>Get Driving Directions to Buffalo Joe's</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
