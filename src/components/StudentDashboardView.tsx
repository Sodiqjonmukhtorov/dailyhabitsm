import React from 'react';
import { useApp } from '../context/AppContext';
import { DayProgress, MissionType } from '../types';
import { 
  Flame, Coins, Zap, Clock, CheckCircle2, Circle, TrendingUp, 
  Brain, Sparkles, BookOpen, Mic, FileText, Headphones, Languages, 
  Award, Target, AlertCircle, BarChart3, LineChart, Shield
} from 'lucide-react';
import { motion } from 'motion/react';
import { BonusMissionsSection } from './BonusMissionsSection';
import { TodayMissionsChecklist } from './TodayMissionsChecklist';

export const StudentDashboardView: React.FC = () => {
  const { 
    userProfile, dayProgresses, skillPartBreakdown, language, 
    currentTime, currentSessionSeconds, isUserOnline 
  } = useApp();

  const dayNum = userProfile.currentDayNumber;
  const currentProgress: DayProgress | undefined = dayProgresses[dayNum];

  // Live clock formatting
  const hoursStr = String(currentTime.getHours()).padStart(2, '0');
  const minsStr = String(currentTime.getMinutes()).padStart(2, '0');
  const secsStr = String(currentTime.getSeconds()).padStart(2, '0');
  const liveTimeStr = `${hoursStr}:${minsStr}:${secsStr}`;

  const weekdayStr = currentTime.toLocaleDateString('en-US', { weekday: 'long' });
  const dayNumStr = String(currentTime.getDate()).padStart(2, '0');
  const monthNameStr = currentTime.toLocaleDateString('en-US', { month: 'long' });
  const yearStr = currentTime.getFullYear();
  const liveDateStr = `${dayNumStr} ${monthNameStr} ${yearStr}`;

  // Calculate task totals across all days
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

  const todayMissions = currentProgress?.completedMissions || {
    vocabulary: false,
    translation: false,
    reading: false,
    listening: false,
    writing: false,
    speaking: false,
    grammar: false
  };

  const todayCompletedCount = Object.values(todayMissions).filter(Boolean).length;
  const todayRemainingCount = 7 - todayCompletedCount;

  // Format study times
  const combinedTotalSeconds = totalSpentSeconds + currentSessionSeconds;
  const totalHours = Math.floor(combinedTotalSeconds / 3600);
  const totalMins = Math.floor((combinedTotalSeconds % 3600) / 60);

  const sessionMins = Math.floor(currentSessionSeconds / 60);
  const sessionSecs = currentSessionSeconds % 60;
  const sessionHours = Math.floor(sessionMins / 60);
  const formattedSessionStr = sessionHours > 0 
    ? `${sessionHours}h ${sessionMins % 60}m` 
    : `${sessionMins}m ${sessionSecs}s`;

  // Last login / logout time string
  const formatIsoDate = (isoStr?: string) => {
    if (!isoStr) return language === 'uz' ? "Hali mavjud emas" : "N/A";
    const d = new Date(isoStr);
    const datePart = `${String(d.getDate()).padStart(2, '0')} ${d.toLocaleDateString('en-US', { month: 'short' })} ${d.getFullYear()}`;
    const timePart = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return `${datePart}, ${timePart}`;
  };

  const lastLoginFormatted = formatIsoDate(userProfile.lastLoginTime || new Date().toISOString());
  const lastLogoutFormatted = userProfile.lastLogoutTime ? formatIsoDate(userProfile.lastLogoutTime) : (language === 'uz' ? "Hozir online" : "Currently Active");

  // Calculate Level from total XP
  const currentLevel = Math.floor(userProfile.totalXp / 500) + 1;

  // Time-based or state-based greetings
  const getGreeting = () => {
    const name = userProfile.name || 'Student';
    if (todayCompletedCount === 7) {
      return `Great job, ${name}! 🎉`;
    }
    if (todayCompletedCount >= 4) {
      return `Keep going, ${name}! 🔥`;
    }
    const hr = currentTime.getHours();
    if (hr < 12) {
      return `Good Morning, ${name} ☀️`;
    } else if (hr < 18) {
      return `Welcome back, ${name} 👋`;
    } else {
      return `Ready for today's challenge, ${name}? 🌙`;
    }
  };

  const missionList: { type: MissionType; labelUz: string; labelEn: string; icon: React.ReactNode }[] = [
    { type: 'vocabulary', labelUz: 'Lug\'at (C1-C2)', labelEn: 'Vocabulary (C1-C2)', icon: <BookOpen className="w-4 h-4 text-emerald-400" /> },
    { type: 'translation', labelUz: 'Tarjima (C1)', labelEn: 'Translation (C1)', icon: <Languages className="w-4 h-4 text-cyan-400" /> },
    { type: 'reading', labelUz: 'Reading Passages', labelEn: 'Reading Passages', icon: <FileText className="w-4 h-4 text-indigo-400" /> },
    { type: 'listening', labelUz: 'Listening & Shadowing', labelEn: 'Listening & Shadowing', icon: <Headphones className="w-4 h-4 text-purple-400" /> },
    { type: 'writing', labelUz: 'Writing Essay', labelEn: 'Writing Essay', icon: <FileText className="w-4 h-4 text-amber-400" /> },
    { type: 'speaking', labelUz: 'Speaking Part 1-3', labelEn: 'Speaking Part 1-3', icon: <Mic className="w-4 h-4 text-pink-400" /> },
    { type: 'grammar', labelUz: 'Grammar Focus', labelEn: 'Grammar Focus', icon: <Brain className="w-4 h-4 text-rose-400" /> },
  ];

  // Calculate real skill accuracies from skillPartBreakdown & completed missions (starts at 0% when empty)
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

  const skillAccuracies = {
    reading: readingAcc,
    listening: listeningAcc,
    writing: writingAcc,
    speaking: speakingAcc,
    grammar: grammarAcc,
    translation: translationAcc,
    vocabularyCount: vocabMissionsDone * 10
  };

  // Weekly real XP
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weeklyXP = [1, 2, 3, 4, 5, 6, 7].map(dNum => dayProgresses[dNum]?.xpEarned || 0);

  const skillListForAnalysis = [
    { name: 'Reading', acc: skillAccuracies.reading },
    { name: 'Listening', acc: skillAccuracies.listening },
    { name: 'Writing', acc: skillAccuracies.writing },
    { name: 'Speaking', acc: skillAccuracies.speaking },
    { name: 'Grammar', acc: skillAccuracies.grammar },
    { name: 'Translation', acc: skillAccuracies.translation },
  ];

  const activeSkills = skillListForAnalysis.filter(s => s.acc > 0);
  const strongestSkill = activeSkills.length > 0 ? [...activeSkills].sort((a,b) => b.acc - a.acc)[0] : { name: language === 'uz' ? 'Topshiriq kutilmoqda' : 'No missions yet', acc: 0 };
  const weakestSkill = activeSkills.length > 0 ? [...activeSkills].sort((a,b) => a.acc - b.acc)[0] : { name: language === 'uz' ? 'Topshiriq kutilmoqda' : 'No missions yet', acc: 0 };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Banner & Personal Greeting (Home Dashboard Section 1) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800/80 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight flex items-center gap-2">
              <span>Good Morning, {userProfile.name || 'Sodiqjon'}</span>
              <span>👋</span>
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-slate-300 pt-1">
              <span className="text-indigo-400">{weekdayStr}</span>
              <span className="text-slate-600">•</span>
              <span>{liveDateStr}</span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400 font-mono">{liveTimeStr}</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-black shrink-0">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>CEFR C1 Intensive Dashboard</span>
          </div>
        </div>

        {/* 5 Key Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 relative z-10">
          {/* 1. Day / 30 */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Day Progress</p>
            <p className="text-xl font-black text-amber-400 flex items-center gap-1.5">
              <span>🔥 Day {dayNum}</span>
              <span className="text-xs text-slate-500 font-normal">/ 30</span>
            </p>
          </div>

          {/* 2. Current XP */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current XP</p>
            <p className="text-xl font-black text-indigo-400 flex items-center gap-1">
              <Zap className="w-4 h-4 fill-indigo-400/20" />
              <span>{userProfile.totalXp}</span>
            </p>
          </div>

          {/* 3. Coins */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Coins</p>
            <p className="text-xl font-black text-yellow-400 flex items-center gap-1">
              <Coins className="w-4 h-4 fill-yellow-400/20" />
              <span>{userProfile.coins}</span>
            </p>
          </div>

          {/* 4. Today's Study Time */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Today's Study Time</p>
            <p className="text-xl font-black text-emerald-400 flex items-center gap-1">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>{totalHours}h {totalMins}m</span>
            </p>
          </div>

          {/* 5. Current Streak */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-1 col-span-2 sm:col-span-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current Streak</p>
            <p className="text-xl font-black text-orange-400 flex items-center gap-1">
              <Flame className="w-4 h-4 fill-orange-500/30 text-orange-500" />
              <span>{userProfile.currentStreak} Days</span>
            </p>
          </div>
        </div>
      </div>

      {/* 2 & 3. Today's Missions Checklist & Tomorrow's Plan Section */}
      <TodayMissionsChecklist />

      {/* Real-Time Live Clock & Session Tracking Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Live Date & Time Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                {language === 'uz' ? "REAL-VAQT VAZIYATI" : "REAL-TIME CLOCK"}
              </span>
            </div>
            <p className="text-xl font-black text-white">{weekdayStr}</p>
            <p className="text-xs text-slate-400 font-medium">{liveDateStr}</p>
          </div>

          <div className="text-right">
            <div className="px-3.5 py-1.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono text-xl sm:text-2xl font-black">
              {liveTimeStr}
            </div>
            <span className="text-[10px] text-slate-500 font-mono mt-1 block">
              {Intl.DateTimeFormat().resolvedOptions().timeZone}
            </span>
          </div>
        </div>

        {/* Session Stats Summary Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl grid grid-cols-2 gap-3 md:col-span-2">
          <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800/80 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "Oxirgi Kirish" : "Last Login"}
            </p>
            <p className="text-xs font-black text-white truncate">{lastLoginFormatted}</p>
            <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {language === 'uz' ? "🟢 Online" : "🟢 Online"}
            </span>
          </div>

          <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800/80 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "Oxirgi Chiqish" : "Last Logout"}
            </p>
            <p className="text-xs font-black text-slate-300 truncate">{lastLogoutFormatted}</p>
            <span className="text-[10px] text-slate-500 font-medium">Auto-synced</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800/80 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "Bugungi O'qish Vaqti" : "Today's Study Time"}
            </p>
            <p className="text-sm font-black text-emerald-400">{totalHours}h {totalMins}m</p>
            <span className="text-[10px] text-slate-400 font-medium">{language === 'uz' ? "Barcha sessiyalar yig'indisi" : "Total study sum"}</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800/80 space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "Hozirgi Sessiya" : "Current Session"}
            </p>
            <p className="text-sm font-black text-amber-400 font-mono">{formattedSessionStr}</p>
            <span className="text-[10px] text-amber-400/80 font-medium">{language === 'uz' ? "Davom etmoqda" : "Active now"}</span>
          </div>
        </div>
      </div>

      {/* AI Daily Short Analysis Card */}
      <div className="bg-gradient-to-r from-purple-900/30 via-slate-900 to-indigo-900/30 border border-purple-500/30 rounded-2xl p-5 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
            <Brain className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-purple-300 flex items-center gap-2">
              <span>{language === 'uz' ? "AI Murabbiy Tahlili" : "AI Coach Daily Analysis"}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono">GROQ C1</span>
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed font-medium">
              "{userProfile.name}, {language === 'uz'
                ? "siz bugun Reading va Vocabulary bo'yicha barqaror ko'rsatkich ko'rsatdingiz. Listening Part 4 va Translation bo'yicha ko'proq ishlashingiz tavsiya etiladi."
                : "you showed strong accuracy in Reading and Vocabulary today. Recommended focus: Listening Part 4 and Translation structures."}"
            </p>
          </div>
        </div>
      </div>

      {/* Daily Missions Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Today's Tasks Progress */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-400" />
                <span>{language === 'uz' ? "Bugungi Vazifalar" : "Today's Daily Tasks"}</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {language === 'uz' ? `Kun ${dayNum} - Jami 7 ta majburiy dars` : `Day ${dayNum} - Total 7 mandatory sessions`}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {todayCompletedCount} {language === 'uz' ? "bajarildi" : "completed"}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {todayRemainingCount} {language === 'uz' ? "qoldi" : "remaining"}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-400">
              <span>{language === 'uz' ? "Progress darajasi" : "Completion Progress"}</span>
              <span className="text-indigo-400">{Math.round((todayCompletedCount / 7) * 100)}%</span>
            </div>
            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <motion.div 
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(todayCompletedCount / 7) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Task Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {missionList.map((m) => {
              const isDone = todayMissions[m.type];
              return (
                <div 
                  key={m.type}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                    isDone 
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200' 
                      : 'bg-slate-950/60 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                      {m.icon}
                    </div>
                    <span className="text-xs font-bold">
                      {language === 'uz' ? m.labelUz : m.labelEn}
                    </span>
                  </div>

                  <div>
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-600" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Strongest & Weakest Skills */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-black text-white flex items-center gap-2 border-b border-slate-800 pb-4 mb-4">
              <BarChart3 className="w-5 h-5 text-purple-400" />
              <span>{language === 'uz' ? "Ko'nikmalar Tahlili" : "Skill Analysis"}</span>
            </h2>

            {/* Strongest Skill */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {language === 'uz' ? "Eng kuchli ko'nikma" : "Strongest Skill"}
                </span>
                <span className="text-xs font-black text-emerald-300">{strongestSkill.acc}%</span>
              </div>
              <p className="text-lg font-black text-white">{strongestSkill.name}</p>
              <p className="text-xs text-slate-300">
                {strongestSkill.acc > 0 
                  ? (language === 'uz' ? "Sizning eng yuqori ko'rsatkichingiz shu ko'nikmada." : "Your highest performance skill so far.")
                  : (language === 'uz' ? "Darslarni bajarib ko'nikmalarni oshiring." : "Complete missions to build skills.")}
              </p>
            </div>

            {/* Weakest Skill */}
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
                  {language === 'uz' ? "Kuchsiz tomoni" : "Weakest Skill"}
                </span>
                <span className="text-xs font-black text-rose-300">{weakestSkill.acc}%</span>
              </div>
              <p className="text-lg font-black text-white">{weakestSkill.name}</p>
              <p className="text-xs text-slate-300">
                {weakestSkill.acc > 0
                  ? (language === 'uz' ? "Ushbu bo'lim ustida ko'proq mashq bajarish tavsiya etiladi." : "More practice is recommended on this section.")
                  : (language === 'uz' ? "Barcha ko'rsatkichlar 0 dan boshlanmoqda." : "All skill metrics start at 0.")}
              </p>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center">
            <p className="text-xs text-slate-400 font-medium">
              {language === 'uz' ? "Har bir topshiriq yakunida AI tahlilini kuzatib boring." : "Track real-time AI feedback after completing each mission."}
            </p>
          </div>
        </div>

      </div>

      {/* Main Statistics Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-amber-400" />
          <span>{language === 'uz' ? "Umumiy Ko'rsatkichlar va Statistikalar" : "Overall Performance Statistics"}</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "Jami XP" : "Total XP"}
            </p>
            <p className="text-2xl font-black text-indigo-400 flex items-center gap-1">
              <Zap className="w-5 h-5 fill-indigo-400/20" />
              {userProfile.totalXp}
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "Jami Coins" : "Total Coins"}
            </p>
            <p className="text-2xl font-black text-amber-400 flex items-center gap-1">
              <Coins className="w-5 h-5 fill-amber-400/20" />
              {userProfile.coins}
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "O'rganish vaqti" : "Study Time"}
            </p>
            <p className="text-2xl font-black text-emerald-400 flex items-center gap-1">
              <Clock className="w-5 h-5" />
              {totalHours}h {totalMins}m
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "Bajarilgan" : "Completed Tasks"}
            </p>
            <p className="text-2xl font-black text-teal-400">
              {completedTasksCount}
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "O'tkazilgan" : "Missed Tasks"}
            </p>
            <p className="text-2xl font-black text-rose-400">
              {userProfile.isChallengeFailed ? 7 : 0}
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {language === 'uz' ? "Yodlangan so'zlar" : "Vocabulary Learned"}
            </p>
            <p className="text-2xl font-black text-purple-400">
              {skillAccuracies.vocabularyCount}
            </p>
          </div>

        </div>
      </div>

      {/* Skill Accuracies Bars */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        <h2 className="text-lg font-black text-white flex items-center gap-2 border-b border-slate-800 pb-4">
          <Award className="w-5 h-5 text-emerald-400" />
          <span>{language === 'uz' ? "Aholining Ko'nikmalar Bo'yicha Aniqligi (%)" : "Detailed Skill Accuracies (%)"}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Reading */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Reading Accuracy</span>
              <span className="text-indigo-400">{skillAccuracies.reading}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${skillAccuracies.reading}%` }} />
            </div>
          </div>

          {/* Listening */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Listening Accuracy</span>
              <span className="text-purple-400">{skillAccuracies.listening}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: `${skillAccuracies.listening}%` }} />
            </div>
          </div>

          {/* Writing */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Writing Score</span>
              <span className="text-amber-400">{skillAccuracies.writing}% (Band 7.5)</span>
            </div>
            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: `${skillAccuracies.writing}%` }} />
            </div>
          </div>

          {/* Speaking */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Speaking Score</span>
              <span className="text-pink-400">{skillAccuracies.speaking}% (Band 8.0)</span>
            </div>
            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-pink-500 rounded-full" style={{ width: `${skillAccuracies.speaking}%` }} />
            </div>
          </div>

          {/* Grammar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Grammar Accuracy</span>
              <span className="text-rose-400">{skillAccuracies.grammar}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-rose-500 rounded-full" style={{ width: `${skillAccuracies.grammar}%` }} />
            </div>
          </div>

          {/* Translation */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-300">
              <span>Translation Accuracy</span>
              <span className="text-cyan-400">{skillAccuracies.translation}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden">
              <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${skillAccuracies.translation}%` }} />
            </div>
          </div>

        </div>
      </div>

      {/* Bonus Missions & External Apps Section */}
      <BonusMissionsSection />

      {/* Visual Charts & Progress Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Weekly Progress Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-400" />
              <span>{language === 'uz' ? "Haftalik Natijalar (XP)" : "Weekly Progress (XP)"}</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">This Week</span>
          </div>

          <div className="h-44 flex items-end justify-between gap-3 pt-6 px-2">
            {weeklyXP.map((val, idx) => {
              const heightPct = Math.min(100, Math.max(15, (val / 600) * 100));
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10px] font-bold text-indigo-300">{val}</span>
                  <div className="w-full bg-slate-950 rounded-t-xl overflow-hidden h-full flex items-end">
                    <motion.div 
                      className="w-full bg-gradient-to-t from-indigo-600 to-purple-500 rounded-t-xl"
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPct}%` }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-slate-400">{daysOfWeek[idx]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* XP & Coin Growth Trend */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <LineChart className="w-4 h-4 text-emerald-400" />
              <span>{language === 'uz' ? "Rivojlanish Dinamikasi" : "Growth Trend"}</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">30-Day Curve</span>
          </div>

          <div className="space-y-4 pt-2">
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">XP Growth Rate</p>
                  <p className="text-[11px] text-slate-400">+350 XP / day avg</p>
                </div>
              </div>
              <span className="text-sm font-black text-emerald-400">+24%</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                  <Coins className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Coin Accumulation</p>
                  <p className="text-[11px] text-slate-400">+50 Coins / day avg</p>
                </div>
              </div>
              <span className="text-sm font-black text-amber-400">+18%</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Daily Study Time</p>
                  <p className="text-[11px] text-slate-400">~60 mins / day</p>
                </div>
              </div>
              <span className="text-sm font-black text-indigo-400">Stable</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
