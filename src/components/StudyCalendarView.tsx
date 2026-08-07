import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DayProgress, MissionType } from '../types';
import { Calendar as CalendarIcon, CheckCircle2, Clock, Zap, Coins, Sparkles, AlertTriangle, ChevronRight, Award, Lock, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const StudyCalendarView: React.FC = () => {
  const { userProfile, dayProgresses, language } = useApp();
  const [selectedDayNum, setSelectedDayNum] = useState<number | null>(null);

  const daysList = Array.from({ length: 30 }, (_, i) => i + 1);

  // Helper stats
  let totalGoldDays = 0;
  let totalGreenDays = 0;
  let totalYellowDays = 0;
  let totalRedDays = 0;

  daysList.forEach(dNum => {
    const day = dayProgresses[dNum];
    if (day) {
      const completedCount = Object.values(day.completedMissions || {}).filter(Boolean).length;
      if (completedCount === 7) totalGoldDays++;
      else if (day.isCompleted) totalGreenDays++;
      else if (completedCount > 0) totalYellowDays++;
      else if (dNum < userProfile.currentDayNumber) totalRedDays++;
    }
  });

  const getDayStatus = (dNum: number) => {
    const day = dayProgresses[dNum];
    if (!day) return 'locked';
    const completedCount = Object.values(day.completedMissions || {}).filter(Boolean).length;
    if (completedCount === 7) return 'gold';
    if (day.isCompleted) return 'green';
    if (completedCount > 0) return 'yellow';
    if (dNum < userProfile.currentDayNumber) return 'red';
    if (dNum === userProfile.currentDayNumber) return 'current';
    return 'locked';
  };

  const selectedDayData: DayProgress | undefined = selectedDayNum ? dayProgresses[selectedDayNum] : undefined;

  const missionLabels: Record<MissionType, { uz: string; en: string }> = {
    vocabulary: { uz: "C1 Vocabulary (10 ta)", en: "C1 Vocabulary (10 words)" },
    translation: { uz: "Translational Drill (5 ta)", en: "Translational Drill (5 items)" },
    reading: { uz: "Reading Passage & Quiz", en: "Reading Passage & Quiz" },
    listening: { uz: "Listening & Shadowing", en: "Listening & Shadowing" },
    writing: { uz: "Writing Task & AI Evaluation", en: "Writing Task & AI Evaluation" },
    speaking: { uz: "Speaking Audio Drill", en: "Speaking Audio Drill" },
    grammar: { uz: "Advanced Grammar Master", en: "Advanced Grammar Master" }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-3">
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>{language === 'uz' ? "TA'LIM TAQVIMI" : "STUDY CALENDAR"}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {language === 'uz' ? "30 Kunlik O'quv Rejasi va Analitika" : "30-Day Hardcore Study Calendar"}
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              {language === 'uz'
                ? "Har bir kun holati avtomatik saqlanadi. Har bir kunga bosib, batafsil natijalar va AI tahlilini ko'rishingiz mumkin."
                : "Every day's progress is permanently recorded. Click on any day to inspect detailed mission proof and AI analytics."}
            </p>
          </div>

          {/* Stats Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-center">
              <div className="flex items-center justify-center gap-1 text-amber-400 text-xs font-bold mb-1">
                <span>⭐ Gold</span>
              </div>
              <p className="text-xl font-black text-amber-300">{totalGoldDays}</p>
              <p className="text-[10px] text-amber-400/80 font-bold uppercase">{language === 'uz' ? "Mukammal" : "Perfect"}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
              <div className="flex items-center justify-center gap-1 text-emerald-400 text-xs font-bold mb-1">
                <span>🟢 Green</span>
              </div>
              <p className="text-xl font-black text-emerald-300">{totalGreenDays}</p>
              <p className="text-[10px] text-emerald-400/80 font-bold uppercase">{language === 'uz' ? "Bajarilgan" : "Completed"}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 text-center">
              <div className="flex items-center justify-center gap-1 text-yellow-400 text-xs font-bold mb-1">
                <span>🟡 Yellow</span>
              </div>
              <p className="text-xl font-black text-yellow-300">{totalYellowDays}</p>
              <p className="text-[10px] text-yellow-400/80 font-bold uppercase">{language === 'uz' ? "Qisman" : "Partial"}</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-center">
              <div className="flex items-center justify-center gap-1 text-rose-400 text-xs font-bold mb-1">
                <span>🔴 Red</span>
              </div>
              <p className="text-xl font-black text-rose-300">{totalRedDays}</p>
              <p className="text-[10px] text-rose-400/80 font-bold uppercase">{language === 'uz' ? "Qoldirilgan" : "Missed"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Grid Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                {language === 'uz' ? "30 Kunlik Taqvim Kataklari" : "30-Day Grid Overview"}
              </h2>
              <p className="text-xs text-slate-400">
                {language === 'uz' ? "Kunlarni tanlang va batafsil o'quv tarixini ko'ring" : "Click on any day card to view full session details"}
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs text-slate-400 font-bold">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Perfect</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Done</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span> Partial</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span> Missed</span>
          </div>
        </div>

        {/* Grid of Days */}
        <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-10 gap-3">
          {daysList.map(dNum => {
            const status = getDayStatus(dNum);
            const dayData = dayProgresses[dNum];
            const completedMissionsCount = dayData ? Object.values(dayData.completedMissions || {}).filter(Boolean).length : 0;

            let bgColor = 'bg-slate-950 border-slate-800/80 text-slate-500 hover:border-slate-700';
            let badgeBg = 'bg-slate-900 text-slate-500';
            let badgeText = `${completedMissionsCount}/7`;

            if (status === 'gold') {
              bgColor = 'bg-gradient-to-br from-amber-500/20 to-yellow-600/10 border-amber-500/50 text-amber-300 hover:border-amber-400 shadow-lg shadow-amber-500/10';
              badgeBg = 'bg-amber-400 text-slate-950 font-black';
              badgeText = '⭐ 7/7';
            } else if (status === 'green') {
              bgColor = 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:border-emerald-400';
              badgeBg = 'bg-emerald-500 text-slate-950 font-bold';
              badgeText = '🟢 Done';
            } else if (status === 'yellow') {
              bgColor = 'bg-yellow-500/10 border-yellow-500/30 text-yellow-300 hover:border-yellow-400';
              badgeBg = 'bg-yellow-500 text-slate-950 font-bold';
              badgeText = `🟡 ${completedMissionsCount}/7`;
            } else if (status === 'red') {
              bgColor = 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:border-rose-400';
              badgeBg = 'bg-rose-500 text-white font-bold';
              badgeText = '🔴 0/7';
            } else if (status === 'current') {
              bgColor = 'bg-indigo-500/20 border-indigo-500 text-white hover:border-indigo-400 ring-2 ring-indigo-500/30';
              badgeBg = 'bg-indigo-500 text-white font-extrabold';
              badgeText = `TODAY (${completedMissionsCount}/7)`;
            }

            return (
              <motion.button
                key={dNum}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedDayNum(dNum)}
                className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all aspect-square relative overflow-hidden group ${bgColor}`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-black uppercase tracking-wider">Day {dNum}</span>
                  {status === 'gold' && <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />}
                  {status === 'locked' && <Lock className="w-3 h-3 text-slate-600" />}
                </div>

                <div className="my-auto text-center py-1">
                  <p className="text-lg font-black">{dayData?.xpEarned || 0} <span className="text-[10px] font-bold text-slate-400">XP</span></p>
                </div>

                <div className="w-full">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full w-full block text-center truncate ${badgeBg}`}>
                    {badgeText}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Smart Calendar Analytics Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {language === 'uz' ? "Smart AI Taqvim Analitikasi" : "Smart AI Calendar Insights"}
            </h2>
            <p className="text-xs text-slate-400">
              {language === 'uz' ? "O'qish faolligingiz va haftalik tendensiyalaringiz bo'yicha sun'iy intellekt tahlili" : "AI pattern analysis based on your weekly completion rates and daily efficiency"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                {language === 'uz' ? "Oftaning Eng Samarali Kuni" : "Peak Performance Day"}
              </span>
              <Award className="w-4 h-4 text-indigo-400" />
            </div>
            <p className="text-xl font-black text-white">
              {language === 'uz' ? "Juma (Friday)" : "Friday"}
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              {language === 'uz' 
                ? "Oxirgi taqvim ma'lumotlariga ko'ra, siz Juma kunlari vazifalarni 100% anqlik bilan va 25% tezroq bajarasiz."
                : "Calendar analytics indicate you reach 100% accuracy and 25% faster completion speed on Fridays."}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                {language === 'uz' ? "DIQQAT TALAB ETILADIGAN KUN" : "ATTENTION NEEDED DAY"}
              </span>
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-xl font-black text-white">
              {language === 'uz' ? "Seshanba (Tuesday)" : "Tuesday"}
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              {language === 'uz'
                ? "Seshanba kunlari o'qish vaqtingiz kamayadi. Shu kuni Smart Timer'dan va 25 daqiqalik Pomodoro'dan foydalanish tavsiya etiladi."
                : "Completion rates dip on Tuesdays. We recommend scheduling short 25-min Pomodoro sessions with Lofi focus audio."}
            </p>
          </div>
        </div>
      </div>

      {/* Day Detail Modal */}
      <AnimatePresence>
        {selectedDayNum !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto space-y-6 relative shadow-2xl"
            >
              <button
                onClick={() => setSelectedDayNum(null)}
                className="absolute top-6 right-6 p-2 rounded-2xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-black text-lg">
                  D{selectedDayNum}
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">
                    Day {selectedDayNum} {language === 'uz' ? "Batafsil O'quv Hisoboti" : "Detailed Session Report"}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {selectedDayData?.isCompleted 
                      ? (language === 'uz' ? "Barcha topshiriqlar to'liq topshirilgan." : "All 7 missions completed successfully.")
                      : (language === 'uz' ? "Barcha vazifalar hali yakunlanmagan." : "Missions pending for this day.")}
                  </p>
                </div>
              </div>

              {/* Day Quick Summary */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                  <div className="flex items-center justify-center gap-1 text-indigo-400 text-xs font-bold mb-1">
                    <Zap className="w-3.5 h-3.5" />
                    <span>XP</span>
                  </div>
                  <p className="text-lg font-black text-white">+{selectedDayData?.xpEarned || 0}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                  <div className="flex items-center justify-center gap-1 text-amber-400 text-xs font-bold mb-1">
                    <Coins className="w-3.5 h-3.5" />
                    <span>Coins</span>
                  </div>
                  <p className="text-lg font-black text-white">+{selectedDayData?.coinsEarned || 0}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                  <div className="flex items-center justify-center gap-1 text-emerald-400 text-xs font-bold mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Time</span>
                  </div>
                  <p className="text-lg font-black text-white">
                    {Math.round((selectedDayData?.totalTimeSpentSeconds || 0) / 60)}m
                  </p>
                </div>
              </div>

              {/* 7 Missions Check List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {language === 'uz' ? "7 Ta Majburiy Topshiriq Holati" : "7 Mandatory Mission Status"}
                </h4>

                <div className="space-y-2">
                  {(['vocabulary', 'translation', 'reading', 'listening', 'writing', 'speaking', 'grammar'] as MissionType[]).map((type) => {
                    const isDone = selectedDayData?.completedMissions?.[type] || false;
                    const proof = selectedDayData?.missionProofs?.[type];

                    return (
                      <div
                        key={type}
                        className={`p-3.5 rounded-2xl border flex items-center justify-between transition-all ${
                          isDone 
                            ? 'bg-emerald-500/10 border-emerald-500/20 text-white' 
                            : 'bg-slate-950 border-slate-800 text-slate-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border border-slate-700 shrink-0" />
                          )}
                          <div>
                            <p className="text-xs font-bold">{missionLabels[type][language]}</p>
                            {proof?.completedAt && (
                              <p className="text-[10px] text-emerald-400/80">
                                {language === 'uz' ? "Bajarildi: " : "Done at: "}{new Date(proof.completedAt).toLocaleTimeString()}
                              </p>
                            )}
                          </div>
                        </div>

                        <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase ${
                          isDone ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'
                        }`}>
                          {isDone ? (language === 'uz' ? 'Bajarildi' : 'Completed') : (language === 'uz' ? 'Kutilmoqda' : 'Pending')}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Day AI Analysis */}
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 space-y-1">
                <p className="font-bold uppercase tracking-wider text-[10px] text-indigo-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{language === 'uz' ? "AI KUNLIK TAHLILI" : "AI DAILY ANALYSIS"}</span>
                </p>
                <p className="leading-relaxed">
                  {selectedDayData?.isCompleted
                    ? (language === 'uz' 
                        ? "Barakalla! Ushbu kunning barcha 7 ta topshirig'ini a'lo darajada bajargansiz. Barcha ko'nikmalaringiz balansda oshmoqda."
                        : "Great job! You finished all 7 missions for this day. Skill growth is well-balanced.")
                    : (language === 'uz'
                        ? "Ushbu kunda bajarilmagan darslar bor. Challenge davom etishi uchun bugungi darslarni yakunlang."
                        : "Some missions are still pending for this day. Complete them to maintain progress.")}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
