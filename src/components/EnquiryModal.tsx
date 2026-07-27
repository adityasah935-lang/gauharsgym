import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Phone, User, Calendar, Clock, Dumbbell, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';
import { EnquiryFormData } from '../types';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultInterest?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  defaultInterest = 'Membership'
}) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    phone: '',
    preferredDay: 'Today',
    preferredTime: 'Evening (5:00 PM - 11:55 PM)',
    interestedIn: defaultInterest
  });

  const [errors, setErrors] = useState<{ fullName?: string; phone?: string }>({});

  useEffect(() => {
    if (defaultInterest) {
      setFormData(prev => ({ ...prev, interestedIn: defaultInterest }));
    }
  }, [defaultInterest]);

  // Lock scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const validate = (): boolean => {
    const newErrors: { fullName?: string; phone?: string } = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      newErrors.phone = 'Valid Phone Number is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Build formatted message
    const message = `Hi Gauhars Gym & Fitness Centre,\n\nI would like to enquire about joining the gym.\n\nName: ${formData.fullName.trim()}\nPhone: ${formData.phone.trim()}\nPreferred Day: ${formData.preferredDay}\nPreferred Time: ${formData.preferredTime}\nInterested In: ${formData.interestedIn}\n\nPlease share the available details.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg rounded-2xl bg-[#121216] border border-zinc-800 p-6 md:p-8 shadow-2xl orange-glow z-10 text-slate-100 my-8"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors"
              aria-label="Close Enquiry Modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <Dumbbell className="w-3.5 h-3.5" />
                <span>Gauhars Gym Direct Enquiry</span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-wide text-white">
                START YOUR FITNESS JOURNEY
              </h2>
              <p className="text-zinc-400 text-sm mt-1">
                Fill out your details below to connect directly with Gauhars Gym via WhatsApp.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1">
                  Full Name <span className="text-orange-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.fullName}
                    onChange={e => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    className={`w-full bg-[#1a1a20] border ${
                      errors.fullName ? 'border-red-500' : 'border-zinc-800 focus:border-orange-500'
                    } rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors`}
                  />
                </div>
                {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1">
                  Phone / WhatsApp Number <span className="text-orange-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 97023 21354"
                    value={formData.phone}
                    onChange={e => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: undefined });
                    }}
                    className={`w-full bg-[#1a1a20] border ${
                      errors.phone ? 'border-red-500' : 'border-zinc-800 focus:border-orange-500'
                    } rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors`}
                  />
                </div>
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>

              {/* Preferred Day & Time (Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1">
                    Preferred Day
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                    <select
                      value={formData.preferredDay}
                      onChange={e => setFormData({ ...formData, preferredDay: e.target.value })}
                      className="w-full bg-[#1a1a20] border border-zinc-800 focus:border-orange-500 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="Today">Today</option>
                      <option value="Tomorrow">Tomorrow</option>
                      <option value="This Week">This Week</option>
                      <option value="Monday">Monday</option>
                      <option value="Tuesday">Tuesday</option>
                      <option value="Wednesday">Wednesday</option>
                      <option value="Thursday">Thursday</option>
                      <option value="Friday">Friday</option>
                      <option value="Saturday">Saturday</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1">
                    Preferred Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                    <select
                      value={formData.preferredTime}
                      onChange={e => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-[#1a1a20] border border-zinc-800 focus:border-orange-500 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="Morning (5:00 AM - 10:00 AM)">Morning (5:00 AM - 10:00 AM)</option>
                      <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12:00 PM - 4:00 PM)</option>
                      <option value="Evening (5:00 PM - 11:55 PM)">Evening (5:00 PM - 11:55 PM)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Interested In */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-1">
                  Interested In
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Membership',
                    'Personal Training',
                    'Strength Training',
                    'Weight Training',
                    'Cardio',
                    'General Enquiry'
                  ].map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFormData({ ...formData, interestedIn: option })}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border text-center transition-all ${
                        formData.interestedIn === option
                          ? 'bg-orange-600 border-orange-500 text-white font-semibold shadow-md'
                          : 'bg-[#1a1a20] border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verified Note */}
              <div className="flex items-center space-x-2 text-xs text-zinc-400 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/80">
                <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Direct response via WhatsApp from Gauhars Gym Ghatkopar East (+91 97023 21354).</span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full mt-2 bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 hover:from-orange-500 hover:to-amber-500 text-white font-display font-semibold tracking-wider text-base uppercase py-3.5 px-6 rounded-xl shadow-lg orange-glow flex items-center justify-center space-x-2 transition-all transform active:scale-[0.98] cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>SEND ENQUIRY ON WHATSAPP</span>
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
