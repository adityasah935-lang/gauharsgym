import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { PROGRAMS } from '../data/gymData';
import { ProgramItem } from '../types';

interface ProgramsSectionProps {
  onOpenEnquiry: (interest?: string) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="programs" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-t border-zinc-900">
      {/* Background radial glow */}
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-[#FF6321]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF6321]/10 border border-[#FF6321]/30 text-[#FF6321] text-xs font-semibold uppercase tracking-widest mb-3">
              <Dumbbell className="w-3.5 h-3.5" />
              <span>SPECIALIZED DISCIPLINES</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-none">
              FIND YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6321] via-amber-400 to-[#FF6321]">
                TRAINING.
              </span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-zinc-400 text-sm max-w-md">
            Whether you want to build maximum lifting strength, transform your physique, or burn fat, our programs are engineered for results.
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {PROGRAMS.map((prog: ProgramItem, index: number) => {
            // Asymmetrical span logic: Feature first 2 programs wider
            const isFeatured = index === 0 || index === 1;
            const colSpan = isFeatured ? 'md:col-span-6' : 'md:col-span-4';

            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: EASE_CINEMATIC }}
                className={`${colSpan} group relative rounded-2xl bg-[#121216] border border-zinc-800/90 overflow-hidden shadow-xl hover:border-[#FF6321]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#FF6321]/10 flex flex-col justify-between`}
              >
                {/* Image Container */}
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <img
                    src={prog.image}
                    alt={prog.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/40 to-transparent transition-opacity duration-500" />

                  {/* Badge */}
                  {prog.badge && (
                    <div className="absolute top-4 left-4 inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-[#FF6321] text-white font-display text-[11px] font-bold uppercase tracking-widest shadow-lg orange-glow-sm">
                      <Sparkles className="w-3 h-3" />
                      <span>{prog.badge}</span>
                    </div>
                  )}

                  {/* Category Pill */}
                  <div className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-zinc-300 text-[11px] font-semibold uppercase tracking-wider border border-white/10">
                    {prog.category}
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6 flex-1 flex flex-col justify-between -mt-6 relative z-10">
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase text-white group-hover:text-[#FF6321] transition-colors mb-2">
                      {prog.name}
                    </h3>

                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4">
                      {prog.description}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-1.5 mb-6">
                      {prog.highlights.map((item, i) => (
                        <li key={i} className="flex items-center space-x-2 text-xs text-zinc-300">
                          <CheckCircle className="w-3.5 h-3.5 text-[#FF6321] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Enquire CTA Button */}
                  <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                    <button
                      onClick={() => onOpenEnquiry(prog.name)}
                      className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 group-hover:bg-[#FF6321] border border-zinc-700/80 group-hover:border-[#FF6321] text-zinc-200 group-hover:text-white font-display font-semibold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>ENQUIRE NOW</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#FF6321] group-hover:text-white transition-transform group-hover:translate-x-1 duration-300" />
                    </button>
                  </div>
                </div>

                {/* Bottom subtle accent line reveal */}
                <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#FF6321] via-amber-400 to-[#FF6321] transition-all duration-500 ease-out" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

