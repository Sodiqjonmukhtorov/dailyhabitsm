import React from 'react';
import { useApp } from '../context/AppContext';
import { DayProgress } from '../types';
import { Lock, CheckCircle2, Flame, Play, Sparkles, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { getDayCurriculum } from '../data/cefr30DaysData';

interface Day30RoadmapProps {
  selectedDay: number;
  onSelectDay: (dayNum: number) => void;
}

export const Day30Roadmap: React.FC<Day30RoadmapProps> = ({ selectedDay, onSelectDay }) => {
  const { userProfile, dayProgresses, language } = useApp();

  return (
    <div className="w-full space-y-6">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>{language === 'uz' ? '30 Kunlik Xarita' : '30-Day Master Roadmap'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {language === 'uz' ? `Hozirgi bosqich: ${userProfile.currentDayNumber}-Kun` : `Current Stage: Day ${userProfile.currentDayNumber}`}
            </h2>
            <p className="text-sm text-slate-300 max-w-xl">
              {language === 'uz' 
                ? "Har kuni 7 ta majburiy darsni bajaring. Kun tugamaguncha keyingi kunga o'tib bo'lmaydi. Biror kun qolib ketsa, streak va progress nolga tushadi!" 
                : "Complete all 7 mandatory missions daily. Next days unlock only after full completion. Miss a day and progress resets to Day 1!"}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 border border-slate-800 rounded-2xl p-4 shadow-inner">
            <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
              <Flame className="w-7 h-7 fill-orange-500/30 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {language === 'uz' ? 'Bajarilgan kunlar' : 'Completed Days'}
              </p>
              <p className="text-2xl font-black text-white">
                {(Object.values(dayProgresses) as DayProgress[]).filter(d => d.isCompleted).length} / 30
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 30-Day Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3.5">
        {Array.from({ length: 30 }, (_, i) => i + 1).map((dayNum) => {
          const progress = dayProgresses[dayNum];
          const isUnlocked = progress?.isUnlocked || dayNum === 1;
          const isCompleted = progress?.isCompleted;
          const isCurrent = userProfile.currentDayNumber === dayNum;
          const isSelected = selectedDay === dayNum;
          const curriculum = getDayCurriculum(dayNum);

          return (
            <motion.button
              key={dayNum}
              whileHover={isUnlocked ? { scale: 1.03, y: -2 } : {}}
              whileTap={isUnlocked ? { scale: 0.97 } : {}}
              onClick={() => {
                if (isUnlocked) {
                  onSelectDay(dayNum);
                }
              }}
              disabled={!isUnlocked}
              className={`relative flex flex-col justify-between p-4 rounded-2xl border text-left transition-all duration-200 min-h-[120px] ${
                isSelected
                  ? 'bg-indigo-600/30 border-indigo-400 shadow-lg shadow-indigo-500/25 ring-2 ring-indigo-500/50'
                  : isCompleted
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                  : isCurrent
                  ? 'bg-amber-950/40 border-amber-500/50 text-amber-200 shadow-md shadow-amber-500/20'
                  : isUnlocked
                  ? 'bg-slate-900/90 border-slate-800 hover:border-slate-700 text-slate-300'
                  : 'bg-slate-950/60 border-slate-800/50 text-slate-600 cursor-not-allowed opacity-60'
              }`}
            >
              {/* Day Header Badge */}
              <div className="flex items-center justify-between w-full">
                <span className={`text-xs font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                  isCompleted 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : isCurrent 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse'
                    : 'bg-slate-800 text-slate-400'
                }`}>
                  DAY {dayNum}
                </span>

                {isCompleted ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                ) : !isUnlocked ? (
                  <Lock className="w-4 h-4 text-slate-600" />
                ) : isCurrent ? (
                  <Play className="w-4 h-4 text-amber-400 fill-amber-400/30" />
                ) : null}
              </div>

              {/* Day Theme Title */}
              <div className="my-2">
                <p className="text-xs font-bold line-clamp-2 leading-tight text-slate-200">
                  {language === 'uz' ? curriculum.themeUz : curriculum.themeEn}
                </p>
              </div>

              {/* Bottom Mission Counter */}
              <div className="w-full pt-1 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-semibold text-slate-400">
                <span>
                  {progress && progress.completedMissions ? Object.values(progress.completedMissions).filter(Boolean).length : 0}/7
                </span>
                {dayNum === 30 && <Trophy className="w-3.5 h-3.5 text-amber-400" />}
              </div>
            </motion.button>
          );
        })}
      </div>

    </div>
  );
};
