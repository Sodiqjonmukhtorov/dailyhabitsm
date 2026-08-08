import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, Circle, Lock, Unlock, Sparkles, BookOpen, 
  Languages, FileText, Headphones, Mic, Brain, Dumbbell, 
  Milk, Moon, Gift, ArrowRight, Trophy, BarChart3, AlertCircle, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { IntelligentMissionModal } from './IntelligentMissionModal';
import { TodayAnalysisModal } from './TodayAnalysisModal';

export const TodayMissionsChecklist: React.FC = () => {
  const { 
    userProfile, 
    dayProgresses, 
    completeMission, 
    finishDayMissions,
    getUnlockTimeRemaining,
    language, 
    triggerConfetti 
  } = useApp();

  const dayNum = userProfile.currentDayNumber;
  const currentProgress = dayProgresses[dayNum];
  const isDayFinished = currentProgress?.isFinishedAndLocked || currentProgress?.isCompleted || false;

  const [activeModalKey, setActiveModalKey] = useState<string | null>(null);
  const [showNextDayModal, setShowNextDayModal] = useState<boolean>(false);
  const [showAnalysisModal, setShowAnalysisModal] = useState<boolean>(false);

  // Next day unlock countdown state
  const unlockInfo = getUnlockTimeRemaining(dayNum + 1);

  // 12 items checklist
  const [checklist, setChecklist] = useState<{ [key: string]: boolean }>({
    reading: false,
    listening: false,
    writing: false,
    speaking: false,
    mockExam: false,
    vocabulary: false,
    translation: false,
    grammar: false,
    workout: false,
    protein: false,
    powerNap: false,
    bonusMission: false,
  });

  // Track progress percentages
  const [skillProgress, setSkillProgress] = useState({
    reading: 0,
    listening: 0,
    writing: 0,
    speaking: 0,
    mock: 0
  });

  // Sync state with existing completedMissions from context or locked day status
  useEffect(() => {
    if (currentProgress?.completedMissions || isDayFinished) {
      const comp = (currentProgress?.completedMissions as any) || {};
      setChecklist(prev => ({
        ...prev,
        vocabulary: isDayFinished ? true : !!comp.vocabulary,
        translation: isDayFinished ? true : !!comp.translation,
        grammar: isDayFinished ? true : !!comp.grammar,
        reading: isDayFinished ? true : !!comp.reading,
        listening: isDayFinished ? true : !!comp.listening,
        writing: isDayFinished ? true : !!comp.writing,
        speaking: isDayFinished ? true : !!comp.speaking,
        mockExam: isDayFinished ? true : !!prev.mockExam
      }));
    }
  }, [currentProgress, isDayFinished]);

  // Update progress percentages when checklist changes
  useEffect(() => {
    setSkillProgress({
      reading: checklist.reading ? 100 : 0,
      listening: checklist.listening ? 100 : 0,
      writing: checklist.writing ? 100 : 0,
      speaking: checklist.speaking ? 100 : 0,
      mock: checklist.mockExam ? 100 : 0,
    });
  }, [checklist]);

  // Core 5 CEFR Missions
  const coreMissions = [
    {
      key: 'reading',
      title: language === 'uz' ? "📖 MISSION 1 — READING" : "📖 MISSION 1 — READING",
      subtitle: "Reading Diagnostic (Part 1–5 • 35 Questions)",
      desc: language === 'uz' ? "Part 1 (0/6) • Part 2 (0/6) • Part 3 (0/7) • Part 4 (0/8) • Part 5 (0/8) — Jami 35 savol" : "Part 1 (0/6) • Part 2 (0/6) • Part 3 (0/7) • Part 4 (0/8) • Part 5 (0/8) — 35 Questions Total",
      icon: <FileText className="w-5 h-5 text-indigo-400" />,
      color: "from-indigo-900/30 via-slate-900 to-indigo-950/40 border-indigo-500/30"
    },
    {
      key: 'listening',
      title: language === 'uz' ? "🎧 MISSION 2 — LISTENING" : "🎧 MISSION 2 — LISTENING",
      subtitle: "Listening Diagnostic (Part 1–6 • 35 Questions)",
      desc: language === 'uz' ? "Part 1 (0/8) • Part 2 (0/6) • Part 3 (0/4) • Part 4 (0/5) • Part 5 (0/6) • Part 6 (0/6) — Jami 35 savol" : "Part 1 (0/8) • Part 2 (0/6) • Part 3 (0/4) • Part 4 (0/5) • Part 5 (0/6) • Part 6 (0/6) — 35 Questions Total",
      icon: <Headphones className="w-5 h-5 text-purple-400" />,
      color: "from-purple-900/30 via-slate-900 to-purple-950/40 border-purple-500/30"
    },
    {
      key: 'writing',
      title: language === 'uz' ? "✍️ MISSION 3 — WRITING" : "✍️ MISSION 3 — WRITING",
      subtitle: "Writing Diagnostic (Part 1.1, 1.2 & Part 2 Essay)",
      desc: language === 'uz' ? "Part 1.1 + Part 1.2 + 250+ words Essay with AI Feedback on Grammar, Vocab & Structure" : "Part 1.1 + Part 1.2 + 250+ words Essay with AI Evaluation",
      icon: <FileText className="w-5 h-5 text-amber-400" />,
      color: "from-amber-900/30 via-slate-900 to-amber-950/40 border-amber-500/30"
    },
    {
      key: 'speaking',
      title: language === 'uz' ? "🎤 MISSION 4 — SPEAKING" : "🎤 MISSION 4 — SPEAKING",
      subtitle: "Speaking Diagnostic (Part 1.1, 1.2, Part 2 & Part 3)",
      desc: language === 'uz' ? "Short answers + Cue Card 2 min speech + Extended Opinion with AI audio analysis" : "Short answers + Cue Card 2 min speech + Extended Opinion with AI analysis",
      icon: <Mic className="w-5 h-5 text-pink-400" />,
      color: "from-pink-900/30 via-slate-900 to-pink-950/40 border-pink-500/30"
    },
    {
      key: 'mockExam',
      title: language === 'uz' ? "📝 MISSION 5 — MOCK EXAM" : "📝 MISSION 5 — MOCK EXAM",
      subtitle: "Initial Diagnostic Mini Mock Exam",
      desc: language === 'uz' ? "Calculates initial Reading %, Listening %, Writing %, Speaking % & Overall Band" : "Initial Diagnostic Result calculator for baseline CEFR band",
      icon: <Trophy className="w-5 h-5 text-yellow-400" />,
      color: "from-yellow-900/30 via-slate-900 to-yellow-950/40 border-yellow-500/30"
    }
  ];

  // Secondary supporting tasks
  const secondaryMissions = [
    { key: 'vocabulary', labelUz: "Vocabulary (20 C1 Synonyms)", labelEn: "Vocabulary (20 C1 Synonyms)", icon: <BookOpen className="w-4 h-4 text-emerald-400" /> },
    { key: 'grammar', labelUz: "Grammar (Inversion & Rules)", labelEn: "Grammar (Inversion & Rules)", icon: <Brain className="w-4 h-4 text-rose-400" /> },
    { key: 'translation', labelUz: "Translation (20 Sentences)", labelEn: "Translation (20 Sentences)", icon: <Languages className="w-4 h-4 text-cyan-400" /> },
    { key: 'workout', labelUz: "Fitness Workout (30m)", labelEn: "Fitness Workout (30m)", icon: <Dumbbell className="w-4 h-4 text-teal-400" /> },
    { key: 'protein', labelUz: "Protein Shake", labelEn: "Protein Shake", icon: <Milk className="w-4 h-4 text-blue-400" /> },
    { key: 'powerNap', labelUz: "Power Nap (20m Rest)", labelEn: "Power Nap (20m Rest)", icon: <Moon className="w-4 h-4 text-violet-400" /> },
    { key: 'bonusMission', labelUz: "C1 Bonus Challenge", labelEn: "C1 Bonus Challenge", icon: <Gift className="w-4 h-4 text-yellow-400" /> },
  ];

  const handleVerifyMission = (key: string) => {
    if (isDayFinished) return; // Prevent edits if day is finished
    setChecklist(prev => ({ ...prev, [key]: true }));
  };

  const isAllCoreCompleted = checklist.reading && checklist.listening && checklist.writing && checklist.speaking && checklist.mockExam;

  const handleFinishTodayMissions = () => {
    if (isDayFinished) {
      setShowAnalysisModal(true);
      return;
    }

    if (!isAllCoreCompleted) {
      alert(language === 'uz'
        ? "Kunni yakunlash uchun kamida barcha 5 ta asosiy CEFR missiyalarini (Reading, Listening, Writing, Speaking, Mock Exam) bajarishingiz shart!"
        : "You must complete all 5 core CEFR missions (Reading, Listening, Writing, Speaking, Mock Exam) before finishing!");
      return;
    }

    // Call context finishDayMissions for idempotency & locking
    const result = finishDayMissions(dayNum);
    
    if (result.success) {
      setShowAnalysisModal(true);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* AI Adaptation Advice Banner */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900 border border-indigo-500/30 rounded-3xl p-5 shadow-xl space-y-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-widest text-indigo-300">
            {language === 'uz' ? "AI DUST — KUNLIK SHAXSIY MOSLASHUV" : "AI ADAPTIVE DAILY PLAN"}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
          {language === 'uz'
            ? `"Kecha Reading Part 3 va Listening Part 2 siz uchun eng qiyin bo'ldi. Bugun shu Partlarga ko'proq vaqt va 2 ta qo'shimcha mashq ajratamiz."`
            : `"Yesterday Reading Part 3 and Listening Part 2 were hardest for you. Today we allocate extra time to these parts."`}
        </p>
      </div>

      {/* Main Today's Plan Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6">
        
        {/* Top Header: DAY 1 / 30 & Today's Goal */}
        <div className="border-b border-slate-800 pb-5 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-black text-xs uppercase tracking-wider">
                DAY {dayNum} / 30 REJA
              </span>
              <h2 className="text-2xl font-black text-white mt-1">
                CEFR Multi-Level Intensive Plan
              </h2>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Core CEFR Progress</span>
              <span className="text-xl font-black text-emerald-400">
                {Object.keys(skillProgress).filter(k => (skillProgress as any)[k] === 100).length} / 5
              </span>
            </div>
          </div>

          {/* Today's Main Goal Card */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] font-black uppercase text-indigo-400 tracking-wider block">
              Today's Main Goal:
            </span>
            <p className="text-sm font-bold text-white">
              Reading, Listening, Writing va Speaking darajangizni aniqlash va boshlang'ich natijani olish.
            </p>
          </div>

          {/* Today's Progress skill bars */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
            {[
              { label: "📖 Reading", pct: skillProgress.reading, color: "bg-indigo-500" },
              { label: "🎧 Listening", pct: skillProgress.listening, color: "bg-purple-500" },
              { label: "✍️ Writing", pct: skillProgress.writing, color: "bg-amber-500" },
              { label: "🎤 Speaking", pct: skillProgress.speaking, color: "bg-pink-500" },
              { label: "📝 Mock Exam", pct: skillProgress.mock, color: "bg-yellow-500" },
            ].map((skill, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <span className="text-slate-300">{skill.label}</span>
                  <span className="text-emerald-400 font-mono">{skill.pct}%</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className={`h-full ${skill.color} transition-all duration-500`} style={{ width: `${skill.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5 CORE CEFR EXAM MISSIONS */}
        <div className="space-y-3">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>PRIMARY CEFR EXAM MISSIONS (ASOSIY REJA)</span>
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {coreMissions.map((m) => {
              const isChecked = checklist[m.key];
              return (
                <div
                  key={m.key}
                  onClick={() => setActiveModalKey(m.key)}
                  className={`p-4 rounded-2xl border bg-gradient-to-r ${m.color} transition-all cursor-pointer hover:border-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group ${
                    isChecked ? 'opacity-90 ring-1 ring-emerald-500/50' : ''
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 shrink-0 mt-0.5">
                      {m.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-black text-white group-hover:text-amber-300 transition-colors">
                          {m.title}
                        </h4>
                        {isChecked && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold">
                            ✔ Completed
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-indigo-300 font-bold mt-0.5">{m.subtitle}</p>
                      <p className="text-[11px] text-slate-400 mt-1">{m.desc}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all shrink-0 flex items-center gap-1.5 ${
                      isChecked
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30'
                    }`}
                  >
                    <span>{isChecked ? "Review Mission" : "Nima qilish kerak? (Open)"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECONDARY SUPPORTING MISSIONS */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
            SUPPORTING TASKS (QO'SHIMCHA MAHMQIYATLAR)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {secondaryMissions.map((item) => {
              const isChecked = checklist[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveModalKey(item.key)}
                  className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                    isChecked
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                      : 'bg-slate-950/80 hover:bg-slate-800/50 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 shrink-0">
                      {item.icon}
                    </div>
                    <span className={`text-xs font-bold ${isChecked ? 'line-through text-emerald-300 opacity-80' : 'text-slate-200'}`}>
                      {language === 'uz' ? item.labelUz : item.labelEn}
                    </span>
                  </div>

                  {isChecked ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* FINISH TODAY'S MISSIONS OR VIEW ANALYSIS BUTTON */}
        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-white">
              {isDayFinished ? "✅ Bugungi Kun Yopilgan & Qulf doimiy saqlanadi" : "❗ Checkbox = Reward emas"}
            </p>
            <p className="text-[11px] text-slate-400">
              {isDayFinished 
                ? "Barcha topshiriqlar bazaga saqlandi. Bugungi kunlik progress va AI diagnostika ma'lumotlarini istalgan payt ko'rishingiz mumkin."
                : "XP, Coin va Kunlik streak faqat 'Finish Today's Missions' tugmasini bosgandan so'ng hisoblanadi."}
            </p>
          </div>

          {isDayFinished ? (
            <button
              type="button"
              onClick={() => setShowAnalysisModal(true)}
              className="px-7 py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white shadow-xl shadow-indigo-500/20 cursor-pointer transition-all"
            >
              <Eye className="w-4 h-4" />
              <span>🎉 View Today's Analysis (Bugungi Tahlilni Ko'rish)</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!isAllCoreCompleted}
              onClick={handleFinishTodayMissions}
              className={`px-7 py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-2xl transition-all ${
                isAllCoreCompleted
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-emerald-500/25 animate-bounce cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>Finish Today's Missions (Kunni Yakunlash)</span>
            </button>
          )}
        </div>
      </div>

      {/* Intelligent Mission Modal */}
      <IntelligentMissionModal
        missionKey={activeModalKey}
        dayNum={dayNum}
        isOpen={!!activeModalKey}
        onClose={() => setActiveModalKey(null)}
        onVerifyAndComplete={handleVerifyMission}
      />

      {/* Today's Completion Analysis Modal */}
      <TodayAnalysisModal
        isOpen={showAnalysisModal}
        dayNum={dayNum}
        onClose={() => setShowAnalysisModal(false)}
      />

      {/* Tomorrow Preview Section & Locked Day 2 Modal */}
      <div className={`bg-slate-900 border rounded-3xl p-6 shadow-xl transition-all relative overflow-hidden ${
        isDayFinished ? 'border-emerald-500/40' : 'border-slate-800 opacity-90'
      }`}>
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${isDayFinished ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-500'}`}>
              {isDayFinished ? <Unlock className="w-5 h-5 text-emerald-400" /> : <Lock className="w-5 h-5 text-slate-400" />}
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                TOMORROW PREVIEW
              </span>
              <h3 className="text-lg font-black text-white">
                {language === 'uz' ? `Tomorrow's Plan (Day ${dayNum + 1} Rejasi)` : `Tomorrow's Plan (Day ${dayNum + 1})`}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowNextDayModal(true)}
            className="px-3.5 py-1.5 rounded-full text-xs font-extrabold border bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20 transition-all flex items-center gap-1 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>🔒 {unlockInfo.isUnlocked ? "Unlocked" : (language === 'uz' ? unlockInfo.textUz : unlockInfo.textEn)}</span>
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <p className="text-xs text-slate-300 font-bold">
            Day {dayNum + 1} Rejalashtirilgan CEFR Vazifalari (Ertaga 01:00 da ochiladi):
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {["Reading Part 2 & 3", "Listening Part 4 & 5", "Writing Essay Part 2", "Speaking Part 2 Cue Card", "20 C1 Vocabulary"].map((task, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-1">
                <span className="text-[10px] text-indigo-400 font-bold uppercase block">Core Task {idx + 1}</span>
                <p className="text-xs font-black text-white">{task}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Locked Next Day Modal */}
      {showNextDayModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl text-center space-y-4"
          >
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
              <Lock className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-black text-white">Day {dayNum + 1} Rejasi Qulflangan</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              {unlockInfo.isUnlocked
                ? `Day ${dayNum + 1} ochildi! O'tishingiz mumkin.`
                : `${language === 'uz' ? unlockInfo.textUz : unlockInfo.textEn}. Bitta kalendar kunida faqat 1 ta kunlik marafon rejasini bajarish tartibi belgilangan.`}
            </p>
            <button
              type="button"
              onClick={() => setShowNextDayModal(false)}
              className="w-full py-3 rounded-2xl bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-black text-xs transition-all cursor-pointer"
            >
              Tushundim (Yopish)
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};
