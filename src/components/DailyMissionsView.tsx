import React, { useState } from 'react';
import { MissionType, MissionProof, Language } from '../types';
import { useApp } from '../context/AppContext';
import { getDayCurriculum } from '../data/cefr30DaysData';
import { TaskDetailModal } from './TaskDetailModal';
import { VocabularyRunner } from './VocabularyRunner';
import { TranslationRunner } from './TranslationRunner';
import { ReadingRunner } from './ReadingRunner';
import { ListeningRunner } from './ListeningRunner';
import { WritingRunner } from './WritingRunner';
import { SpeakingRunner } from './SpeakingRunner';
import { GrammarRunner } from './GrammarRunner';
import { SmartTimetable } from './SmartTimetable';
import { CheckCircle2, Circle, ArrowLeft, Zap, Coins, Clock, Info, Play, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { soundService } from '../services/soundService';

interface DailyMissionsViewProps {
  dayNum: number;
  onBackToRoadmap: () => void;
}

export const DailyMissionsView: React.FC<DailyMissionsViewProps> = ({
  dayNum,
  onBackToRoadmap
}) => {
  const { dayProgresses, completeMission, language, userProfile } = useApp();
  const curriculum = getDayCurriculum(dayNum);
  const currentDayProgress = dayProgresses[dayNum];

  const [inspectingMissionType, setInspectingMissionType] = useState<MissionType | null>(null);
  const [activeMissionType, setActiveMissionType] = useState<MissionType | null>(null);

  const missionConfigs: Array<{
    type: MissionType;
    titleUz: string;
    titleEn: string;
    xp: number;
    coins: number;
    time: string;
  }> = [
    { type: 'vocabulary', titleUz: "1. Vocabulary Recall Test (So'zlashuv)", titleEn: "1. Vocabulary Active Recall Test", xp: 100, coins: 20, time: "15 min" },
    { type: 'translation', titleUz: "2. Translation Practice (Uzbek ↔ English)", titleEn: "2. Sentence Translation Practice", xp: 150, coins: 25, time: "20 min" },
    { type: 'reading', titleUz: "3. CEFR Reading Passage & Quiz", titleEn: "3. CEFR Reading & Mistake Analysis", xp: 200, coins: 30, time: "25 min" },
    { type: 'listening', titleUz: "4. CEFR Listening & Voice Shadowing", titleEn: "4. CEFR Listening & Shadowing", xp: 200, coins: 30, time: "20 min" },
    { type: 'writing', titleUz: "5. CEFR Essay Task & GROQ AI Band", titleEn: "5. CEFR Essay & GROQ AI Band", xp: 300, coins: 40, time: "30 min" },
    { type: 'speaking', titleUz: "6. CEFR Speaking Test & AI Feedback", titleEn: "6. CEFR Speaking & AI Feedback", xp: 300, coins: 40, time: "15 min" },
    { type: 'grammar', titleUz: "7. C1 Grammar Lesson & Quiz", titleEn: "7. C1 Advanced Grammar Quiz", xp: 150, coins: 25, time: "15 min" },
  ];

  const handleMissionComplete = (proof: MissionProof) => {
    soundService.playSuccess();
    const config = missionConfigs.find(c => c.type === proof.missionType);
    if (config) {
      completeMission(dayNum, proof.missionType, proof, config.xp, config.coins);
    }
    setActiveMissionType(null);
  };

  // Render active mission runner if selected
  if (activeMissionType) {
    switch (activeMissionType) {
      case 'vocabulary':
        return (
          <VocabularyRunner
            dayNum={dayNum}
            words={curriculum.vocabulary}
            language={language}
            onComplete={handleMissionComplete}
            onCancel={() => setActiveMissionType(null)}
          />
        );
      case 'translation':
        return (
          <TranslationRunner
            dayNum={dayNum}
            translations={curriculum.translations}
            language={language}
            userApiKey={userProfile.userApiKey}
            onComplete={handleMissionComplete}
            onCancel={() => setActiveMissionType(null)}
          />
        );
      case 'reading':
        return (
          <ReadingRunner
            dayNum={dayNum}
            passage={curriculum.reading}
            language={language}
            onComplete={handleMissionComplete}
            onCancel={() => setActiveMissionType(null)}
          />
        );
      case 'listening':
        return (
          <ListeningRunner
            dayNum={dayNum}
            audio={curriculum.listening}
            language={language}
            onComplete={handleMissionComplete}
            onCancel={() => setActiveMissionType(null)}
          />
        );
      case 'writing':
        return (
          <WritingRunner
            dayNum={dayNum}
            prompt={curriculum.writing}
            language={language}
            userApiKey={userProfile.userApiKey}
            onComplete={handleMissionComplete}
            onCancel={() => setActiveMissionType(null)}
          />
        );
      case 'speaking':
        return (
          <SpeakingRunner
            dayNum={dayNum}
            topic={curriculum.speaking}
            language={language}
            userApiKey={userProfile.userApiKey}
            onComplete={handleMissionComplete}
            onCancel={() => setActiveMissionType(null)}
          />
        );
      case 'grammar':
        return (
          <GrammarRunner
            dayNum={dayNum}
            lesson={curriculum.grammar}
            language={language}
            onComplete={handleMissionComplete}
            onCancel={() => setActiveMissionType(null)}
          />
        );
    }
  }

  const completedCount = currentDayProgress?.missions?.filter(m => m.isCompleted).length || 0;
  const progressPercent = Math.round((completedCount / 7) * 100);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 backdrop-blur-md p-6 rounded-3xl">
        <div className="flex items-center gap-4">
          <button
            onClick={onBackToRoadmap}
            className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all flex items-center gap-2 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'uz' ? "Roadmapga Qaytish" : "Back to Roadmap"}</span>
          </button>

          <div>
            <span className="text-xs font-black uppercase text-indigo-400 tracking-widest">
              CEFR DAY {dayNum} CURRICULUM
            </span>
            <h1 className="text-2xl font-black text-white mt-0.5">
              {language === 'uz' ? curriculum.topicUz : curriculum.topicEn}
            </h1>
          </div>
        </div>

        {/* Day Completion Stats */}
        <div className="flex items-center gap-4 bg-slate-950 px-5 py-3 rounded-2xl border border-slate-800">
          <div className="text-right">
            <p className="text-[10px] uppercase font-bold text-slate-500">
              {language === 'uz' ? "Bugungi Progress" : "Today's Progress"}
            </p>
            <p className="text-sm font-black text-emerald-400">{completedCount} / 7 Missions ({progressPercent}%)</p>
          </div>
          <div className="w-12 h-12 rounded-full border-4 border-indigo-500 flex items-center justify-center font-extrabold text-xs text-white">
            {progressPercent}%
          </div>
        </div>
      </div>

      {/* Smart Personalized Adaptive Timetable */}
      <SmartTimetable dayNum={dayNum} />

      {/* Mission Cards Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span>{language === 'uz' ? "KUNLIK 7 TA SHARTLI VAZIFALAR:" : "7 MANDATORY DAILY MISSIONS:"}</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {missionConfigs.map((config) => {
            const missionProgress = currentDayProgress?.missions?.find(m => m.type === config.type);
            const isCompleted = currentDayProgress?.completedMissions?.[config.type] || missionProgress?.isCompleted || false;

            return (
              <motion.div
                key={config.type}
                whileHover={{ scale: 1.01 }}
                className={`p-6 rounded-3xl border transition-all flex flex-col justify-between space-y-4 ${
                  isCompleted
                    ? 'bg-slate-900/60 border-emerald-500/40 text-slate-300'
                    : 'bg-slate-900 border-slate-800 text-white shadow-xl hover:border-indigo-500/50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-600 shrink-0" />
                    )}
                    <div>
                      <h3 className="font-extrabold text-base text-white">
                        {language === 'uz' ? config.titleUz : config.titleEn}
                      </h3>
                      <div className="flex items-center gap-3 text-xs font-bold text-slate-400 mt-1">
                        <span className="flex items-center gap-1 text-amber-400"><Zap className="w-3.5 h-3.5" />+{config.xp} XP</span>
                        <span className="flex items-center gap-1 text-emerald-400"><Coins className="w-3.5 h-3.5" />+{config.coins} Coins</span>
                        <span className="flex items-center gap-1 text-indigo-400"><Clock className="w-3.5 h-3.5" />{config.time}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setInspectingMissionType(config.type)}
                    className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
                    title="Task Specification"
                  >
                    <Info className="w-4 h-4" />
                  </button>
                </div>

                {/* Footer Controls */}
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
                  <span className="text-xs font-bold">
                    {isCompleted ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {language === 'uz' ? "BAJARILDI & VERIFIED" : "VERIFIED COMPLETED"}
                      </span>
                    ) : (
                      <span className="text-amber-400">
                        {language === 'uz' ? "Kutilmoqda" : "Pending"}
                      </span>
                    )}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setInspectingMissionType(config.type)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold"
                    >
                      {language === 'uz' ? "Tafsilot" : "Detail"}
                    </button>

                    <button
                      onClick={() => setActiveMissionType(config.type)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-md ${
                        isCompleted
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                          : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:opacity-90'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>
                        {isCompleted 
                          ? (language === 'uz' ? "Qayta bajarish" : "Retry") 
                          : (language === 'uz' ? "Boshlash" : "Start")}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Task Specification Modal */}
      <TaskDetailModal
        missionType={inspectingMissionType}
        language={language}
        onClose={() => setInspectingMissionType(null)}
        onStartMission={(type) => setActiveMissionType(type)}
      />

    </div>
  );
};
