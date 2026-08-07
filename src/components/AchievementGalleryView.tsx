import React from 'react';
import { useApp } from '../context/AppContext';
import { ACHIEVEMENTS_LIST } from '../data/achievementsData';
import { Award, Lock, CheckCircle2, Zap, Flame, Trophy, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const AchievementGalleryView: React.FC = () => {
  const { userProfile, language } = useApp();

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 backdrop-blur-md p-6 rounded-3xl">
        <div className="space-y-1">
          <span className="text-xs font-black uppercase text-purple-400 tracking-widest flex items-center gap-1.5">
            <Trophy className="w-4 h-4" />
            GAMIFICATION BADGES & ACHIEVEMENTS
          </span>
          <h1 className="text-2xl font-black text-white">
            {language === 'uz' ? "Yutuqlar va Nishonlar Galeriyasi" : "Achievement & Medal Gallery"}
          </h1>
          <p className="text-xs text-slate-400">
            {language === 'uz' ? "30 kunlik intensiv marafon davomidagi natijalaringiz nishonlari." : "Unlock medals by maintaining streaks and conquering missions."}
          </p>
        </div>

        <div className="flex items-center gap-3 bg-purple-500/10 border border-purple-500/30 px-5 py-3 rounded-2xl text-purple-300">
          <Award className="w-6 h-6 text-purple-400" />
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">{language === 'uz' ? 'Olingan Nishonlar:' : 'Unlocked Badges:'}</p>
            <p className="text-xl font-black">{(userProfile.unlockedAchievements || []).length} / {ACHIEVEMENTS_LIST.length}</p>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ACHIEVEMENTS_LIST.map((ach) => {
          const isUnlocked = (userProfile.unlockedAchievements || []).includes(ach.id);

          return (
            <motion.div
              key={ach.id}
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 ${
                isUnlocked
                  ? 'bg-gradient-to-b from-indigo-950/60 to-slate-900 border-indigo-500/50 shadow-xl shadow-indigo-500/10'
                  : 'bg-slate-900/60 border-slate-800 opacity-60'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{ach.icon}</span>
                  {isUnlocked ? (
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-black flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      UNLOCKED
                    </span>
                  ) : (
                    <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700 text-xs font-black flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" />
                      LOCKED
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-black text-lg text-white">
                    {language === 'uz' ? ach.titleUz : ach.titleEn}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {language === 'uz' ? ach.descriptionUz : ach.descriptionEn}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold">
                <span className="text-amber-400 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5" />
                  +{ach.xpReward} XP
                </span>
                <span className="text-purple-400 uppercase tracking-widest text-[10px]">
                  {ach.category}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
