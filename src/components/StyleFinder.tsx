import React, { useState } from 'react';
import { Sparkles, Calendar, Check, ArrowRight } from 'lucide-react';
import { KAI_SQUIRE_BOOKING_URL } from '../data/barberData';

export const StyleFinder: React.FC = () => {
  const [hairType, setHairType] = useState<'straight' | 'curly' | 'wavy'>('straight');
  const [goal, setGoal] = useState<'fade' | 'flow' | 'crop'>('fade');

  const recommendations = {
    'straight-fade': {
      title: 'High Skin Fade & Hard Part',
      service: 'Haircut (30 min - $48)',
      description: 'Ultra-crisp razor line part with a smooth skin drop fade. Perfect for straight hair that needs clean, defined structure.',
    },
    'straight-flow': {
      title: 'Clean Low Taper Fade',
      service: 'Haircut (30 min - $48)',
      description: 'Structured crop with forward-textured fringe and a clean taper around the ear.',
    },
    'straight-crop': {
      title: 'Clean Low Taper Fade',
      service: 'Haircut (30 min - $48)',
      description: 'Matte-styled crop top with razor edge and low neckline blend.',
    },
    'curly-fade': {
      title: 'Curly Taper & Sharp Lineup',
      service: 'Haircut (30 min - $48)',
      description: 'Razor-sharp forehead edge with low taper fade that lets your natural curls shine with zero frizz.',
    },
    'curly-flow': {
      title: 'Curly Taper & Sharp Lineup',
      service: 'Haircut (30 min - $48)',
      description: 'Natural curly volume on top framed by tight temple lineups and soft neck taper.',
    },
    'curly-crop': {
      title: 'Curly Taper & Sharp Lineup',
      service: 'Haircut (30 min - $48)',
      description: 'Clean geometry on the perimeter with full textured curls on top.',
    },
    'wavy-fade': {
      title: 'High Skin Fade & Hard Part',
      service: 'Haircut (30 min - $48)',
      description: 'Balanced comb-over taper fade that transitions smoothly into natural wavy texture.',
    },
    'wavy-flow': {
      title: 'Textured Flow & Taper',
      service: 'Haircut (30 min - $48)',
      description: 'Organic flow layered through the crown and nape, framed with a clean low temple taper and natural neckline drape.',
    },
    'wavy-crop': {
      title: 'Textured Flow & Taper',
      service: 'Haircut (30 min - $48)',
      description: 'Layered shear work that controls wave weight while keeping natural flow and clean sideburns.',
    },
  };

  const key = `${hairType}-${goal}` as keyof typeof recommendations;
  const match = recommendations[key];

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 bg-[#0F0F0F]">
      <div className="max-w-4xl mx-auto rounded-3xl bg-[#141414] border border-neutral-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        {/* Subtle accent border top */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#DC2626] to-transparent"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#DC2626] uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Haircut Style Matcher</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Not sure which cut fits your hair?
            </h3>
            <p className="text-sm text-neutral-400 mt-1">
              Select your texture and desired style for Malachi's expert recommendation:
            </p>
          </div>

          <span className="hidden sm:inline-block text-xs font-mono text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full">
            Instant Match
          </span>
        </div>

        {/* Step 1: Hair Texture */}
        <div className="mb-6">
          <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
            1. Your Hair Texture
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {(['straight', 'wavy', 'curly'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setHairType(type)}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold capitalize transition-all cursor-pointer ${
                  hairType === type
                    ? 'bg-[#DC2626] text-white crimson-glow-sm shadow-md'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Goal */}
        <div className="mb-8">
          <label className="block text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
            2. Your Desired Look
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'fade', label: 'Skin Fade' },
              { id: 'flow', label: 'Textured Flow' },
              { id: 'crop', label: 'Low Taper Fade' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setGoal(item.id as any)}
                className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  goal === item.id
                    ? 'bg-[#DC2626] text-white crimson-glow-sm shadow-md'
                    : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Result Match Box */}
        <div className="p-5 sm:p-6 rounded-2xl bg-neutral-950/80 border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#DC2626] uppercase font-bold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Recommended Cut:
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300 font-mono">
                {match.service}
              </span>
            </div>
            <h4 className="font-display text-xl font-bold text-white">
              {match.title}
            </h4>
            <p className="text-xs sm:text-sm text-neutral-300 max-w-xl">
              {match.description}
            </p>
          </div>

          <a
            href={KAI_SQUIRE_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-bold crimson-glow-sm shrink-0 transition-transform active:scale-95 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book on Squire</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
