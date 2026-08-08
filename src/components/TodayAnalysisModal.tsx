import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Trophy, CheckCircle2, AlertTriangle, Sparkles, BookOpen, 
  FileText, Headphones, Mic, Brain, X, Zap, Coins, ArrowRight,
  Bot, Clock, PieChart, ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GroqAiService } from '../services/groqAiService';

interface TodayAnalysisModalProps {
  isOpen: boolean;
  dayNum: number;
  onClose: () => void;
}

export const TodayAnalysisModal: React.FC<TodayAnalysisModalProps> = ({
  isOpen,
  dayNum,
  onClose
}) => {
  const { language, skillPartBreakdown, dayProgresses, userProfile, mistakeJournal } = useApp();
  const currentProgress = dayProgresses[dayNum];

  const [aiNextDayPlan, setAiNextDayPlan] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);

  // Compute breakdown stats
  const readingParts = skillPartBreakdown.readingParts || {};
  const listeningParts = skillPartBreakdown.listeningParts || {};
  const writingParts = skillPartBreakdown.writingParts || {};
  const speakingParts = skillPartBreakdown.speakingParts || {};

  // Extract hard parts from today's session
  const hardParts: Array<{ skill: string; part: string; lastRating: string }> = [];

  Object.entries(readingParts).forEach(([p, stats]: [string, any]) => {
    if (stats.lastRating === 'hard' || stats.hardCount > 0) {
      hardParts.push({ skill: 'Reading', part: p.toUpperCase(), lastRating: stats.lastRating || 'hard' });
    }
  });

  Object.entries(listeningParts).forEach(([p, stats]: [string, any]) => {
    if (stats.lastRating === 'hard' || stats.hardCount > 0) {
      hardParts.push({ skill: 'Listening', part: p.toUpperCase(), lastRating: stats.lastRating || 'hard' });
    }
  });

  Object.entries(writingParts).forEach(([p, stats]: [string, any]) => {
    if (stats.lastRating === 'hard' || stats.hardCount > 0) {
      hardParts.push({ skill: 'Writing', part: p.toUpperCase(), lastRating: stats.lastRating || 'hard' });
    }
  });

  Object.entries(speakingParts).forEach(([p, stats]: [string, any]) => {
    if (stats.lastRating === 'hard' || stats.hardCount > 0) {
      hardParts.push({ skill: 'Speaking', part: p.toUpperCase(), lastRating: stats.lastRating || 'hard' });
    }
  });

  // Generate GROQ AI Next Day Plan
  useEffect(() => {
    if (isOpen && !aiNextDayPlan) {
      setIsLoadingAi(true);
      const hardSummary = hardParts.map(h => `${h.skill} ${h.part}`).join(', ') || 'None';
      
      const prompt = `Analyze today's CEFR Day ${dayNum} practice results and generate a personalized Next-Day (Day ${dayNum + 1}) study allocation plan.
Hard rated areas today: ${hardSummary}.
Return JSON:
{
  "recommendationUz": "Siz kecha Reading Part 3 va Listening Part 2 da murakkablikka duch keldingiz. Shuning uchun Day ${dayNum + 1} uchun Reading Part 3 ga 30 minut va 2 ta qo'shimcha mashq ajratamiz.",
  "recommendationEn": "Because Reading Part 3 and Listening Part 2 were marked HARD today, Day ${dayNum + 1} allocates 30 minutes + 2 extra exercises for these parts."
}`;

      GroqAiService.completions([
        { role: 'system', content: 'You are a Master CEFR AI Tutor. Provide clear Uzbek & English next-day study plan recommendations.' },
        { role: 'user', content: prompt }
      ], userProfile.userApiKey, true)
        .then(res => {
          setAiNextDayPlan(language === 'uz' ? res.recommendationUz : res.recommendationEn);
        })
        .catch(() => {
          setAiNextDayPlan(language === 'uz'
            ? `Siz kecha HARD belgilagan bo'limlar (${hardSummary}) asosida Day ${dayNum + 1} rejasi moslashtirildi. Ushbu bo'limlarga ko'proq vaqt va takroriy amaliyot ajratiladi.`
            : `Based on today's HARD rated areas (${hardSummary}), Day ${dayNum + 1} plan is adjusted with extra focus and practice time.`);
        })
        .finally(() => setIsLoadingAi(false));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-3xl w-full shadow-2xl space-y-6 my-8 text-slate-200 relative max-h-[90vh] overflow-y-auto"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Banner Header */}
        <div className="text-center space-y-3 border-b border-slate-800 pb-6">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-500 to-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 animate-bounce">
            <Trophy className="w-8 h-8 text-slate-950" />
          </div>

          <div>
            <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-black text-xs uppercase tracking-widest">
              DAY {dayNum} COMPLETED & LOCKED ✅
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white mt-2">
              🎉 TABRIKLAYMIZ! DAY {dayNum} REJASI YAKUNLANDI
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
              Bugungi barcha CEFR topshiriqlari bazaga saqlandi va ushbu kun muvaffaqiyatli qulflandi.
            </p>
          </div>

          {/* Reward Badges */}
          <div className="flex items-center justify-center gap-4 pt-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-black text-sm">
              <Zap className="w-4 h-4 fill-amber-400" />
              <span>+300 Perfect Day XP</span>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-black text-sm">
              <Coins className="w-4 h-4 fill-emerald-400" />
              <span>+50 Bonus Coins</span>
            </div>
          </div>
        </div>

        {/* GROQ AI Next-Day Recommendation */}
        <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/80 to-purple-950/80 border border-indigo-500/30 space-y-2">
          <div className="flex items-center gap-2 text-indigo-300 font-black text-xs uppercase tracking-wider">
            <Bot className="w-4 h-4 text-indigo-400" />
            <span>GROQ AI NEXT-DAY (DAY {dayNum + 1}) TAVSIYASI</span>
          </div>
          {isLoadingAi ? (
            <p className="text-xs text-indigo-200 animate-pulse">GROQ AI tahlil qilmoqda...</p>
          ) : (
            <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
              {aiNextDayPlan}
            </p>
          )}
        </div>

        {/* SKILL BREAKDOWN MATRIX */}
        <div className="space-y-4">
          <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
            <PieChart className="w-4 h-4 text-amber-400" />
            <span>Bugungi Natijalar Tahlili (Skill Breakdown)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Reading */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-indigo-500/20 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-extrabold text-xs text-indigo-300 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span>Reading Diagnostic</span>
                </span>
                <span className="text-xs font-black text-emerald-400">Part 1–5 (35 Qs)</span>
              </div>
              <div className="space-y-1 text-xs text-slate-300">
                {['part1', 'part2', 'part3', 'part4', 'part5'].map(p => {
                  const stat = readingParts[p];
                  return (
                    <div key={p} className="flex justify-between items-center py-0.5">
                      <span className="text-slate-400 uppercase">{p}:</span>
                      <span className="font-mono text-slate-200">
                        {stat ? `Accuracy: ${stat.accuracyPct}% | Last: ${stat.lastRating || 'N/A'}` : 'Completed'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Listening */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-purple-500/20 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-extrabold text-xs text-purple-300 flex items-center gap-1.5">
                  <Headphones className="w-4 h-4 text-purple-400" />
                  <span>Listening Diagnostic</span>
                </span>
                <span className="text-xs font-black text-emerald-400">Part 1–6 (35 Qs)</span>
              </div>
              <div className="space-y-1 text-xs text-slate-300">
                {['part1', 'part2', 'part3', 'part4', 'part5', 'part6'].map(p => {
                  const stat = listeningParts[p];
                  return (
                    <div key={p} className="flex justify-between items-center py-0.5">
                      <span className="text-slate-400 uppercase">{p}:</span>
                      <span className="font-mono text-slate-200">
                        {stat ? `Accuracy: ${stat.accuracyPct}% | Last: ${stat.lastRating || 'N/A'}` : 'Completed'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Writing */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/20 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-extrabold text-xs text-amber-300 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>Writing Diagnostic</span>
                </span>
                <span className="text-xs font-black text-amber-400">Part 1.1, 1.2 & Essay</span>
              </div>
              <p className="text-xs text-slate-300">
                AI evaluation complete. C1 structure cohesion and grammar score recorded.
              </p>
            </div>

            {/* Speaking */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-pink-500/20 space-y-2">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-extrabold text-xs text-pink-300 flex items-center gap-1.5">
                  <Mic className="w-4 h-4 text-pink-400" />
                  <span>Speaking Diagnostic</span>
                </span>
                <span className="text-xs font-black text-pink-400">Part 1–3 Complete</span>
              </div>
              <p className="text-xs text-slate-300">
                Audio fluency and pronunciation diagnostic score recorded.
              </p>
            </div>
          </div>
        </div>

        {/* HARD PARTS AUTO-ADDED TO MISTAKES JOURNAL */}
        {hardParts.length > 0 && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-2">
            <div className="flex items-center gap-2 text-rose-300 font-extrabold text-xs">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>XATOLAR DAFTARIGA AVTOMATIK QO'SHILGAN HARD BO'LIMLAR ({hardParts.length}):</span>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {hardParts.map((hp, idx) => (
                <span key={idx} className="px-3 py-1 rounded-xl bg-slate-950 border border-rose-500/40 text-rose-300 font-bold text-xs">
                  ⚠️ {hp.skill} {hp.part}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-slate-400">
              Ushbu bo'limlar Xatolar Daftarida saqlandi. Keyingi kunlarda "Practice Again" orqali takrorlashingiz mumkin.
            </p>
          </div>
        )}

        {/* Footer Action */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-xs hover:opacity-90 transition-all cursor-pointer shadow-lg shadow-emerald-500/20"
          >
            Tushundim, Yopish
          </button>
        </div>
      </motion.div>
    </div>
  );
};
