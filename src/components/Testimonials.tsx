import React from 'react';
import { Star, ShieldCheck, Quote, ThumbsUp } from 'lucide-react';
import { TESTIMONIALS } from '../data/barberData';

export const Testimonials: React.FC = () => {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0F0F0F] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#DC2626]/5 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-[#DC2626] text-xs font-mono tracking-wider uppercase mb-4">
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>Chair Feedback</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Client <span className="text-[#DC2626]">Reviews</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-400">
            Real feedback from clients who trust Malachi Garcia with their regular taper, fade, and signature styling in Melissa, Texas.
          </p>
        </div>

        {/* 3 Clean 5-Star Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-[#141414] border border-neutral-800/90 hover:border-neutral-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-950/10 group"
            >
              {/* Quote icon mark */}
              <div className="absolute top-6 right-6 text-neutral-800 group-hover:text-neutral-700 transition-colors pointer-events-none">
                <Quote className="w-8 h-8 opacity-40" />
              </div>

              <div>
                {/* 5-Star Rating Row */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#DC2626] text-[#DC2626]"
                    />
                  ))}
                  <span className="ml-2 text-xs font-mono font-bold text-neutral-300">
                    5.0 / 5.0
                  </span>
                </div>

                {/* Service Tag */}
                <div className="inline-block px-2.5 py-1 rounded bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-[#DC2626] uppercase tracking-wide mb-4">
                  Cut: {review.cutType}
                </div>

                {/* Review Text */}
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>
              </div>

              {/* Client Info Footer */}
              <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">
                    {review.name}
                  </h4>
                  <p className="text-xs text-neutral-400">
                    {review.location}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-400 bg-emerald-950/30 border border-emerald-800/40 px-2 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Client</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
