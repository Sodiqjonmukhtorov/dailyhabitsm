import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { SUNDAY_STAGE_ROADMAP, EXPANSION_TECHNIQUES, SAMPLE_STAGE_TOPICS, TopicBrainstormPackage } from '../data/speakingStageData';
import { Mic, Play, Pause, RotateCcw, CheckCircle2, Sparkles, Volume2, Calendar, Award, ChevronRight, HelpCircle, FileText, Lightbulb, Users, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { soundService } from '../services/soundService';

export const SundayStagePrepView: React.FC = () => {
  const { language, triggerConfetti } = useApp();

  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const todayName = dayNames[(new Date().getDay() + 6) % 7];
  const [selectedDayOfWeek, setSelectedDayOfWeek] = useState<string>(todayName);

  const [selectedTopic, setSelectedTopic] = useState<TopicBrainstormPackage>(SAMPLE_STAGE_TOPICS[0]);
  const [activeTechniqueId, setActiveTechniqueId] = useState<string>('reason');

  // Speech Timer State
  const [timerSeconds, setTimerSeconds] = useState<number>(120);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [speechRecorded, setSpeechRecorded] = useState<boolean>(false);

  // Checklists
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [stageFinished, setStageFinished] = useState<boolean>(false);

  const step = SUNDAY_STAGE_ROADMAP[selectedDayOfWeek] || SUNDAY_STAGE_ROADMAP['Sunday'];

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds(prev => prev - 1), 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      setSpeechRecorded(true);
      soundService.playFanfare();
      triggerConfetti();
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const handleStartTimer = (duration: number) => {
    soundService.playClick();
    setTimerSeconds(duration);
    setIsTimerRunning(true);
    setSpeechRecorded(false);
  };

  const handleResetTimer = () => {
    soundService.playClick();
    setIsTimerRunning(false);
    setTimerSeconds(120);
    setSpeechRecorded(false);
  };

  const handleToggleChecklist = (idx: number) => {
    soundService.playClick();
    const key = `${selectedDayOfWeek}_${idx}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFinishSundayStage = () => {
    soundService.playFanfare();
    triggerConfetti();
    setStageFinished(true);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      
      {/* View Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-rose-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-black uppercase tracking-wider">
              MULTI LEVEL SPEAKING PART 3 • STAGE SPEECH
            </span>
            <h1 className="text-3xl font-black text-white mt-2">
              {language === 'uz' ? "Yakshanba Sahnadagi Nutq Tayyorgarligi" : "Sunday Parent Stage Presentation Engine"}
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              {language === 'uz' 
                ? "Har yakshanba ota-onalar va oila a'zolari oldida sahnada 2 daqiqalik inglizcha nutq so'zlash uchun haftalik bosqichma-bosqich tayyorgarlik rejasi."
                : "Weekly step-by-step roadmap to deliver a flawless 2-minute Multi-Level Part 3 speech in front of parents."}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 shrink-0">
            <Users className="w-8 h-8 text-rose-400 animate-pulse" />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">
                {language === 'uz' ? "Haftalik Stage Target" : "Stage Goal"}
              </p>
              <p className="text-sm font-black text-rose-300">
                {language === 'uz' ? "2 Minut Sahnada Nutq" : "2-Min Stage Speech"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekday Stage Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {dayNames.map((d) => {
          const st = SUNDAY_STAGE_ROADMAP[d];
          const isSelected = d === selectedDayOfWeek;
          return (
            <button
              key={d}
              onClick={() => setSelectedDayOfWeek(d)}
              className={`px-4 py-2.5 rounded-2xl font-extrabold text-xs transition-all shrink-0 flex items-center gap-2 ${
                isSelected
                  ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg shadow-rose-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span>{st.dayOfWeekUz}</span>
              <span className="opacity-70 text-[10px]">({st.stageTitleUz.split('.')[0]})</span>
            </button>
          );
        })}
      </div>

      {/* Current Step Overview */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase text-rose-400 tracking-wider">
                {(step?.dayOfWeekUz || '').toUpperCase()} • STEP DETAILS
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/30 text-[10px] font-extrabold">
                ⏱ {step.durationMinutes} min
              </span>
            </div>
            <h2 className="text-xl font-black text-white mt-1">
              {language === 'uz' ? step.stageTitleUz : step.stageTitleEn}
            </h2>
          </div>

          {selectedDayOfWeek === 'Sunday' && (
            <button
              onClick={handleFinishSundayStage}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-black text-xs shadow-lg shadow-rose-500/20 flex items-center gap-2"
            >
              <Award className="w-4 h-4" />
              <span>{language === 'uz' ? "Ota-onalar Oldida Sahnaga Chiqdim! ✓" : "Completed Stage Performance! ✓"}</span>
            </button>
          )}
        </div>

        {/* Step Instructions */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">
            {language === 'uz' ? "BUGUNGI VAZIFA KO'RSATMALARI:" : "TODAY'S ACTION STEPS:"}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {(language === 'uz' ? step.instructionsUz : step.instructionsEn).map((inst, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-rose-400 block mb-1">Step {i + 1}:</span>
                {inst}
              </div>
            ))}
          </div>
        </div>

        {/* Action Checklist */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">
            {language === 'uz' ? "CHECKLIST:" : "ACTION CHECKLIST:"}
          </h3>
          <div className="space-y-2">
            {(language === 'uz' ? step.checklistUz : step.checklistEn).map((chk, i) => {
              const isChecked = checkedItems[`${selectedDayOfWeek}_${i}`] || false;
              return (
                <div
                  key={i}
                  onClick={() => handleToggleChecklist(i)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 text-xs font-bold ${
                    isChecked
                      ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${isChecked ? 'text-emerald-400' : 'text-slate-600'}`} />
                  <span>{chk}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Interactive Speech Timer & Practice Studio */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <Mic className="w-6 h-6 text-rose-400" />
            <div>
              <h2 className="text-lg font-black text-white">
                {language === 'uz' ? "Speaking Timer & Nutq Studio" : "Timed Speech Practice Studio"}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {language === 'uz' ? "1 minut va 2 minut to'xtovsiz gapirish mashqlari uchun timer" : "1-minute sprint and 2-minute monologue countdown timer"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleStartTimer(60)}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
            >
              1 Minut Sprint
            </button>
            <button
              onClick={() => handleStartTimer(120)}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-xs font-extrabold text-white"
            >
              2 Minut Stage
            </button>
          </div>
        </div>

        {/* Countdown Display */}
        <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-4">
          <div className="font-mono text-5xl font-black text-rose-400 tracking-wider">
            {Math.floor(timerSeconds / 60)}:{('0' + (timerSeconds % 60)).slice(-2)}
          </div>

          <div className="flex items-center justify-center gap-3">
            {!isTimerRunning ? (
              <button
                onClick={() => setIsTimerRunning(true)}
                className="px-6 py-2.5 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-rose-500/20"
              >
                <Play className="w-4 h-4" />
                <span>{language === 'uz' ? "Gapirishni Boshlash" : "Start Speaking"}</span>
              </button>
            ) : (
              <button
                onClick={() => setIsTimerRunning(false)}
                className="px-6 py-2.5 rounded-2xl bg-amber-500 text-slate-950 font-extrabold text-xs flex items-center gap-2"
              >
                <Pause className="w-4 h-4" />
                <span>{language === 'uz' ? "Pauza" : "Pause"}</span>
              </button>
            )}

            <button
              onClick={handleResetTimer}
              className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{language === 'uz' ? "Qaytadan" : "Reset"}</span>
            </button>
          </div>

          {speechRecorded && (
            <p className="text-xs font-bold text-emerald-400 mt-2">
              🎉 {language === 'uz' ? "Ajoyib! Nutq muvaffaqiyatli yakunlandi va yozildi." : "Splendid! Speech sprint completed!"}
            </p>
          )}
        </div>
      </div>

      {/* 7 Non-Stop Speech Expansion Techniques Engine */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-amber-400" />
            <div>
              <h2 className="text-lg font-black text-white">
                {language === 'uz' ? "2 Daqiqa To'xtovsiz Gapirish uchun 7 ta Fikr Kengaytirish Usuli" : "7 Non-Stop Speech Expansion Techniques"}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {language === 'uz' ? "G'oya tugaganda nutqni to'xtatmasdan rivojlantirish uchun maxsus struktura" : "Core strategic formulas to extend monologue duration without hesitations"}
              </p>
            </div>
          </div>
        </div>

        {/* Technique Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {EXPANSION_TECHNIQUES.map((tech) => (
            <button
              key={tech.id}
              onClick={() => setActiveTechniqueId(tech.id)}
              className={`px-4 py-2 rounded-2xl font-extrabold text-xs transition-all shrink-0 ${
                activeTechniqueId === tech.id
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tech.titleUz}
            </button>
          ))}
        </div>

        {/* Active Technique Display */}
        {(() => {
          const tech = EXPANSION_TECHNIQUES.find(t => t.id === activeTechniqueId) || EXPANSION_TECHNIQUES[0];
          return (
            <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-extrabold text-base text-amber-400">{tech.titleUz}</h3>
                <span className="text-xs font-mono text-slate-400">{tech.titleEn}</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                  <p className="font-bold text-slate-400 uppercase text-[10px]">O'tish Iborasi (Transition Phrase):</p>
                  <p className="text-sm font-extrabold text-white mt-0.5">"{tech.phraseEn}"</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                  <p className="font-bold text-slate-400 uppercase text-[10px]">Namunaviy Misol (Example Nuance):</p>
                  <p className="text-xs text-slate-300 leading-relaxed mt-0.5">{tech.exampleEn}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                  <p className="font-bold text-slate-400 uppercase text-[10px]">Bog'lovchilar (Linking Words):</p>
                  <div className="flex items-center gap-2 flex-wrap mt-1">
                    {tech.linkingWords.map((lw, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 font-mono text-amber-300 font-bold">
                        {lw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

      </div>

    </div>
  );
};
