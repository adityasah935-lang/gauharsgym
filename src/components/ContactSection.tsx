import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock, Copy, Check, ExternalLink, HelpCircle, ChevronDown } from 'lucide-react';
import { BUSINESS_INFO, FAQS, OPERATING_HOURS } from '../data/gymData';

interface ContactSectionProps {
  onOpenEnquiry: (interest?: string) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenEnquiry }) => {
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const copyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative border-t border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF6321]/10 border border-[#FF6321]/30 text-[#FF6321] text-xs font-semibold uppercase tracking-widest mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>LOCATION & TIMINGS</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-none mb-4">
            VISIT GAUHARS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6321] via-amber-400 to-[#FF6321]">
              GYM IN GHATKOPAR EAST.
            </span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Conveniently located in Nalanda Nagar, opposite Chawl & next to ICICI ATM. Open 6 days a week from 5:00 AM to 11:55 PM.
          </p>
        </motion.div>

        {/* Main Grid: Location/Map/Hours + FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Location Card & Operating Hours */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
            className="lg:col-span-6 space-y-6"
          >
            
            {/* Address & Quick Actions */}
            <div className="rounded-2xl bg-[#121216] border border-zinc-800 p-6 sm:p-8 shadow-xl">
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-4 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-[#FF6321]" />
                <span>Gauhars Gym Address</span>
              </h3>

              <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                {BUSINESS_INFO.address}
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={copyAddress}
                  className="py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-zinc-200 text-xs font-semibold uppercase tracking-wider flex items-center space-x-2 cursor-pointer transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-[#FF6321]" />}
                  <span>{copied ? 'ADDRESS COPIED!' : 'COPY FULL ADDRESS'}</span>
                </button>

                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-xl bg-[#FF6321] hover:brightness-110 text-white text-xs font-display font-semibold uppercase tracking-wider flex items-center space-x-2 cursor-pointer transition-all shadow-md active:scale-95"
                >
                  <span>OPEN IN GOOGLE MAPS</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Operating Hours Table */}
            <div className="rounded-2xl bg-[#121216] border border-zinc-800 p-6 sm:p-8 shadow-xl">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-800">
                <h3 className="font-display text-xl font-bold uppercase text-white flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-[#FF6321]" />
                  <span>Opening Hours</span>
                </h3>
                <span className="text-[11px] font-semibold text-emerald-400 uppercase bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                  Open 6 Days
                </span>
              </div>

              <div className="divide-y divide-zinc-800/60">
                {OPERATING_HOURS.map((oh) => (
                  <div key={oh.day} className="py-2.5 flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-semibold text-zinc-300">{oh.day}</span>
                    <span className={oh.isOpen ? 'text-amber-400 font-bold' : 'text-zinc-500 font-medium'}>
                      {oh.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Phone & Direct Contact Bar */}
            <div className="rounded-2xl bg-gradient-to-r from-[#FF6321] to-amber-600 p-6 shadow-xl text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-semibold tracking-wider text-orange-100">Need Instant Details?</span>
                <h4 className="font-display text-2xl font-bold uppercase">{BUSINESS_INFO.phoneFormatted}</h4>
              </div>
              <button
                onClick={() => onOpenEnquiry('General Enquiry')}
                className="bg-black hover:bg-zinc-900 text-white font-display font-bold text-xs uppercase py-3 px-5 rounded-xl shadow-lg cursor-pointer transition-colors shrink-0 active:scale-95"
              >
                QUICK WHATSAPP ENQUIRY
              </button>
            </div>

          </motion.div>

          {/* Right Column: Google Map Embed + Interactive FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_CINEMATIC }}
            className="lg:col-span-6 space-y-6"
          >
            
            {/* Interactive Map Embed */}
            <div className="rounded-2xl bg-[#121216] border border-zinc-800 p-2 shadow-xl overflow-hidden h-[280px]">
              <iframe
                title="Gauhars Gym & Fitness Centre Map Location"
                src={BUSINESS_INFO.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* FAQ Section */}
            <div className="rounded-2xl bg-[#121216] border border-zinc-800 p-6 sm:p-8 shadow-xl">
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-4 flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-[#FF6321]" />
                <span>Frequently Asked Questions</span>
              </h3>

              <div className="space-y-3">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-xl border border-zinc-800/80 bg-[#1a1a20] overflow-hidden transition-colors"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full p-4 text-left font-display font-semibold text-sm text-zinc-200 hover:text-[#FF6321] flex items-center justify-between space-x-3 cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#FF6321] transition-transform duration-300 shrink-0 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 pb-4 pt-1 text-xs text-zinc-400 leading-relaxed border-t border-zinc-800/60">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

