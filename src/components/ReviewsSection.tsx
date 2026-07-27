import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquareQuote, ExternalLink, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, REVIEWS } from '../data/gymData';

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#0A0A0A] relative border-t border-zinc-900 overflow-hidden">
      {/* Background glow */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[500px] h-[250px] bg-[#FF6321]/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-3">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>VERIFIED GOOGLE REVIEWS</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-none">
              WHAT OUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-[#FF6321] to-amber-500">
                MEMBERS SAY.
              </span>
            </h2>
          </div>

          <div className="mt-6 md:mt-0 flex flex-col items-start md:items-end">
            <div className="flex items-center space-x-2 mb-2">
              <div className="font-display text-4xl font-bold text-white">
                {BUSINESS_INFO.googleRating}
              </div>
              <div className="flex text-amber-400 space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400" />
                ))}
              </div>
            </div>
            <p className="text-xs text-zinc-400 font-medium">
              Based on <span className="text-white font-bold">{BUSINESS_INFO.googleReviewCount}+ authentic reviews</span> on Google Maps
            </p>
          </div>
        </motion.div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {REVIEWS.map((rev, index) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: EASE_CINEMATIC }}
              className="rounded-2xl bg-[#121216] border border-zinc-800 p-6 flex flex-col justify-between hover:border-[#FF6321]/40 transition-all duration-300 shadow-xl group hover:-translate-y-1.5"
            >
              <div>
                {/* Header info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6321] to-amber-600 text-white font-display font-bold flex items-center justify-center text-sm shadow-md">
                      {rev.initials}
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-white group-hover:text-[#FF6321] transition-colors">
                        {rev.author}
                      </h4>
                      <span className="text-[11px] text-zinc-500">{rev.timeAgo}</span>
                    </div>
                  </div>
                  <div className="p-1.5 rounded-lg bg-[#FF6321]/10 text-[#FF6321]">
                    <MessageSquareQuote className="w-4 h-4" />
                  </div>
                </div>

                {/* Stars */}
                <div className="flex text-amber-400 space-x-1 mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Verified badge footer */}
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center space-x-1.5 text-[11px] text-zinc-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Google Local Guide</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Reviews on Google Maps Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
          className="text-center"
        >
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-zinc-900 hover:bg-zinc-800 text-white font-display font-semibold text-sm uppercase tracking-wider py-3.5 px-8 rounded-xl border border-zinc-700/80 hover:border-[#FF6321] transition-all shadow-lg cursor-pointer active:scale-95"
          >
            <span>VIEW ALL 233+ REVIEWS ON GOOGLE MAPS</span>
            <ExternalLink className="w-4 h-4 text-[#FF6321]" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

