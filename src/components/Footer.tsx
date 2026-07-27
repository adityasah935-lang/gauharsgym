import React from 'react';
import { Dumbbell, MapPin, Phone, Star, ChevronUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

interface FooterProps {
  onOpenEnquiry: (interest?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEnquiry }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070709] text-zinc-400 border-t border-zinc-900 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-900">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-lg orange-glow-sm">
                <Dumbbell className="w-6 h-6 transform -rotate-45" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-bold tracking-wider text-white uppercase">
                  GAUHARS
                </span>
                <span className="text-[10px] font-semibold tracking-[0.25em] text-orange-500 uppercase -mt-1">
                  GYM & FITNESS CENTRE
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              Premier fitness and strength centre in Ghatkopar East, Mumbai. Dedicated to serious training, progressive overload, and consistent fitness transformation.
            </p>

            <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span>{BUSINESS_INFO.googleRating} Google Rating ({BUSINESS_INFO.googleReviewCount}+ Reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs">
              {['Home', 'About', 'Programs', 'Facilities', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-orange-400 transition-colors uppercase tracking-wider"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              GHATKOPAR EAST LOCATION
            </h4>
            <div className="flex items-start space-x-2 text-xs text-zinc-400 leading-relaxed">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.address}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-zinc-300 font-semibold pt-1">
              <Phone className="w-4 h-4 text-orange-500" />
              <span>{BUSINESS_INFO.phoneFormatted}</span>
            </div>
            <div className="pt-2">
              <button
                onClick={() => onOpenEnquiry('Membership')}
                className="bg-orange-600 hover:bg-orange-500 text-white font-display font-semibold text-xs uppercase tracking-wider py-2 px-4 rounded-xl shadow-md orange-glow-sm cursor-pointer transition-all"
              >
                JOIN THE GYM
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright & Scroll To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div>
            © {new Date().getFullYear()} Gauhars Gym & Fitness Centre. All rights reserved. Ghatkopar East, Mumbai.
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors flex items-center space-x-1 cursor-pointer"
            aria-label="Back to top"
          >
            <span className="text-[10px] uppercase font-bold tracking-wider">TOP</span>
            <ChevronUp className="w-4 h-4 text-orange-500" />
          </button>
        </div>

      </div>
    </footer>
  );
};
