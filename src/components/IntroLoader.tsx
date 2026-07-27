import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface IntroLoaderProps {
  onComplete: () => void;
}

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsVisible(false);
      onComplete();
      return;
    }

    // Check if user already saw loader in this session
    const hasSeenIntro = sessionStorage.getItem('gauhars_intro_seen');
    if (hasSeenIntro) {
      setIsVisible(false);
      onComplete();
      return;
    }

    // Prevent body scrolling during intro
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      sessionStorage.setItem('gauhars_intro_seen', 'true');
      setIsVisible(false);
      document.body.style.overflow = '';
      onComplete();
    }, 1600);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0c] text-white overflow-hidden"
        >
          {/* Subtle glowing orange backdrop aura */}
          <motion.div
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: [0.2, 1.4, 2.2], opacity: [0, 0.45, 0] }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-orange-600 via-amber-500 to-red-600 blur-[90px] pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center text-center px-4">
            {/* Word 1: GAUHARS */}
            <motion.h1
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 uppercase drop-shadow-2xl"
            >
              GAUHARS
            </motion.h1>

            {/* Word 2: GYM & FITNESS CENTRE */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.45 }}
              className="mt-2 flex items-center space-x-3"
            >
              <div className="h-[2px] w-8 md:w-16 bg-gradient-to-r from-transparent to-orange-500" />
              <span className="font-display text-sm md:text-xl font-semibold tracking-[0.25em] text-orange-500 uppercase">
                GYM & FITNESS CENTRE
              </span>
              <div className="h-[2px] w-8 md:w-16 bg-gradient-to-l from-transparent to-orange-500" />
            </motion.div>

            {/* Accent Line expanding pulse */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: '120px', opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-6 h-1 rounded-full bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 orange-glow-sm"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
