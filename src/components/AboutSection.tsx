import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Target, Dumbbell } from 'lucide-react';
import { IMAGES } from '../data/gymData';

interface AboutSectionProps {
  onOpenEnquiry: (interest?: string) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenEnquiry }) => {
  const values = [
    {
      title: "Consistent Heavy Training",
      desc: "Built for members who want structured progress in strength, muscle definition, and body composition."
    },
    {
      title: "Dedicated Environment",
      desc: "No distraction or fluff. Just proper barbells, squat racks, dumbbell racks, and commercial machines."
    },
    {
      title: "Flexible Working Hours",
      desc: "Open from 5:00 AM to 11:55 PM Mon–Sat, making it effortless to fit workouts around your busy schedule."
    },
    {
      title: "Expert Form Guidance",
      desc: "Certified trainers focused on injury prevention, correct lifting mechanics, and individual goals."
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background subtle glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#FF6321]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Large Gym Visual with scale-in animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-zinc-800/80 shadow-2xl group">
              <img
                src={IMAGES.trainer}
                alt="Personal Trainer guiding member at Gauhars Gym"
                referrerPolicy="no-referrer"
                className="w-full h-[450px] sm:h-[550px] object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Floating Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl dark-glass border border-[#FF6321]/30 orange-glow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 rounded-lg bg-[#FF6321] text-white">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold uppercase text-white">GAUHARS GYM & FITNESS</h4>
                    <p className="text-xs text-[#FF6321] font-medium">Ghatkopar East • Nalanda Nagar</p>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  "Fitness is not about short-term fixes. It is about building sustainable strength, discipline, and energy every single day."
                </p>
              </div>
            </div>

            {/* Decorative accent element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#FF6321]/60 rounded-tl-3xl pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#FF6321]/60 rounded-br-3xl pointer-events-none" />
          </motion.div>

          {/* Right Column: Text & Values with staggered scroll reveal */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Category Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_CINEMATIC }}
              className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF6321]/10 border border-[#FF6321]/30 text-[#FF6321] text-xs font-semibold uppercase tracking-widest mb-4 w-fit"
            >
              <Target className="w-3.5 h-3.5" />
              <span>ABOUT OUR CENTRE</span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: EASE_CINEMATIC }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-none mb-4"
            >
              TRAIN WITH <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6321] via-amber-400 to-[#FF6321]">
                PURPOSE.
              </span>
            </motion.h2>

            {/* Smooth Left-to-Right Horizontal Accent Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE_CINEMATIC }}
              className="h-[2px] w-32 bg-gradient-to-r from-[#FF6321] to-amber-400 origin-left mb-6"
            />

            {/* Supporting Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.35, ease: EASE_CINEMATIC }}
              className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-8"
            >
              At Gauhars Gym & Fitness Centre, we focus on what matters most: serious training, proper movement mechanics, and consistent habits. Whether your goal is heavy progressive overload, athletic body re-composition, or personalized 1-on-1 coaching, our Ghatkopar East facility provides the tools and environment to get you there.
            </motion.p>

            {/* Core Pillars Grid with Staggered Entrance */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {values.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: 0.45 + idx * 0.08, ease: EASE_CINEMATIC }}
                  className="p-4 rounded-xl bg-[#121216] border border-zinc-800/80 hover:border-[#FF6321]/30 transition-all hover:-translate-y-1"
                >
                  <div className="flex items-center space-x-2 text-[#FF6321] font-display font-semibold text-sm uppercase mb-1">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{val.title}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-normal">
                    {val.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.8, ease: EASE_CINEMATIC }}
            >
              <button
                onClick={() => onOpenEnquiry('Personal Training')}
                className="bg-gradient-to-r from-[#FF6321] to-amber-600 hover:brightness-110 text-white font-display font-bold text-base uppercase tracking-wider py-3.5 px-7 rounded-xl shadow-lg orange-glow transition-all inline-flex items-center space-x-2 cursor-pointer active:scale-95"
              >
                <span>EXPLORE TRAINING OPTIONS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

