import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { WORKOUT_ROTATION_SCHEDULE, ExerciseItem } from '../data/scheduleData';
import { Flame, Droplets, Zap, Shield, Heart, CheckCircle2, Award, Clock, RefreshCw, Trophy, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { soundService } from '../services/soundService';

export const WorkoutTrackerView: React.FC = () => {
  const { language, triggerConfetti } = useApp();

  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const todayName = dayNames[(new Date().getDay() + 6) % 7]; // Convert Sunday=0 to Monday=0
  const [selectedDayOfWeek, setSelectedDayOfWeek] = useState<string>(todayName);

  // States
  const [proteinDrank, setProteinDrank] = useState(false);
  const [waterGlasses, setWaterGlasses] = useState(4);
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({});
  const [workoutFinished, setWorkoutFinished] = useState(false);

  const routine = WORKOUT_ROTATION_SCHEDULE[selectedDayOfWeek] || WORKOUT_ROTATION_SCHEDULE['Monday'];

  const handleToggleProtein = () => {
    soundService.playSuccess();
    triggerConfetti();
    setProteinDrank(!proteinDrank);
  };

  const handleAddWater = () => {
    soundService.playCoin();
    setWaterGlasses(prev => Math.min(prev + 1, 12));
  };

  const handleToggleExercise = (id: string) => {
    soundService.playClick();
    const next = { ...completedExercises, [id]: !completedExercises[id] };
    setCompletedExercises(next);

    const allDone = routine.exercises.every(ex => next[ex.id]);
    if (allDone && !workoutFinished) {
      setWorkoutFinished(true);
      soundService.playFanfare();
      triggerConfetti();
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      
      {/* View Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-black uppercase tracking-wider">
              PROTEIN & FITNESS ENGINE
            </span>
            <h1 className="text-3xl font-black text-white mt-2">
              {language === 'uz' ? "Protein & Kunlik Mashqlar Rotatsiyasi" : "Protein & Daily Exercise Rotation"}
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              {language === 'uz' 
                ? "Protein ichilganidan keyin AI avtomatik ravishda bugungi mushak rotatsiyasi bo'yicha qisqa, effektiv mashq rejasini taqdim etadi."
                : "Post-protein automated muscle rotation plan to boost physical stamina and CEFR focus."}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 shrink-0">
            <Flame className="w-8 h-8 text-amber-400 animate-pulse" />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">
                {language === 'uz' ? "Bugungi Target" : "Target Focus"}
              </p>
              <p className="text-sm font-black text-emerald-400">
                {language === 'uz' ? routine.targetGroupUz : routine.targetGroupEn}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Health Habit Check-ins */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Protein Tracker */}
        <div className={`p-6 rounded-3xl border transition-all ${
          proteinDrank
            ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-100'
            : 'bg-slate-900 border-slate-800 text-white'
        }`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">
                  {language === 'uz' ? "Protein Vaqti (Protein Shake)" : "Protein Shake Time"}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {language === 'uz' ? "Mushaklar tiklanishi va aqliy diqqat uchun" : "For muscular recovery & neural stamina"}
                </p>
              </div>
            </div>

            <button
              onClick={handleToggleProtein}
              className={`px-4 py-2.5 rounded-2xl font-black text-xs transition-all flex items-center gap-1.5 ${
                proteinDrank
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 hover:opacity-90'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {proteinDrank 
                  ? (language === 'uz' ? "Protein Ichildi ✓" : "Protein Drank ✓") 
                  : (language === 'uz' ? "Protein Ichdim!" : "I Drank Protein!")}
              </span>
            </button>
          </div>
        </div>

        {/* Water Intake Tracker */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Droplets className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">
                {language === 'uz' ? "Suv Ichish Balansi" : "Hydration Tracker"}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {waterGlasses} / 8 {language === 'uz' ? "stakan (2.0 Litr)" : "glasses (2.0 Liters)"}
              </p>
            </div>
          </div>

          <button
            onClick={handleAddWater}
            className="px-4 py-2.5 rounded-2xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-black text-xs transition-all flex items-center gap-1.5"
          >
            <Droplets className="w-4 h-4" />
            <span>+1 {language === 'uz' ? "Stakan Suv" : "Glass Water"}</span>
          </button>
        </div>

      </div>

      {/* Day Selector Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {dayNames.map((d) => {
          const r = WORKOUT_ROTATION_SCHEDULE[d];
          const isSelected = d === selectedDayOfWeek;
          return (
            <button
              key={d}
              onClick={() => setSelectedDayOfWeek(d)}
              className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs transition-all shrink-0 flex items-center gap-2 ${
                isSelected
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span>{r.dayOfWeekUz}</span>
              <span className="opacity-70 text-[10px]">({r.targetGroupUz.split(' ')[0]})</span>
            </button>
          );
        })}
      </div>

      {/* Workout Routine Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase text-emerald-400 tracking-wider">
                {(routine?.dayOfWeekUz || '').toUpperCase()} WORKOUT
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-extrabold">
                {routine.targetGroupUz}
              </span>
            </div>
            <h2 className="text-xl font-black text-white mt-1">
              {language === 'uz' ? "Bugungi Mashqlar Rejasi va Tahlili" : "Today's Targeted Exercise Routine"}
            </h2>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
            <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-emerald-400" />Badan qizdirish: {routine.warmupMinutes} min</span>
            <span className="flex items-center gap-1"><Activity className="w-4 h-4 text-cyan-400" />Stretching: {routine.stretchingMinutes} min</span>
          </div>
        </div>

        {/* Exercises Grid */}
        <div className="space-y-4">
          {(routine.exercises || []).map((ex) => {
            const isDone = completedExercises[ex.id] || false;

            return (
              <motion.div
                key={ex.id}
                whileHover={{ scale: 1.005 }}
                className={`p-5 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isDone
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-300'
                    : 'bg-slate-950/60 border-slate-800 text-white'
                }`}
              >
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => handleToggleExercise(ex.id)}
                    className={`p-3 rounded-2xl border transition-all shrink-0 mt-0.5 ${
                      isDone
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                        : 'bg-slate-900 border-slate-700 text-slate-500 hover:text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-6 h-6" />
                  </button>

                  <div className="space-y-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-black text-base text-white">
                        {language === 'uz' ? ex.nameUz : ex.nameEn}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-lg bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-black">
                        {ex.reps} × {ex.sets} set
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-slate-800 text-slate-400 text-xs font-bold flex items-center gap-1">
                        <Clock className="w-3 h-3" />~{ex.durationMinutes} min
                      </span>
                    </div>

                    <p className="text-xs text-emerald-300/90 font-medium leading-relaxed">
                      💡 <strong className="font-bold text-emerald-400">{language === 'uz' ? "Nima uchun foydali:" : "Health Benefit:"}</strong> {language === 'uz' ? ex.benefitsUz : ex.benefitsEn}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleToggleExercise(ex.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all shrink-0 self-end md:self-center ${
                    isDone
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  {isDone ? (language === 'uz' ? "Bajarildi ✓" : "Done ✓") : (language === 'uz' ? "Bajarish" : "Mark Done")}
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
