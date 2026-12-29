import React from 'react';
import { Calendar } from 'lucide-react';
import { KAI_SQUIRE_BOOKING_URL, LOCATION_NAME } from '../data/barberData';
import { SquireBadge } from './Icons';

export const BookingBarMobile: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F0F0F]/95 backdrop-blur-md border-t border-neutral-800 p-3 px-4 shadow-[0_-10px_25px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-between gap-3">
        <div className="truncate">
          <p className="text-xs font-bold text-white truncate">Malachi Garcia</p>
          <p className="text-[10px] text-neutral-400 truncate">{LOCATION_NAME} • Melissa, TX</p>
        </div>

        <a
          href={KAI_SQUIRE_BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold tracking-wide crimson-glow-sm shadow-md shrink-0 cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book on Squire</span>
          <SquireBadge className="w-3 h-3 text-white/90" />
        </a>
      </div>
    </div>
  );
};
