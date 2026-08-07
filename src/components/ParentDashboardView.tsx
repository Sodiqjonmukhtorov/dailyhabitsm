import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DayProgress, MissionType } from '../types';
import { 
  ShieldCheck, CheckCircle2, XCircle, Clock, AlertTriangle, 
  BarChart3, UserCheck, Key, Sparkles, Brain, Award, FileText, 
  TrendingUp, Calendar, Lock, Check, Eye, Gift
} from 'lucide-react';
import { motion } from 'motion/react';

export const ParentDashboardView: React.FC = () => {
  const { 
    userProfile, dayProgresses, parentLogs, redeemedRewards, mistakeJournal,
    approveReward, updateParentPin, updateResetPinFromParent, language,
    skillPartBreakdown, currentSessionSeconds, isUserOnline, currentTime
  } = useApp();

  const [newPin, setNewPin] = useState('');
  const [pinSuccessMsg, setPinSuccessMsg] = useState(false);

  const [newResetPin, setNewResetPin] = useState('');
  const [confirmResetPin, setConfirmResetPin] = useState('');
  const [resetPinSuccessMsg, setResetPinSuccessMsg] = useState(false);
  const [resetPinErrorMsg, setResetPinErrorMsg] = useState('');

  const handleResetPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResetPinErrorMsg('');
    if (!/^\d{4}$/.test(newResetPin)) {
      setResetPinErrorMsg(language === 'uz' ? "PIN faqat 4 ta raqamdan iborat bo'lishi kerak!" : "PIN must be exactly 4 digits!");
      return;
    }
    if (newResetPin !== confirmResetPin) {
      setResetPinErrorMsg(language === 'uz' ? "Tasdiqlash PIN mos kelmadi!" : "Confirmation PIN does not match!");
      return;
    }

    const success = updateResetPinFromParent(newResetPin);
    if (success) {
      setNewResetPin('');
      setConfirmResetPin('');
      setResetPinSuccessMsg(true);
      setTimeout(() => setResetPinSuccessMsg(false), 3000);
    }
  };

  const dayNum = userProfile.currentDayNumber;
  const currentProgress: DayProgress | undefined = dayProgresses[dayNum];

  const todayMissions = currentProgress?.completedMissions || {
    vocabulary: false,
    translation: false,
    reading: false,
    listening: false,
    writing: false,
    speaking: false,
    grammar: false
  };

  const completedCount = Object.values(todayMissions).filter(Boolean).length;
  const isAllDoneToday = completedCount === 7;

  // Task calculations across all days
  const allDaysList = (Object.values(dayProgresses) as DayProgress[]);
  let completedTasksCount = 0;
  let totalSpentSeconds = 0;
  let vocabMissionsDone = 0;
  let grammarMissionsDone = 0;
  let translationMissionsDone = 0;

  allDaysList.forEach(day => {
    totalSpentSeconds += day.totalTimeSpentSeconds || 0;
    if (day.completedMissions) {
      if (day.completedMissions.vocabulary) vocabMissionsDone++;
      if (day.completedMissions.grammar) grammarMissionsDone++;
      if (day.completedMissions.translation) translationMissionsDone++;
      Object.values(day.completedMissions).forEach(isComp => {
        if (isComp) completedTasksCount++;
      });
    }
  });

  // Proofs count verified by AI
  let verifiedByAiCount = 0;
  if (currentProgress?.missionProofs) {
    Object.values(currentProgress.missionProofs).forEach(proof => {
      if (proof?.verifiedByAi) verifiedByAiCount++;
    });
  }

  // Handle changing pin
  const handlePinChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.trim().length >= 4) {
      updateParentPin(newPin.trim());
      setNewPin('');
      setPinSuccessMsg(true);
      setTimeout(() => setPinSuccessMsg(false), 3000);
    }
  };

  // Calculate dynamic skill accuracies from skillPartBreakdown (default 0%)
  const calcSectionAvg = (partsMap?: Record<string, { accuracyPct?: number; easyCount: number; mediumCount: number; hardCount: number }>) => {
    if (!partsMap) return 0;
    const parts = Object.values(partsMap);
    let totalAcc = 0;
    let counted = 0;
    parts.forEach(p => {
      const totalRatings = p.easyCount + p.mediumCount + p.hardCount;
      if (totalRatings > 0) {
        totalAcc += p.accuracyPct || 0;
        counted++;
      }
    });
    return counted > 0 ? Math.round(totalAcc / counted) : 0;
  };

  const readingAcc = calcSectionAvg(skillPartBreakdown?.readingParts);
  const listeningAcc = calcSectionAvg(skillPartBreakdown?.listeningParts);
  const writingAcc = calcSectionAvg(skillPartBreakdown?.writingParts);
  const speakingAcc = calcSectionAvg(skillPartBreakdown?.speakingParts);
  const grammarAcc = Math.min(100, grammarMissionsDone * 15);
  const translationAcc = Math.min(100, translationMissionsDone * 15);
  const vocabAcc = Math.min(100, vocabMissionsDone * 15);

  const parentSkillBreakdown = [
    { nameUz: "Lug'at (Vocabulary)", nameEn: "Vocabulary", percentage: vocabAcc, color: "bg-emerald-500" },
    { nameUz: "O'qish (Reading)", nameEn: "Reading", percentage: readingAcc, color: "bg-indigo-500" },
    { nameUz: "Eshitish (Listening)", nameEn: "Listening", percentage: listeningAcc, color: "bg-amber-500" },
    { nameUz: "Yozish (Writing)", nameEn: "Writing", percentage: writingAcc, color: "bg-purple-500" },
    { nameUz: "Gapirish (Speaking)", nameEn: "Speaking", percentage: speakingAcc, color: "bg-pink-500" },
    { nameUz: "Grammatika (Grammar)", nameEn: "Grammar", percentage: grammarAcc, color: "bg-rose-500" },
    { nameUz: "Tarjima (Translation)", nameEn: "Translation", percentage: translationAcc, color: "bg-cyan-500" }
  ];

  // Dynamic progress metrics (default 0)
  const weeklyProgressPct = completedTasksCount > 0 ? Math.min(100, Math.round((completedTasksCount / 21) * 100)) : 0;
  const monthlyProgressPct = completedTasksCount > 0 ? Math.min(100, Math.round((completedTasksCount / 210) * 100)) : 0;

  const combinedTotalSeconds = totalSpentSeconds + currentSessionSeconds;
  const totalHours = Math.floor(combinedTotalSeconds / 3600);
  const totalMins = Math.floor((combinedTotalSeconds % 3600) / 60);

  // Time & Session Formatting
  const formatIsoDate = (isoStr?: string) => {
    if (!isoStr) return language === 'uz' ? "Mavjud emas" : "N/A";
    const d = new Date(isoStr);
    const datePart = `${String(d.getDate()).padStart(2, '0')} ${d.toLocaleDateString('en-US', { month: 'short' })}`;
    const timePart = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    return `${datePart}, ${timePart}`;
  };

  const loginTimeDisplay = formatIsoDate(userProfile.lastLoginTime || new Date().toISOString());
  const logoutTimeDisplay = userProfile.lastLogoutTime ? formatIsoDate(userProfile.lastLogoutTime) : (language === 'uz' ? "Online (Hozir Faol)" : "Currently Active");

  const overallSuccessRate = completedTasksCount > 0 
    ? Math.round((vocabAcc + readingAcc + listeningAcc + writingAcc + speakingAcc + grammarAcc + translationAcc) / 7) 
    : 0;

  return (
    <div className="space-y-8 pb-12">
      
      {/* Parent Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-yellow-950 border border-amber-500/30 p-6 md:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'uz' ? "Ota-ona Boshqaruv Paneli (Kuzatuvchi Rol)" : "Parent Guardian Dashboard (Read-Only)"}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-2">
              <span>{userProfile.name || 'Student'}</span>
              <span className="text-amber-400">{language === 'uz' ? "ning Natijalari" : "'s Report"}</span>
            </h1>

            <p className="text-sm text-slate-300 max-w-2xl font-medium leading-relaxed">
              {language === 'uz'
                ? "Ushbu panel ota-onalar uchun xavfsiz nazorat paneli hisoblanadi. Siz farzandingizning darslarini, AI baholarini va intizomini masofadan kuzatishingiz mumkin."
                : "This dedicated dashboard provides real-time oversight of your child's learning discipline, AI proofs, and skill progress."}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-4 text-center min-w-[120px]">
              <p className="text-[11px] uppercase tracking-wider font-bold text-amber-400">
                {language === 'uz' ? "Muvaffaqiyat" : "Success Rate"}
              </p>
              <p className="text-2xl font-black text-white">
                {overallSuccessRate}%
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Today's Status Overview */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-amber-400" />
          <span>{language === 'uz' ? "Bugungi Intizom va Vazifalar Holati" : "Today's Discipline & Status"}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Status 1: All done? */}
          <div className={`p-5 rounded-2xl border space-y-2 ${
            isAllDoneToday ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-amber-950/20 border-amber-500/30'
          }`}>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {language === 'uz' ? "Hamma vazifalar bajarildimi?" : "All Tasks Completed?"}
            </p>
            <div className="flex items-center gap-2">
              {isAllDoneToday ? (
                <>
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  <span className="text-xl font-black text-emerald-300">
                    {language === 'uz' ? "Ha (To'liq Bajarildi)" : "Yes (Fully Done)"}
                  </span>
                </>
              ) : (
                <>
                  <Clock className="w-6 h-6 text-amber-400" />
                  <span className="text-xl font-black text-amber-300">
                    {completedCount} / 7 {language === 'uz' ? "bajarildi" : "done"}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Status 2: Missed tasks */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {language === 'uz' ? "Qaysi vazifalar bajarilmadi" : "Missed Tasks"}
            </p>
            <p className="text-2xl font-black text-rose-400">
              {7 - completedCount} {language === 'uz' ? "ta qoldi" : "remaining"}
            </p>
          </div>

          {/* Status 3: Late tasks */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {language === 'uz' ? "Kech bajarilgan vazifalar" : "Late Tasks"}
            </p>
            <p className="text-2xl font-black text-amber-400">
              0 {language === 'uz' ? "ta" : "tasks"}
            </p>
          </div>

          {/* Status 4: Verified by AI */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {language === 'uz' ? "AI Tasdiqlagan Topshiriqlar" : "AI Verified Tasks"}
            </p>
            <p className="text-2xl font-black text-teal-400">
              {verifiedByAiCount} / {completedCount}
            </p>
          </div>

        </div>
      </div>

      {/* Parent AI Summary Report */}
      <div className="bg-gradient-to-r from-amber-900/30 via-slate-900 to-yellow-900/30 border border-amber-500/30 rounded-3xl p-6 shadow-xl space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <span>{language === 'uz' ? "Ota-ona uchun AI Xulosasi va Tavsiyasi" : "Parent AI Executive Summary"}</span>
            </h3>
            <p className="text-xs text-amber-300 font-mono">Automated Daily Report</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-slate-200 text-sm leading-relaxed font-medium">
          "{language === 'uz'
            ? `Farzandingiz ${userProfile.name || 'Sodiqjon'} Speaking va Vocabulary bo'yicha juda yaxshi rivojlanmoqda. Listening Part 4 va Grammar mashqlariga ko'proq vaqt ajratishi tavsiya etiladi.`
            : `Your child ${userProfile.name || 'Sodiqjon'} is showing excellent mastery in Speaking and Vocabulary. More targeted practice is recommended for Listening Part 4 and Grammar exercises.`}"
        </div>
      </div>

      {/* Skill Breakdown Percentages */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span>{language === 'uz' ? "Ko'nikmalar Tahlili va Foizlari" : "Skill Analysis & Percentages"}</span>
          </h2>
          <span className="text-xs text-slate-400 font-mono">CEFR C1 Metrics</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {parentSkillBreakdown.map((skill) => (
            <div key={skill.nameEn} className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2">
              <div className="flex justify-between items-center text-sm font-extrabold text-white">
                <span>{language === 'uz' ? skill.nameUz : skill.nameEn}</span>
                <span className="text-amber-400 font-black">{skill.percentage}%</span>
              </div>
              <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div 
                  className={`h-full ${skill.color} rounded-full transition-all duration-500`} 
                  style={{ width: `${skill.percentage}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Parent Statistics Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Haftalik Progress</p>
          <p className="text-lg font-black text-indigo-400">{weeklyProgressPct}%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Oylik Progress</p>
          <p className="text-lg font-black text-purple-400">{monthlyProgressPct}%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">O'qish Vaqti</p>
          <p className="text-lg font-black text-emerald-400">{totalHours}h {totalMins}m</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Jami XP</p>
          <p className="text-lg font-black text-amber-400">{userProfile.totalXp}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Jami Coins</p>
          <p className="text-lg font-black text-yellow-400">{userProfile.coins}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Streak</p>
          <p className="text-lg font-black text-orange-400">{userProfile.currentStreak} kun</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Missed Days</p>
          <p className="text-lg font-black text-rose-400">0 kun</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Current Day</p>
          <p className="text-lg font-black text-teal-400">{userProfile.currentDayNumber}</p>
        </div>
      </div>

      {/* Parent Bonus Missions Read-Only Monitoring Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <Gift className="w-5 h-5 text-amber-400" />
            <span>{language === 'uz' ? "Bonus Topshiriqlar Kuzatuvi (Grammar & Speaking)" : "Bonus Missions Read-Only Tracker"}</span>
          </h2>
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold">
            Read-Only
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Grammar Bonus</p>
            <p className="text-base font-black text-emerald-400">{userProfile.bonusStats?.grammarBonusCompleted || 0}</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Speaking Bonus</p>
            <p className="text-base font-black text-indigo-400">{userProfile.bonusStats?.speakingBonusCompleted || 0}</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Bonus XP</p>
            <p className="text-base font-black text-amber-400">+{userProfile.bonusStats?.bonusXpEarned || 0}</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Bonus Coins</p>
            <p className="text-base font-black text-yellow-400">+{userProfile.bonusStats?.bonusCoinsEarned || 0}</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Haftalik Bonus</p>
            <p className="text-base font-black text-purple-400">{userProfile.bonusStats?.weeklyBonusProgress || 0}%</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3.5 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Oylik Bonus</p>
            <p className="text-base font-black text-cyan-400">{userProfile.bonusStats?.monthlyBonusProgress || 0}%</p>
          </div>
        </div>
      </div>

      {/* Parent Today's Activity & Live Login Tracking Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-lg font-black text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-400" />
            <span>{language === 'uz' ? "Bugungi Aktivlik va Kirish-Chiqish Ro'yxati" : "Today's Login & Session Activity"}</span>
          </h2>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {language === 'uz' ? "🟢 Online (Hozir Faol)" : "🟢 Online (Active)"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {language === 'uz' ? "Kirgan vaqti (Login)" : "Login Time"}
            </p>
            <p className="text-base font-black text-white">{loginTimeDisplay}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {language === 'uz' ? "Chiqgan vaqti (Logout)" : "Logout Time"}
            </p>
            <p className="text-base font-black text-slate-300">{logoutTimeDisplay}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {language === 'uz' ? "Jami o'qish vaqti" : "Total Study Time"}
            </p>
            <p className="text-base font-black text-emerald-400">{totalHours}h {totalMins}m</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {language === 'uz' ? "Holati (Current Status)" : "Current Status"}
            </p>
            <p className="text-base font-black text-emerald-300 flex items-center gap-1.5">
              <span>🟢</span>
              <span>{language === 'uz' ? "Online" : "Online"}</span>
            </p>
          </div>
        </div>

        {/* Login Session History List */}
        {userProfile.loginSessions && userProfile.loginSessions.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-800 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {language === 'uz' ? "Sessiyalar tarixi (So'nggi kirishlar)" : "Recent Login Session History"}
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {userProfile.loginSessions.slice(0, 10).map((sess) => (
                <div key={sess.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <p className="font-bold text-white">{sess.loginDate} - {new Date(sess.loginTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</p>
                    <p className="text-[11px] text-slate-400">{sess.device} • {sess.browser}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 font-mono font-bold">
                    {sess.logoutTime ? `${new Date(sess.logoutTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} (Logout)` : (language === 'uz' ? "Faol" : "Active")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Student Mistakes Monitor (Wrong Answer Journal History) */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <XCircle className="w-5 h-5 text-rose-400" />
            <span>{language === 'uz' ? "Talaba Xatolari va Wrong Answer Journal Monitor" : "Student Mistakes Monitoring"}</span>
          </h3>
          <span className="text-xs font-mono font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/30">
            Jami: {(mistakeJournal || []).reduce((a, b) => a + (b.mistakeCount || 1), 0)} xato
          </span>
        </div>

        {(mistakeJournal || []).length === 0 ? (
          <p className="text-xs text-slate-400 py-4 text-center">
            {language === 'uz' ? "Hali birorta xato qayd etilmadi." : "No student mistakes logged yet."}
          </p>
        ) : (
          <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
            {(mistakeJournal || []).slice(0, 15).map((m) => (
              <div key={m.id} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 font-extrabold text-[11px]">
                      {m.skill} • {m.part}
                    </span>
                    <span className="font-bold text-white">{m.topic}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">{m.date}</span>
                </div>

                <p className="text-slate-300">
                  <strong className="text-rose-400">Sababi ({m.errorCategory}):</strong> {m.reason}
                </p>

                <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-800/80">
                  <span className="text-slate-400">Xatolar soni: <strong className="text-white">{m.mistakeCount}</strong></span>
                  <span className={`font-bold ${m.status === 'Fixed ✅' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {m.status || 'Open 🔴'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Reward History & Approvals in Parent View */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>{language === 'uz' ? "Mukofotlar va Coin Tarixi (Reward History)" : "Rewards & Coin History"}</span>
            </h3>
            <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
              Balans: 🪙 {userProfile.coins}
            </span>
          </div>

          {(redeemedRewards || []).length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">
              {language === 'uz' ? "Hozircha sotib olingan mukofotlar yo'q." : "No rewards currently redeemed."}
            </p>
          ) : (
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {(redeemedRewards || []).map((item) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-2xl bg-slate-950 border border-slate-800 gap-2">
                  <div>
                    <p className="text-sm font-bold text-white">
                      {language === 'uz' ? item.titleUz : item.titleEn}
                    </p>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                      Sana: <span className="text-slate-300">{item.redeemedAt}</span> • Sarflandi: <span className="text-rose-400 font-bold">-{item.coinCost} Coins</span>
                    </p>
                  </div>

                  {item.status === 'pending_approval' ? (
                    <button
                      onClick={() => approveReward(item.id)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 cursor-pointer"
                    >
                      {language === 'uz' ? "Tasdiqlash" : "Approve"}
                    </button>
                  ) : (
                    <span className="px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-[11px]">
                      ✓ {language === 'uz' ? "Tasdiqlangan" : "Approved"}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Change Parent Password (PIN) */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Lock className="w-5 h-5 text-indigo-400" />
            <span>{language === 'uz' ? "Parent Dashboard Parolini O'zgartirish" : "Change Parent Password"}</span>
          </h3>

          <p className="text-xs text-slate-400">
            {language === 'uz'
              ? "Ota-ona paneliga kirish uchun yangi maxfiy parolni belgilang."
              : "Set a new secret password for accessing the Parent Dashboard."}
          </p>

          <form onSubmit={handlePinChange} className="space-y-3">
            <input
              type="password"
              value={newPin}
              onChange={(e) => setNewPin(e.target.value)}
              placeholder="*****"
              maxLength={10}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 px-4 text-amber-400 font-mono font-bold tracking-[0.5em] text-center focus:outline-none focus:border-amber-500"
            />

            {pinSuccessMsg && (
              <p className="text-xs font-bold text-emerald-400 text-center flex items-center justify-center gap-1">
                <Check className="w-4 h-4" />
                <span>{language === 'uz' ? "Parol muvaffaqiyatli o'zgartirildi!" : "Password successfully updated!"}</span>
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/20"
            >
              {language === 'uz' ? "Parolni Saqlash" : "Save Password"}
            </button>
          </form>
        </div>

        {/* Change 4-Digit Reset PIN (Security Settings) */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-amber-400" />
              <span>{language === 'uz' ? "Xavfsizlik Sozlamalari: 4-Xonali Reset PIN" : "Security Settings: 4-Digit Reset PIN"}</span>
            </h3>

            <div className="text-[11px] text-slate-400 font-mono">
              <span>{language === 'uz' ? "Oxirgi o'zgartirilgan sana: " : "Last Changed Date: "}</span>
              <span className="text-amber-400 font-bold">
                {userProfile.resetPinLastChangedDate 
                  ? new Date(userProfile.resetPinLastChangedDate).toLocaleString() 
                  : (language === 'uz' ? "Hali o'rnatilmagan" : "Not Set Yet")}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            {language === 'uz'
              ? "Ushbu 4 xonali PIN kod student tomonidan joriy progressni 'Reset All Progress' qilishda talab qilinadi. Talaba bu PIN-ni o'z panelidan ko'ra olmaydi va o'zgartira olmaydi."
              : "This 4-digit PIN is required whenever the student executes 'Reset All Progress'. The student cannot view or modify this PIN from their panel."}
          </p>

          <form onSubmit={handleResetPinSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end pt-2">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">
                {language === 'uz' ? "Yangi 4-xonali PIN" : "New 4-Digit PIN"}
              </label>
              <input
                type="password"
                maxLength={4}
                value={newResetPin}
                onChange={(e) => setNewResetPin(e.target.value.replace(/\D/g, ''))}
                placeholder="• • • •"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-amber-400 font-mono font-black tracking-[0.5em] text-center focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">
                {language === 'uz' ? "PIN-ni Tasdiqlash" : "Confirm PIN"}
              </label>
              <input
                type="password"
                maxLength={4}
                value={confirmResetPin}
                onChange={(e) => setConfirmResetPin(e.target.value.replace(/\D/g, ''))}
                placeholder="• • • •"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-amber-400 font-mono font-black tracking-[0.5em] text-center focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all"
            >
              {language === 'uz' ? "Reset PIN-ni O'zgartirish" : "Change Reset PIN"}
            </button>
          </form>

          {resetPinErrorMsg && (
            <p className="text-xs font-bold text-rose-400 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>{resetPinErrorMsg}</span>
            </p>
          )}

          {resetPinSuccessMsg && (
            <p className="text-xs font-bold text-emerald-400 flex items-center gap-1">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>{language === 'uz' ? "Reset PIN muvaffaqiyatli saqlandi!" : "Reset PIN saved successfully!"}</span>
            </p>
          )}
        </div>

      </div>

      {/* Audit Log Timeline */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <FileText className="w-5 h-5 text-slate-400" />
          <span>{language === 'uz' ? "Harakatlar jurnali (Audit Trail)" : "Parent Activity Audit Log"}</span>
        </h3>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
          {(parentLogs || []).length === 0 ? (
            <p className="text-xs text-slate-500 py-4 text-center">Hozircha harakatlar yo'q.</p>
          ) : (
            (parentLogs || []).map(log => (
              <div key={log.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-xs flex items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-slate-200">{language === 'uz' ? log.actionUz : log.actionEn}</p>
                  <p className="text-slate-400 text-[11px]">{log.details}</p>
                </div>
                <span className="text-[10px] text-slate-500 font-mono shrink-0">{log.timestamp}</span>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};
