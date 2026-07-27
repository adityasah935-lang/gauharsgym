import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquareQuote, Clock, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const TrustStats: React.FC = () => {
  const stats = [
    {
      icon: <Star className="w-6 h-6 text-amber-400 fill-amber-400" />,
      value: `${BUSINESS_INFO.googleRating} ★`,
      label: "Google Rating",
      subtext: "Consistently Top Rated"
    },
    {
      icon: <MessageSquareQuote className="w-6 h-6 text-[#FF6321]" />,
      value: `${BUSINESS_INFO.googleReviewCount}+`,
      label: "Google Reviews",
      subtext: "Verified Local Feedback"
    },
    {
      icon: <Clock className="w-6 h-6 text-[#FF6321]" />,
      value: "5 AM – 11:55 PM",
      label: "Mon to Sat Hours",
      subtext: "Early Morning to Late Night"
    },
    {
      icon: <MapPin className="w-6 h-6 text-[#FF6321]" />,
      value: "Ghatkopar East",
      label: "Prime Location",
      subtext: "Nalanda Nagar, Mumbai"
    }
  ];

  return (
    <section className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE_CINEMATIC }}
            className="rounded-2xl bg-[#121216]/90 border border-zinc-800/90 p-5 shadow-xl hover:border-[#FF6321]/40 transition-all duration-300 backdrop-blur-md group hover:-translate-y-1"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-xl bg-[#FF6321]/10 border border-[#FF6321]/20 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white tracking-wide group-hover:text-[#FF6321] transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  {stat.label}
                </div>
                <div className="text-[11px] text-zinc-500 mt-0.5">
                  {stat.subtext}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

