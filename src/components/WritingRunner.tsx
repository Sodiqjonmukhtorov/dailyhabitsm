import React, { useState } from 'react';
import { WritingPrompt, Language, MissionProof } from '../types';
import { evaluateWritingWithGroq } from '../services/groqAiService';
import { FileText, Bot, Sparkles, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { soundService } from '../services/soundService';

interface WritingRunnerProps {
  dayNum: number;
  prompt: WritingPrompt;
  language: Language;
  userApiKey?: string;
  onComplete: (proof: MissionProof) => void;
  onCancel: () => void;
}

export const WritingRunner: React.FC<WritingRunnerProps> = ({
  dayNum,
  prompt,
  language,
  userApiKey,
  onComplete,
  onCancel
}) => {
  const [essayText, setEssayText] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [aiResult, setAiResult] = useState<Awaited<ReturnType<typeof evaluateWritingWithGroq>> | null>(null);

  const wordCount = essayText.trim().split(/\s+/).filter(Boolean).length;
  const isWordCountMet = wordCount >= prompt.minWords;

  const handleEvaluateEssay = async () => {
    soundService.playClick();
    setIsEvaluating(true);

    try {
      const evaluation = await evaluateWritingWithGroq(prompt.promptEn, essayText, userApiKey);
      setAiResult(evaluation);
      soundService.playSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleFinalClaim = () => {
    onComplete({
      missionType: 'writing',
      completedAt: new Date().toISOString(),
      verifiedByAi: true,
      score: aiResult ? Math.round((parseFloat(aiResult.overallBand) / 9) * 100) : 85,
      aiNotesUz: `GROQ AI Band Score: ${aiResult?.overallBand || 'C1'}. TR: ${aiResult?.taskAchievement}, CC: ${aiResult?.cohesionCoherence}, LR: ${aiResult?.lexicalResource}, GRA: ${aiResult?.grammaticalAccuracy}.`,
      aiNotesEn: `GROQ AI Band Score: ${aiResult?.overallBand || 'C1'}. Evaluation complete.`
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-200 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            DAY {dayNum} • WRITING TASK {prompt.type === 'task1' ? '1.1 / 1.2' : '2 (ESSAY)'}
          </span>
          <h2 className="text-2xl font-black text-white mt-1">
            {language === 'uz' ? prompt.titleUz : prompt.titleEn}
          </h2>
        </div>
        <button onClick={onCancel} className="text-slate-400 hover:text-white text-sm font-semibold">
          {language === 'uz' ? 'Chiqish' : 'Exit'}
        </button>
      </div>

      {!aiResult ? (
        <div className="space-y-6">
          {/* Prompt Description */}
          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-3">
            <h3 className="text-sm font-extrabold uppercase text-amber-400 tracking-wider">
              {language === 'uz' ? "Insho Mavzusi (Official Prompt):" : "Official Prompt:"}
            </h3>
            <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
              "{prompt.promptEn}"
            </p>
          </div>

          {/* Guidelines & Structure */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 space-y-1">
              <span className="font-extrabold uppercase block text-indigo-400">Tavsiya etilgan Structure:</span>
              <p className="text-slate-300">{prompt.structureGuideUz}</p>
            </div>
            <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-300 space-y-1">
              <span className="font-extrabold uppercase block text-purple-400">Target C1 Vocabulary:</span>
              <p className="text-slate-300">{(prompt.targetVocabulary || []).join(', ')}</p>
            </div>
          </div>

          {/* Essay Input & Live Word Counter */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-400">
                {language === 'uz' ? "Insho Matni:" : "Essay Draft:"}
              </span>
              <span className={`px-3 py-1 rounded-full font-mono ${isWordCountMet ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                {wordCount} / {prompt.minWords} {language === 'uz' ? "so'z (minimal)" : "words (min)"}
              </span>
            </div>

            <textarea
              rows={12}
              value={essayText}
              onChange={(e) => setEssayText(e.target.value)}
              placeholder="Write your academic essay here..."
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-slate-100 font-serif leading-relaxed focus:outline-none focus:border-indigo-500 text-base shadow-inner"
            />
          </div>

          <button
            onClick={handleEvaluateEssay}
            disabled={!isWordCountMet || isEvaluating}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-black text-base shadow-xl shadow-indigo-500/25 hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Bot className="w-5 h-5" />
            <span>
              {isEvaluating 
                ? (language === 'uz' ? "GROQ AI Tekshirmoqda..." : "GROQ AI Evaluating...") 
                : (language === 'uz' ? "GROQ AI GA TOPSHIRISH & BAND BAHOSINI OLISH" : "SUBMIT TO GROQ AI FOR BAND EVALUATION")}
            </span>
          </button>
        </div>
      ) : (
        /* GROQ AI EVALUATION DASHBOARD */
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs uppercase font-extrabold text-indigo-400">GROQ AI OFFICIAL BAND EVALUATION</span>
                <h3 className="text-2xl font-black text-white mt-1">CEFR Academic Writing Report</h3>
              </div>
              <div className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 font-black text-3xl shadow-lg">
                BAND {aiResult.overallBand}
              </div>
            </div>

            {/* 4 Rubric Bands */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                <p className="text-[10px] uppercase font-bold text-slate-400">Task Response</p>
                <p className="text-xl font-extrabold text-indigo-400">{aiResult.taskAchievement} / 9</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                <p className="text-[10px] uppercase font-bold text-slate-400">Coherence</p>
                <p className="text-xl font-extrabold text-purple-400">{aiResult.cohesionCoherence} / 9</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                <p className="text-[10px] uppercase font-bold text-slate-400">Lexical Resource</p>
                <p className="text-xl font-extrabold text-emerald-400">{aiResult.lexicalResource} / 9</p>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                <p className="text-[10px] uppercase font-bold text-slate-400">Grammar Range</p>
                <p className="text-xl font-extrabold text-amber-400">{aiResult.grammaticalAccuracy} / 9</p>
              </div>
            </div>

            {/* Feedback Uz / En */}
            <div className="space-y-3 text-sm">
              <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
                <h4 className="font-extrabold text-indigo-300">
                  {language === 'uz' ? "Kuchli Tomonlar:" : "Key Strengths:"}
                </h4>
                <p className="text-slate-300 mt-1">
                  {language === 'uz' ? aiResult.strengthsUz : aiResult.strengthsEn}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                <h4 className="font-extrabold text-amber-300">
                  {language === 'uz' ? "Yaxshilash Tavsiyalari:" : "Improvements:"}
                </h4>
                <p className="text-amber-200 mt-1">
                  {language === 'uz' ? aiResult.improvementsUz : aiResult.improvementsEn}
                </p>
              </div>

              {aiResult.correctedText && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <h4 className="font-extrabold text-emerald-400">
                    {language === 'uz' ? "GROQ AI Maslahati & Tuzatilgan Matn:" : "AI Evaluation & Corrected Text:"}
                  </h4>
                  <p className="text-xs text-slate-300 whitespace-pre-wrap font-mono bg-slate-900 p-3 rounded-xl border border-slate-800">
                    {aiResult.correctedText}
                  </p>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleFinalClaim}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 hover:opacity-90"
          >
            {language === 'uz' ? "TOPSHIRIQNI YAKUNLASH & VERIFIED" : "CLAIM VERIFIED COMPLETION"}
          </button>
        </div>
      )}

    </div>
  );
};
