import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Flame, Dumbbell } from 'lucide-react';

interface FitnessCalculatorProps {
  onOpenEnquiry: (interest?: string) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const FitnessCalculator: React.FC<FitnessCalculatorProps> = ({ onOpenEnquiry }) => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(25);
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(172);
  const [activity, setActivity] = useState<number>(1.55); // 1.2, 1.375, 1.55, 1.725
  const [goal, setGoal] = useState<'loss' | 'muscle' | 'recomp'>('loss');

  // Calculation (Mifflin-St Jeor formula)
  const bmr = gender === 'male'
    ? Math.round(10 * weight + 6.25 * height - 5 * age + 5)
    : Math.round(10 * weight + 6.25 * height - 5 * age - 161);

  const tdee = Math.round(bmr * activity);

  let targetCalories = tdee;
  if (goal === 'loss') targetCalories = Math.round(tdee - 450);
  if (goal === 'muscle') targetCalories = Math.round(tdee + 350);

  // Protein estimate: ~1.8g to 2.2g per kg
  const proteinGrams = Math.round(weight * (goal === 'muscle' ? 2.2 : 2.0));

  return (
    <section className="py-20 bg-[#0C0C0F] border-t border-zinc-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF6321]/10 border border-[#FF6321]/30 text-[#FF6321] text-xs font-semibold uppercase tracking-widest mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>INTERACTIVE TOOL</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-white">
            DAILY CALORIE & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6321] via-amber-400 to-[#FF6321]">
              TARGET CALCULATOR.
            </span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm mt-2">
            Calculate your Basal Metabolic Rate (BMR) and recommended daily calorie/protein targets based on your goals in Ghatkopar East.
          </p>
        </motion.div>

        {/* Calculator Container */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE_CINEMATIC }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          
          {/* Inputs Column */}
          <div className="lg:col-span-7 bg-[#121216] rounded-2xl border border-zinc-800 p-6 sm:p-8 shadow-xl">
            <div className="space-y-5">
              
              {/* Gender */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  Gender
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setGender('male')}
                    className={`py-2.5 rounded-xl font-display font-semibold text-xs uppercase transition-all cursor-pointer ${
                      gender === 'male'
                        ? 'bg-[#FF6321] text-white shadow-md'
                        : 'bg-[#1a1a20] border border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    Male
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('female')}
                    className={`py-2.5 rounded-xl font-display font-semibold text-xs uppercase transition-all cursor-pointer ${
                      gender === 'female'
                        ? 'bg-[#FF6321] text-white shadow-md'
                        : 'bg-[#1a1a20] border border-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    Female
                  </button>
                </div>
              </div>

              {/* Age, Weight, Height */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                    Age (yrs)
                  </label>
                  <input
                    type="number"
                    min="14"
                    max="80"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value) || 20)}
                    className="w-full bg-[#1a1a20] border border-zinc-800 focus:border-[#FF6321] rounded-xl py-2 px-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    min="30"
                    max="200"
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value) || 60)}
                    className="w-full bg-[#1a1a20] border border-zinc-800 focus:border-[#FF6321] rounded-xl py-2 px-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    min="120"
                    max="220"
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value) || 170)}
                    className="w-full bg-[#1a1a20] border border-zinc-800 focus:border-[#FF6321] rounded-xl py-2 px-3 text-sm text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Activity Level */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  Workout / Activity Frequency
                </label>
                <select
                  value={activity}
                  onChange={(e) => setActivity(Number(e.target.value))}
                  className="w-full bg-[#1a1a20] border border-zinc-800 focus:border-[#FF6321] rounded-xl py-2.5 px-3 text-sm text-white focus:outline-none cursor-pointer transition-colors"
                >
                  <option value={1.2}>Sedentary (Little or no exercise)</option>
                  <option value={1.375}>Light Exercise (1-3 days / week)</option>
                  <option value={1.55}>Moderate Training (3-5 days / week)</option>
                  <option value={1.725}>Intense Gym Workouts (6-7 days / week)</option>
                </select>
              </div>

              {/* Fitness Goal */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300 mb-2">
                  Primary Goal
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'loss', label: 'Fat Loss' },
                    { id: 'recomp', label: 'Maintenance' },
                    { id: 'muscle', label: 'Muscle Gain' },
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoal(g.id as any)}
                      className={`py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        goal === g.id
                          ? 'bg-amber-600 text-white font-bold shadow-md'
                          : 'bg-[#1a1a20] border border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Results Output Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#121216] to-zinc-900 rounded-2xl border border-[#FF6321]/30 p-6 sm:p-8 shadow-2xl orange-glow-sm flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#FF6321]">
                  ESTIMATED METRIC RESULTS
                </span>
                <Flame className="w-5 h-5 text-[#FF6321]" />
              </div>

              <div className="space-y-6">
                <div>
                  <span className="text-xs text-zinc-400 uppercase tracking-wider">DAILY TARGET CALORIES</span>
                  <div className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight mt-1">
                    {targetCalories} <span className="text-base text-[#FF6321] font-normal">kcal/day</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800/80">
                  <div>
                    <span className="text-[11px] text-zinc-400 uppercase">Basal Rate (BMR)</span>
                    <div className="font-display text-xl font-bold text-zinc-200">{bmr} kcal</div>
                  </div>
                  <div>
                    <span className="text-[11px] text-zinc-400 uppercase">Total Burn (TDEE)</span>
                    <div className="font-display text-xl font-bold text-zinc-200">{tdee} kcal</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FF6321]/10 border border-[#FF6321]/20">
                  <span className="text-xs text-[#FF6321] font-semibold uppercase tracking-wider block mb-1">
                    DAILY PROTEIN RECOMMENDATION
                  </span>
                  <div className="font-display text-2xl font-bold text-white">
                    {proteinGrams}g <span className="text-xs text-zinc-300 font-normal">/ day</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    Essential for muscle repair, progressive strength recovery, and satiety.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800">
              <button
                onClick={() => onOpenEnquiry('Personal Training')}
                className="w-full bg-gradient-to-r from-[#FF6321] to-amber-600 hover:brightness-110 text-white font-display font-semibold text-sm uppercase tracking-wider py-3 px-4 rounded-xl shadow-lg flex items-center justify-center space-x-2 cursor-pointer transition-all active:scale-95"
              >
                <Dumbbell className="w-4 h-4" />
                <span>DISCUSS PLAN WITH GAUHARS COACH</span>
              </button>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

