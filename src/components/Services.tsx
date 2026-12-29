import React from 'react';
import { Clock, Calendar, Check, Flame, Star, Sparkles } from 'lucide-react';
import { SERVICES, KAI_SQUIRE_BOOKING_URL } from '../data/barberData';
import { SquireBadge } from './Icons';

export const Services: React.FC = () => {
  return (
    <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0C0C0C] scroll-mt-20 border-t border-b border-neutral-900">
      {/* Background radial accent */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#DC2626]/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-[#DC2626] text-xs font-mono tracking-wider uppercase mb-4">
            <Flame className="w-3.5 h-3.5" />
            <span>Menu & Transparent Rates</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Services & <span className="text-[#DC2626]">Pricing</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-400">
            Dedicated chair time, master craftsmanship, and top-shelf grooming products. Reserve your preferred slot online with instant Squire confirmation.
          </p>
        </div>

        {/* 5 Clean Dark Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const isFeatured = service.featured;
            const isPopular = service.popular;

            return (
              <div
                key={service.id}
                className={`relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
                  isFeatured
                    ? 'bg-gradient-to-b from-neutral-900 via-[#131313] to-[#0F0F0F] border-2 border-[#DC2626] shadow-2xl shadow-red-950/30 md:col-span-2 lg:col-span-1'
                    : isPopular
                    ? 'bg-[#141414] border border-[#DC2626]/60 hover:border-[#DC2626] shadow-lg'
                    : 'bg-[#141414] border border-neutral-800 hover:border-neutral-700'
                } group hover:-translate-y-1`}
              >
                {/* Badge if Popular or Featured */}
                {(isPopular || isFeatured || service.badge) && (
                  <div className="absolute -top-3 left-6">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase shadow-md ${
                        isFeatured
                          ? 'bg-[#DC2626] text-white crimson-glow-sm'
                          : isPopular
                          ? 'bg-red-950/90 text-red-200 border border-red-700/60'
                          : 'bg-neutral-800 text-neutral-300 border border-neutral-700'
                      }`}
                    >
                      {isFeatured ? (
                        <Star className="w-3 h-3 fill-white" />
                      ) : (
                        <Sparkles className="w-3 h-3 text-[#DC2626]" />
                      )}
                      {service.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Title & Duration Header */}
                  <div className="flex items-start justify-between gap-3 mb-4 pt-1">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {service.name}
                      </h3>
                      <div className="inline-flex items-center gap-1.5 mt-1 text-xs font-mono text-neutral-400">
                        <Clock className="w-3.5 h-3.5 text-[#DC2626]" />
                        <span>{service.duration}</span>
                      </div>
                    </div>

                    {/* Price Tag */}
                    <div className="text-right">
                      <span className="font-display text-3xl font-extrabold text-white">
                        {service.price}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Included bullets */}
                  <div className="space-y-2.5 mb-8">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300">
                        <div className="w-4 h-4 rounded-full bg-red-950/50 border border-red-800/60 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-[#DC2626]" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Book Button linking to Kai Garcia's Squire page */}
                <div className="pt-4 border-t border-neutral-800/80">
                  <a
                    href={KAI_SQUIRE_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${
                      isFeatured || isPopular
                        ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white crimson-glow-sm hover:scale-[1.02] active:scale-[0.98]'
                        : 'bg-neutral-900 hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-[#DC2626]'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book {service.name}</span>
                    <SquireBadge className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-9 h-9 rounded-xl bg-red-950/60 border border-red-800/60 flex items-center justify-center text-[#DC2626] shrink-0 mx-auto sm:mx-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Need a custom request or event styling?</p>
              <p className="text-xs text-neutral-400">Weddings, photoshoots, and VIP after-hours slots available by direct request.</p>
            </div>
          </div>

          <a
            href={KAI_SQUIRE_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold transition-colors shrink-0"
          >
            <span>View Full Schedule</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};
