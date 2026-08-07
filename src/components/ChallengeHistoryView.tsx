import React from 'react';
import { useApp } from '../context/AppContext';
import { History, Award, Zap, Coins, Calendar, RefreshCw, AlertOctagon, CheckCircle2, Sparkles, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const ChallengeHistoryView: React.FC = () => {
  const { challengeHistory, userProfile, language } = useApp();

  return (
    <div className="space-y-8 pb-12">
      {/* Top Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest mb-3">
            <History className="w-3.5 h-3.5" />
            <span>{language === 'uz' ? "CHALLENGE TARIXI" : "CHALLENGE HISTORY ARCHIVE"}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {language === 'uz' ? "O'tgan Urinishlar va Tarixiy Hisobotlar" : "Past Challenge Runs & Historical Archive"}
          </h1>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            {language === 'uz'
              ? "Challenge qoidasi buzilib reset bo'lsa ham, sizning barcha o'tgan urinishlaringiz, to'plangan XP hamda AI xulosalari ushbu arxivda doimiy saqlanadi."
              : "Even if a challenge resets due to strict missed-day rules, all your past attempts, earned XP, and AI retrospectives remain permanently preserved here."}
          </p>
        </div>
      </div>

      {/* Current Active Attempt Summary */}
      <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 space-y-4 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">
                {language === 'uz' ? "JORIY FOAL CHALLENGE" : "CURRENT ACTIVE ATTEMPT"}
              </span>
              <h2 className="text-lg font-black text-white">
                Attempt #{challengeHistory.length + 1} — Day {userProfile.currentDayNumber} / 30
              </h2>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase">
            {language === 'uz' ? 'Davom Etmoqda' : 'In Progress'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <p className="text-xs text-slate-400 font-bold">{language === 'uz' ? "Boshlangan sana" : "Start Date"}</p>
            <p className="text-sm font-black text-white mt-0.5">
              {userProfile.challengeStartDate ? userProfile.challengeStartDate.split('T')[0] : (language === 'uz' ? "Bugun" : "Today")}
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <p className="text-xs text-slate-400 font-bold">{language === 'uz' ? "Bajarilgan kun" : "Days Completed"}</p>
            <p className="text-sm font-black text-indigo-400 mt-0.5">{userProfile.currentDayNumber - 1} / 30</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <p className="text-xs text-slate-400 font-bold">{language === 'uz' ? "Joriy XP" : "Current XP"}</p>
            <p className="text-sm font-black text-amber-400 mt-0.5">+{userProfile.totalXp}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
            <p className="text-xs text-slate-400 font-bold">{language === 'uz' ? "Joriy Streak" : "Current Streak"}</p>
            <p className="text-sm font-black text-orange-400 mt-0.5">🔥 {userProfile.currentStreak} {language === 'uz' ? "kun" : "days"}</p>
          </div>
        </div>
      </div>

      {/* Historical Records List */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <History className="w-5 h-5 text-purple-400" />
          <span>{language === 'uz' ? "O'tgan Urinishlar Arxivi" : "Past Attempts Archive"}</span>
        </h2>

        {challengeHistory.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
              <History className="w-6 h-6" />
            </div>
            <p className="text-base font-bold text-white">
              {language === 'uz' ? "Hali o'tgan challenge tarixlari mavjud emas." : "No past challenge history recorded yet."}
            </p>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              {language === 'uz' 
                ? "Ayni paytda sizning birinchi challenge urinishingiz davom etmoqda. Mabodo reset sodir bo'lsa, ushbu urinish arxivda saqlanib qoladi."
                : "You are currently on your first challenge attempt. If a reset occurs in the future, past stats will be safely archived here."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {(challengeHistory || []).map((item) => {
              let statusBadgeBg = 'bg-rose-500/20 text-rose-400 border-rose-500/30';
              let statusIcon = <AlertOctagon className="w-4 h-4 text-rose-400" />;
              let statusLabel = language === 'uz' ? "Missed Day Reset" : "Missed Day Reset";

              if (item.status === 'completed') {
                statusBadgeBg = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
                statusIcon = <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
                statusLabel = language === 'uz' ? "Muvaffaqiyatli Yakunlandi (30/30)" : "Completed 30/30";
              } else if (item.status === 'reset') {
                statusBadgeBg = 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
                statusIcon = <RefreshCw className="w-4 h-4 text-yellow-400" />;
                statusLabel = language === 'uz' ? "Qayta Boshlandi" : "Manual Restart";
              }

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 hover:border-slate-700 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center font-black text-white text-sm">
                        #{item.attemptNumber}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">
                          Challenge Attempt #{item.attemptNumber}
                        </h3>
                        <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.startDate} — {item.endDate}</span>
                        </p>
                      </div>
                    </div>

                    <div className={`px-3 py-1.5 rounded-full border text-xs font-bold flex items-center gap-2 self-start sm:self-auto ${statusBadgeBg}`}>
                      {statusIcon}
                      <span>{statusLabel}</span>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{language === 'uz' ? "Yetilgan Kun" : "Final Day"}</span>
                      <p className="text-lg font-black text-white">Day {item.finalDayReached}</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                      <span className="text-[10px] font-bold text-amber-400 uppercase">Total XP</span>
                      <p className="text-lg font-black text-amber-300">+{item.totalXpEarned}</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                      <span className="text-[10px] font-bold text-yellow-400 uppercase">Coins</span>
                      <p className="text-lg font-black text-yellow-300">+{item.totalCoinsEarned}</p>
                    </div>
                  </div>

                  {/* Reset Reason & Summary */}
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1 text-xs text-slate-300">
                    <p className="font-bold text-slate-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{language === 'uz' ? "Tahlil & Sabab:" : "Analysis & Reason:"}</span>
                    </p>
                    <p className="text-slate-200">
                      {language === 'uz' ? (item.resetReasonUz || item.summaryUz) : (item.resetReasonEn || item.summaryEn)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
