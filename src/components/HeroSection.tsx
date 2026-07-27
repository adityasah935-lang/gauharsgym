import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MapPin, ChevronDown, Dumbbell, Star, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data/gymData';

interface HeroSectionProps {
  onOpenEnquiry: (interest?: string) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEnquiry }) => {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 100]);

  const scrollToExplore = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0A0A0A]">
      {/* Background Hero Image with dark cinematic overlay and slow parallax scroll */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={IMAGES.hero}
          alt="Gauhars Gym & Fitness Centre Interior Ghatkopar East"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-110"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-black/50 to-transparent" />
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF6321]/20 blur-[130px] pointer-events-none rounded-full" />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-12">
        <div className="max-w-3xl">
          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_CINEMATIC }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#FF6321]/10 border border-[#FF6321]/30 text-[#FF6321] text-xs sm:text-sm font-semibold tracking-wider uppercase mb-6 backdrop-blur-md"
          >
            <MapPin className="w-4 h-4 text-[#FF6321] shrink-0" />
            <span>GHATKOPAR EAST • MUMBAI</span>
            <span className="text-zinc-600">•</span>
            <span className="flex items-center text-amber-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
              {BUSINESS_INFO.googleRating}
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: EASE_CINEMATIC }}
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight uppercase text-white leading-[0.95] mb-6 drop-shadow-xl"
          >
            TRAIN HARD. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6321] via-amber-400 to-[#FF6321] orange-text-glow">
              BECOME STRONGER.
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE_CINEMATIC }}
            className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed mb-8 max-w-2xl"
          >
            Serious training. Real consistency. A stronger you. Premier strength floor, 1-on-1 personal coaching, and endurance equipment in Ghatkopar East.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease: EASE_CINEMATIC }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4"
          >
            <button
              onClick={() => onOpenEnquiry('Membership')}
              className="bg-gradient-to-r from-[#FF6321] via-amber-600 to-[#FF6321] hover:brightness-110 text-white font-display font-bold text-lg uppercase tracking-wider py-4 px-8 rounded-xl shadow-xl orange-glow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Dumbbell className="w-5 h-5" />
              <span>JOIN THE GYM</span>
            </button>

            <button
              onClick={scrollToExplore}
              className="bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 hover:text-white font-display font-semibold text-lg uppercase tracking-wider py-4 px-8 rounded-xl border border-zinc-700/80 hover:border-[#FF6321]/50 backdrop-blur-md transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>EXPLORE THE GYM</span>
              <ArrowRight className="w-5 h-5 text-[#FF6321]" />
            </button>
          </motion.div>

          {/* Verified Google Badge pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7, ease: EASE_CINEMATIC }}
            className="mt-10 flex items-center space-x-4 text-xs text-zinc-400"
          >
            <div className="flex items-center space-x-1 text-amber-400 font-bold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <span>
              <strong className="text-white font-semibold">{BUSINESS_INFO.googleRating} Rating</strong> based on{' '}
              <strong className="text-white font-semibold">{BUSINESS_INFO.googleReviewCount}+ Verified Google Reviews</strong>
            </span>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.6 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
        }}
        onClick={scrollToExplore}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-zinc-400 hover:text-[#FF6321] flex flex-col items-center space-y-1 transition-colors cursor-pointer"
        aria-label="Scroll to content"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">SCROLL DOWN</span>
        <ChevronDown className="w-5 h-5 text-[#FF6321]" />
      </motion.button>
    </section>
  );
};

