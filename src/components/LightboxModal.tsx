import React from 'react';
import { X, Calendar, Scissors, Sparkles } from 'lucide-react';
import { HaircutCut, KAI_SQUIRE_BOOKING_URL } from '../data/barberData';
import { SquireBadge } from './Icons';

interface LightboxModalProps {
  cut: HaircutCut | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ cut, onClose }) => {
  if (!cut) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-cut-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#141414] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700 text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image side - no distortion, perfect object-cover and alignment */}
        <div className="md:w-3/5 bg-neutral-950 flex items-center justify-center relative min-h-[350px] md:min-h-[500px]">
          <img
            src={cut.image}
            alt={cut.title}
            className={`w-full h-full max-h-[580px] object-cover ${cut.objectPosition}`}
          />
          {/* Tag over image */}
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#DC2626]/70 text-[#DC2626] font-bold text-xs uppercase tracking-wider">
              <Scissors className="w-3.5 h-3.5" />
              {cut.tag}
            </span>
          </div>
        </div>

        {/* Details side */}
        <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-neutral-800">
          <div>
            <div className="text-xs font-mono text-[#DC2626] uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Photo 0{cut.photoNumber} • Real Haircut
            </div>
            <h3 id="modal-cut-title" className="font-display text-2xl font-bold text-white mb-3">
              {cut.title}
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed mb-6">
              {cut.description}
            </p>

            <div className="space-y-3 mb-6">
              <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
                <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-wide">
                  Ideal Hair Type
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  {cut.hairType}
                </p>
              </div>

              <div className="p-3 rounded-lg bg-neutral-900/60 border border-neutral-800">
                <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-wide">
                  Barber Technique
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  {cut.technique}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-800/80">
            <p className="text-xs text-neutral-400 mb-3 text-center sm:text-left">
              Want this exact cut? Book a chair with Malachi Garcia at Buffalo Joe's Barber Lounge.
            </p>
            <a
              href={KAI_SQUIRE_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-sm crimson-glow-sm transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book This Style on Squire</span>
              <SquireBadge className="w-3.5 h-3.5 text-white/80 ml-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
