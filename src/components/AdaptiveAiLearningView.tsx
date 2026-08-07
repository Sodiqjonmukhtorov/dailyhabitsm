import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ReadingPart, ListeningPart, WritingPart, SpeakingPart, PartRatingStats } from '../types';
import { 
  Brain, Sparkles, TrendingUp, AlertTriangle, BookOpen, 
  CheckCircle2, ArrowRight, Zap, Lightbulb, Play, Calendar
} from 'lucide-react';
import { soundService } from '../services/soundService';

export const AdaptiveAiLearningView: React.FC = () => {
  const { language, skillPartBreakdown } = useApp();
  const [activeTab, setActiveTab] = useState<'reading' | 'listening' | 'writing' | 'speaking'>('reading');

  const renderPartStatCard = (
    title: string, 
    partKey: string, 
    stats: PartRatingStats
  ) => {
    const total = (stats.easyCount + stats.mediumCount + stats.hardCount) || 1;
    const easyPct = Math.round((stats.easyCount / total) * 100);
    const medPct = Math.round((stats.mediumCount / total) * 100);
    const hardPct = Math.round((stats.hardCount / total) * 100);
    const isWeak = stats.consecutiveHard >= 3 || hardPct > 50;

    return (
      <div 
        key={partKey}
        className={`bg-slate-900 border rounded-3xl p-5 space-y-4 transition-all ${
          isWeak ? 'border-rose-500/50 shadow-lg shadow-rose-500/10' : 'border-slate-800'
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-extrabold text-white text-base">{title}</h4>
            <p className="text-xs text-slate-400">
              {language === 'uz' ? `Jami mashqlar: ${total}` : `Total Drills: ${total}`}
            </p>
          </div>
          {isWeak ? (
            <span className="px-2.5 py-1 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-full text-xs font-bold flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              {language === 'uz' ? "Zaif Bo'lim (Hard x3+)" : "Weak Focus"}
            </span>
          ) : (
            <span className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-xs font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {language === 'uz' ? "Stabil" : "Stable"}
            </span>
          )}
        </div>

        {/* Easy / Med / Hard Visual Stacked Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold text-slate-300">
            <span className="text-emerald-400">Easy {easyPct}%</span>
            <span className="text-amber-400">Medium {medPct}%</span>
            <span className="text-rose-400">Hard {hardPct}%</span>
          </div>
          <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden flex">
            <div style={{ width: `${easyPct}%` }} className="bg-emerald-500 h-full transition-all duration-500" />
            <div style={{ width: `${medPct}%` }} className="bg-amber-500 h-full transition-all duration-500" />
            <div style={{ width: `${hardPct}%` }} className="bg-rose-500 h-full transition-all duration-500" />
          </div>
        </div>

        {/* Consecutive Hard Warning & Extra Material Recommendation */}
        {isWeak && (
          <div className="bg-rose-950/40 border border-rose-500/30 rounded-2xl p-3 text-xs space-y-2">
            <p className="text-rose-200 font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-400" />
              {language === 'uz'
                ? `AI Moslashuv: Ketma-ket ${stats.consecutiveHard} marta Hard deb baholandi. Bugungi kun rejasiga +3 qo'shimcha drill va Study Guide biriktirildi.`
                : `AI Adaptation: Rated Hard ${stats.consecutiveHard} times in a row. +3 extra drills and dedicated Study Guide added.`}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button 
                onClick={() => soundService.playClick()}
                className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bold flex items-center gap-1 transition"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{language === 'uz' ? "Study Guide O'qish" : "Read Study Guide"}</span>
              </button>
              <button 
                onClick={() => soundService.playClick()}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold flex items-center gap-1 transition"
              >
                <Play className="w-3.5 h-3.5 text-amber-400" />
                <span>{language === 'uz' ? "Video Misol" : "Watch Video"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Generate Adaptive Deduction
  const generateSummaryDeduction = () => {
    if (activeTab === 'reading') {
      const p3 = skillPartBreakdown.readingParts.part3;
      const p4 = skillPartBreakdown.readingParts.part4;
      if (p3.hardCount > p3.easyCount || p4.hardCount > p4.easyCount) {
        return language === 'uz'
          ? "Siz Reading Part 3 va Part 4 bo'yicha ko'p qiynalayapsiz. Keyingi 5 kun davomida ushbu partlarga ko'proq mashqlar va strategik Study Guide qo'shiladi."
          : "You are experiencing difficulties with Reading Part 3 and Part 4. The AI has scheduled additional drills and strategy guides for the next 5 days.";
      }
      return language === 'uz'
        ? "Reading bo'limi umumiy natijalaringiz barqaror. Part 4 va Part 5 kabi murakkab matnlar ustida mashq qilishda davom eting."
        : "Your overall Reading performance is stable. Continue honing advanced skills for Part 4 and Part 5.";
    }

    if (activeTab === 'listening') {
      const p4 = skillPartBreakdown.listeningParts.part4;
      if (p4.hardCount > p4.easyCount) {
        return language === 'uz'
          ? "Listening Part 4 (akademik ma'ruza) eng ko'p xatolar kuzatilayotgan bo'lim. AI tizimi audio shadowing va tezkor konspekt topshiriqlarini oshirdi."
          : "Listening Part 4 (Academic Lecture) shows the highest error count. AI has increased audio shadowing and fast note-taking tasks.";
      }
      return language === 'uz'
        ? "Listening partlari bo'yicha barqaror progress kuzatilmoqda. C1 darajadagi tezkor dialoqlarni eshitishni davom ettiring."
        : "Steady progress across Listening parts. Keep practicing C1 speed native dialogues.";
    }

    if (activeTab === 'writing') {
      const essay = skillPartBreakdown.writingParts.essay;
      if (essay.hardCount > essay.easyCount) {
        return language === 'uz'
          ? "Writing Essay (Part 2) siz uchun eng mas'uliyatli va qiyin bo'lim. AI keyingi haftada Essay mashqlarini +2 barobar ko'paytiradi."
          : "Writing Essay (Part 2) is currently your most challenging section. AI will double Essay practice prompts next week.";
      }
      return language === 'uz'
        ? "Writing bo'yicha lug'at va structura sifatli rivojlanmoqda. C1 darajadagi transitional linking word'lardan ko'proq foydalaning."
        : "Writing vocabulary and structure are improving nicely. Utilize more C1 cohesive devices.";
    }

    // Speaking
    const sp2 = skillPartBreakdown.speakingParts.part2;
    const sp3 = skillPartBreakdown.speakingParts.part3;
    if (sp2.hardCount > sp2.easyCount || sp3.hardCount > sp3.easyCount) {
      return language === 'uz'
        ? "Speaking Part 2 (Cue Card) va Part 3 (Muhokama) bo'yicha ikkilanishingiz kuzatildi. AI sizga ko'proq 2-daqiqa uzluksiz gapirish mashqlarini biriktiradi."
        : "Noticeable hesitation in Speaking Part 2 and Part 3. AI is assigning additional 2-minute continuous speech drills.";
    }
    return language === 'uz'
      ? "Speaking fluency darajasi yuqori. Tayyorgarlik vaqtini kamaytirib, uzluksiz oqimni ushlab turishga e'tibor bering."
      : "High fluency in Speaking. Work on reducing preparation delay and maintaining natural intonation.";
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-900 border border-indigo-500/20 p-6 sm:p-8">
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-extrabold uppercase tracking-widest">
            <Brain className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Adaptive AI Learning Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {language === 'uz' ? "Moslashuvchan Intellektual Ta'lim Tizimi" : "Adaptive AI Learning Dashboard"}
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            {language === 'uz'
              ? "Platforma har bir CEFR bo'limi va partini alohida kuzatadi. Qiynalayotgan joylaringizni aniqlab, keyingi kunlarning dars rejasini avtomatik moslashtiradi."
              : "Tracks each CEFR section part individually. Detects weak spots and automatically customizes future study plans."}
          </p>
        </div>
      </div>

      {/* AI Deduction Highlight Box */}
      <div className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 relative overflow-hidden shadow-xl">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-indigo-500/20 border border-indigo-500/40 rounded-2xl text-amber-300 shrink-0 mt-1">
            <Lightbulb className="w-7 h-7 animate-bounce" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <span>{language === 'uz' ? "AI Avtomatik Analiz Xulosasi" : "AI Adaptive Recommendation"}</span>
              <span className="px-2 py-0.5 text-xs bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-md font-bold">LIVE AI</span>
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
              "{generateSummaryDeduction()}"
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs (Reading, Listening, Writing, Speaking) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
        <button
          onClick={() => setActiveTab('reading')}
          className={`px-5 py-3 rounded-2xl font-black text-sm transition flex items-center gap-2 shrink-0 ${
            activeTab === 'reading'
              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <span>📖 Reading (5 Parts)</span>
        </button>

        <button
          onClick={() => setActiveTab('listening')}
          className={`px-5 py-3 rounded-2xl font-black text-sm transition flex items-center gap-2 shrink-0 ${
            activeTab === 'listening'
              ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/25'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <span>🎧 Listening (6 Parts)</span>
        </button>

        <button
          onClick={() => setActiveTab('writing')}
          className={`px-5 py-3 rounded-2xl font-black text-sm transition flex items-center gap-2 shrink-0 ${
            activeTab === 'writing'
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <span>✍️ Writing (3 Parts)</span>
        </button>

        <button
          onClick={() => setActiveTab('speaking')}
          className={`px-5 py-3 rounded-2xl font-black text-sm transition flex items-center gap-2 shrink-0 ${
            activeTab === 'speaking'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <span>🗣️ Speaking (4 Parts)</span>
        </button>
      </div>

      {/* Part Stats Grid */}
      {activeTab === 'reading' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {renderPartStatCard("Reading Part 1 (Short Texts)", "part1", skillPartBreakdown.readingParts.part1)}
          {renderPartStatCard("Reading Part 2 (Matching)", "part2", skillPartBreakdown.readingParts.part2)}
          {renderPartStatCard("Reading Part 3 (Multiple Choice)", "part3", skillPartBreakdown.readingParts.part3)}
          {renderPartStatCard("Reading Part 4 (Gapped Text)", "part4", skillPartBreakdown.readingParts.part4)}
          {renderPartStatCard("Reading Part 5 (Open Cloze)", "part5", skillPartBreakdown.readingParts.part5)}
        </div>
      )}

      {activeTab === 'listening' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {renderPartStatCard("Listening Part 1 (Short Conversations)", "part1", skillPartBreakdown.listeningParts.part1)}
          {renderPartStatCard("Listening Part 2 (Multiple Choice)", "part2", skillPartBreakdown.listeningParts.part2)}
          {renderPartStatCard("Listening Part 3 (Sentence Completion)", "part3", skillPartBreakdown.listeningParts.part3)}
          {renderPartStatCard("Listening Part 4 (Academic Lecture)", "part4", skillPartBreakdown.listeningParts.part4)}
          {renderPartStatCard("Listening Part 5 (Multiple Matching)", "part5", skillPartBreakdown.listeningParts.part5)}
          {renderPartStatCard("Listening Part 6 (Monologue Note-Taking)", "part6", skillPartBreakdown.listeningParts.part6)}
        </div>
      )}

      {activeTab === 'writing' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {renderPartStatCard("Writing Part 1.1 (Formal Email/Letter)", "part1_1", skillPartBreakdown.writingParts.part1_1)}
          {renderPartStatCard("Writing Part 1.2 (Report/Article)", "part1_2", skillPartBreakdown.writingParts.part1_2)}
          {renderPartStatCard("Writing Part 2 (Academic Essay)", "essay", skillPartBreakdown.writingParts.essay)}
        </div>
      )}

      {activeTab === 'speaking' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {renderPartStatCard("Speaking Part 1.1 (Interview / Personal)", "part1_1", skillPartBreakdown.speakingParts.part1_1)}
          {renderPartStatCard("Speaking Part 1.2 (Daily Situations)", "part1_2", skillPartBreakdown.speakingParts.part1_2)}
          {renderPartStatCard("Speaking Part 2 (Cue Card Monologue)", "part2", skillPartBreakdown.speakingParts.part2)}
          {renderPartStatCard("Speaking Part 3 (Discussion & Argument)", "part3", skillPartBreakdown.speakingParts.part3)}
        </div>
      )}

      {/* Smart Weekly Planner Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-2xl">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">Smart Weekly Planner</h3>
              <p className="text-xs text-slate-400">
                {language === 'uz' ? "AI statistikalaringiz asosida yaratilgan haftalik reja" : "Auto-generated weekly focus schedule based on ratings"}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-xl text-xs font-bold">
            NEXT WEEK FOCUS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
            <span className="text-xs text-indigo-400 font-extrabold uppercase">Reading Target</span>
            <h4 className="font-bold text-white text-base">Reading Part 4 (+3 drills)</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'uz' ? "Gapped Text xatolarini bartaraf etish uchun strategik mashqlar." : "Targeted Gapped Text drills to eliminate coherence mistakes."}
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
            <span className="text-xs text-purple-400 font-extrabold uppercase">Listening Target</span>
            <h4 className="font-bold text-white text-base">Listening Part 5 (+2 drills)</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'uz' ? "Multiple Matching spiker ohangini aniqlash topshiriqlari." : "Multiple matching speaker tone identification exercises."}
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
            <span className="text-xs text-rose-400 font-extrabold uppercase">Writing Target</span>
            <h4 className="font-bold text-white text-base">Essay (+2 extra writing)</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'uz' ? "Discursive va Opinion Essay strukturasini mustahkamlash." : "Strengthening Discursive and Opinion Essay essay structures."}
            </p>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
            <span className="text-xs text-amber-400 font-extrabold uppercase">Speaking Target</span>
            <h4 className="font-bold text-white text-base">Speaking Part 3 (+4 drills)</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'uz' ? "Mantiqiy dalillash va murakkab gipotezalar bildirish nutqi." : "Argumentation and expressing complex hypotheses under speed."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
