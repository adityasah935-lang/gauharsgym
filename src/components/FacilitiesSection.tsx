import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, Maximize2, X, Dumbbell } from 'lucide-react';
import { FACILITIES } from '../data/gymData';
import { FacilityItem } from '../types';

interface FacilitiesSectionProps {
  onOpenEnquiry: (interest?: string) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ onOpenEnquiry }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'strength' | 'cardio' | 'functional' | 'floor'>('all');
  const [selectedFacility, setSelectedFacility] = useState<FacilityItem | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Areas' },
    { id: 'strength', label: 'Heavy Strength & Weights' },
    { id: 'cardio', label: 'Cardio Station' },
    { id: 'functional', label: 'Functional Turf' },
    { id: 'floor', label: 'Training Floor' },
  ];

  const filteredItems = activeFilter === 'all'
    ? FACILITIES
    : FACILITIES.filter(f => f.category === activeFilter);

  return (
    <section id="facilities" className="py-24 bg-[#0A0A0A] relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF6321]/10 border border-[#FF6321]/30 text-[#FF6321] text-xs font-semibold uppercase tracking-widest mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>GYM INFRASTRUCTURE</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-none mb-4">
            WORLD-CLASS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6321] via-amber-400 to-[#FF6321]">
              FACILITIES & EQUIPMENT.
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Equipped with commercial-grade strength racks, heavy dumbbell stacks, cardio treadmills, and functional spaces in Ghatkopar East.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE_CINEMATIC }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-display font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-[#FF6321] text-white shadow-lg orange-glow-sm'
                  : 'bg-[#121216] border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_CINEMATIC }}
                onClick={() => setSelectedFacility(item)}
                className="group relative rounded-2xl bg-[#121216] border border-zinc-800/90 overflow-hidden shadow-xl hover:border-[#FF6321]/50 transition-all cursor-pointer hover:-translate-y-1.5"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-black/20 to-transparent transition-colors duration-500 group-hover:via-black/10" />

                  {/* Maximize Icon */}
                  <div className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold uppercase text-white group-hover:text-[#FF6321] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-xs mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-[#121216] via-zinc-900 to-[#121216] border border-[#FF6321]/20 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-6"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-2xl bg-[#FF6321]/10 border border-[#FF6321]/30 text-[#FF6321] shrink-0">
              <Dumbbell className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-display text-xl font-bold uppercase text-white">WANT TO TAKE A GYM TOUR IN PERSON?</h4>
              <p className="text-zinc-400 text-xs mt-0.5">Visit Gauhars Gym at Nalanda Nagar, Ghatkopar East between 5:00 AM and 11:55 PM.</p>
            </div>
          </div>
          <button
            onClick={() => onOpenEnquiry('General Enquiry')}
            className="shrink-0 bg-[#FF6321] hover:brightness-110 text-white font-display font-semibold text-sm uppercase tracking-wider py-3 px-6 rounded-xl shadow-lg orange-glow cursor-pointer transition-all active:scale-95"
          >
            BOOK A GYM VISIT
          </button>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedFacility && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: EASE_CINEMATIC }}
              className="relative max-w-4xl w-full bg-[#121216] rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl"
            >
              <button
                onClick={() => setSelectedFacility(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/70 text-white hover:bg-[#FF6321] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedFacility.image}
                alt={selectedFacility.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-cover"
              />
              <div className="p-6 bg-[#121216]">
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {selectedFacility.title}
                </h3>
                <p className="text-zinc-300 text-sm mt-2">
                  {selectedFacility.description}
                </p>
                <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-end">
                  <button
                    onClick={() => {
                      setSelectedFacility(null);
                      onOpenEnquiry(selectedFacility.title);
                    }}
                    className="bg-[#FF6321] hover:brightness-110 text-white font-display font-semibold text-xs uppercase tracking-wider py-2.5 px-5 rounded-xl shadow-md cursor-pointer"
                  >
                    ENQUIRE ABOUT THIS FACILITY
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

