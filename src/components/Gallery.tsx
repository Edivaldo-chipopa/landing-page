import React, { useState } from 'react';
import { Scissors, ZoomIn, Calendar, Sparkles } from 'lucide-react';
import { GALLERY_CUTS, HaircutCut, KAI_SQUIRE_BOOKING_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/barberData';
import { LightboxModal } from './LightboxModal';
import { InstagramIcon } from './Icons';

export const Gallery: React.FC = () => {
  const [selectedCut, setSelectedCut] = useState<HaircutCut | null>(null);

  return (
    <section id="gallery" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0F0F0F] scroll-mt-20">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#DC2626]/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-[#DC2626] text-xs font-mono tracking-wider uppercase mb-4">
            <Scissors className="w-3.5 h-3.5" />
            <span>Featured Cuts Gallery • Main Visual Focus</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Featured Cuts <span className="text-[#DC2626]">Gallery</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-400">
            Real client transformations handcrafted in Melissa, Texas by Malachi Garcia. Razor-sharp tapers, textured flows, and precision fade transitions.
          </p>
        </div>

        {/* Large, high-impact 2x2 showcase grid with clean rounded frames & hover zoom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {GALLERY_CUTS.map((cut) => (
            <div
              key={cut.id}
              onClick={() => setSelectedCut(cut)}
              className="group relative bg-[#141414] rounded-2xl sm:rounded-3xl border border-neutral-800/90 overflow-hidden cursor-pointer transition-all duration-500 hover:border-[#DC2626] hover:shadow-2xl hover:shadow-red-950/20"
            >
              {/* Image Container with clean rounded frame, hover zoom, and exact object-cover object-top/object-center to prevent distortion or cropping */}
              <div className="relative aspect-[3/4] sm:aspect-[4/4.5] w-full overflow-hidden bg-neutral-950">
                <img
                  src={cut.image}
                  alt={`${cut.tag} by Malachi Garcia`}
                  className={`w-full h-full object-cover ${cut.objectPosition} transform transition-transform duration-700 ease-out group-hover:scale-105`}
                  loading={cut.photoNumber <= 2 ? 'eager' : 'lazy'}
                />

                {/* Dark Vignette Overlay for crisp typography */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/30 to-black/20 opacity-85 group-hover:opacity-75 transition-opacity duration-300"></div>

                {/* Exact Cut Style Tag - Top Left Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-950/90 border border-neutral-700/80 text-white font-bold text-xs sm:text-sm tracking-wide shadow-xl backdrop-blur-md group-hover:border-[#DC2626] group-hover:text-[#DC2626] transition-colors">
                    <span className="w-2 h-2 rounded-full bg-[#DC2626] animate-pulse"></span>
                    {cut.tag}
                  </span>
                </div>

                {/* Zoom Hint Indicator - Top Right */}
                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-9 h-9 rounded-full bg-black/80 border border-neutral-700 flex items-center justify-center text-white backdrop-blur-sm shadow-md">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Bottom Overlay Content */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 flex flex-col justify-end">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {cut.title}
                    </h3>
                    <span className="text-xs font-mono text-neutral-400">
                      Photo 0{cut.photoNumber}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2 mb-4 leading-relaxed">
                    {cut.description}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-neutral-800/80">
                    <div className="flex items-center gap-2 text-xs text-neutral-400 font-medium truncate">
                      <Sparkles className="w-3.5 h-3.5 text-[#DC2626] shrink-0" />
                      <span className="truncate">{cut.hairType}</span>
                    </div>

                    <a
                      href={KAI_SQUIRE_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold transition-all crimson-glow-sm shrink-0"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book Cut</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Footer Note with Instagram Link */}
        <div className="mt-10 p-4 sm:p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neutral-800/80 border border-neutral-700 flex items-center justify-center text-[#DC2626] shrink-0">
              <InstagramIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                Looking for more fresh cuts from Malachi?
              </p>
              <p className="text-xs text-neutral-400">
                Follow behind-the-chair reels and new client cuts on Instagram{' '}
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#DC2626] font-semibold underline underline-offset-2"
                >
                  {INSTAGRAM_HANDLE}
                </a>
              </p>
            </div>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold transition-colors shrink-0"
          >
            <span>View Instagram Feed</span>
            <span>→</span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal cut={selectedCut} onClose={() => setSelectedCut(null)} />
    </section>
  );
};
