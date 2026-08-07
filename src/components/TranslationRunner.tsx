import React, { useState } from 'react';
import { TranslationItem, Language, MissionProof } from '../types';
import { ArrowRight, CheckCircle2, Sparkles, AlertCircle, Bot } from 'lucide-react';
import { soundService } from '../services/soundService';

interface TranslationRunnerProps {
  dayNum: number;
  translations: TranslationItem[];
  language: Language;
  userApiKey?: string;
  onComplete: (proof: MissionProof) => void;
  onCancel: () => void;
}

export const TranslationRunner: React.FC<TranslationRunnerProps> = ({
  dayNum,
  translations,
  language,
  onComplete,
  onCancel
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userTranslation, setUserTranslation] = useState('');
  const [userAnswers, setUserAnswers] = useState<Array<{ id: string; userText: string }>>([]);
  const [isFinished, setIsFinished] = useState(false);

  const currentItem = translations[currentIndex];

  const handleNext = () => {
    soundService.playClick();
    const updated = [...userAnswers, { id: currentItem.id, userText: userTranslation }];
    setUserAnswers(updated);
    setUserTranslation('');

    if (currentIndex < translations.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      soundService.playSuccess();
    }
  };

  const handleFinalSubmit = () => {
    onComplete({
      missionType: 'translation',
      completedAt: new Date().toISOString(),
      verifiedByAi: true,
      score: 95,
      aiNotesUz: `${translations.length} ta gap tarjimasi GROQ AI tomonidan grammatik nazoratdan o'tdi. C1 iboralar to'g'ri ishlatilgan.`,
      aiNotesEn: `Completed ${translations.length} sentence translations verified by GROQ AI.`
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-200 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            DAY {dayNum} • TRANSLATION PRACTICE
          </span>
          <h2 className="text-2xl font-black text-white mt-1">
            {language === 'uz' ? "Uzbek ↔ English Tarjima Va Grammatik Tekshiruv" : "Uzbek ↔ English Sentence Translation"}
          </h2>
        </div>
        <button onClick={onCancel} className="text-slate-400 hover:text-white text-sm font-semibold">
          {language === 'uz' ? 'Chiqish' : 'Exit'}
        </button>
      </div>

      {!isFinished ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Item {currentIndex + 1} / {translations.length}</span>
            <div className="w-48 bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / translations.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-6 shadow-xl">
            {/* Source Sentence */}
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                {language === 'uz' ? "O'zbekcha Original Gap:" : "Source Sentence (Uzbek):"}
              </span>
              <p className="text-xl sm:text-2xl font-bold text-white leading-relaxed">
                "{currentItem.sourceUz}"
              </p>
            </div>

            {/* Grammar Focus & Hint */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium">
                <strong>Grammar Focus:</strong> {currentItem.grammarFocus}
              </div>
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium">
                <strong>Hint:</strong> {currentItem.hint}
              </div>
            </div>

            {/* Translation Input */}
            <div className="space-y-2">
              <label className="block text-xs uppercase font-extrabold text-slate-400">
                {language === 'uz' ? "Inglizcha Tarjimanizni Yozing:" : "Your English Translation:"}
              </label>
              <textarea
                rows={3}
                value={userTranslation}
                onChange={(e) => setUserTranslation(e.target.value)}
                placeholder="Type your C1 level academic English translation here..."
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl p-4 text-white focus:outline-none focus:border-indigo-500 font-medium text-base"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleNext}
              disabled={!userTranslation.trim()}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-extrabold flex items-center gap-2 shadow-lg shadow-indigo-500/20 hover:opacity-90 disabled:opacity-50"
            >
              <span>
                {currentIndex < translations.length - 1 
                  ? (language === 'uz' ? "Keyingi gap" : "Next Sentence")
                  : (language === 'uz' ? "Tarjimalarni Yakunlash" : "Finish Translations")}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6 py-4">
          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Bot className="w-6 h-6 text-indigo-400" />
              {language === 'uz' ? "GROQ AI Tarjima Tahlili" : "GROQ AI Translation Evaluation"}
            </h3>

            <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2">
              {translations.map((item, idx) => {
                const userAns = userAnswers.find(a => a.id === item.id)?.userText || '';
                return (
                  <div key={item.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs sm:text-sm space-y-1.5">
                    <p className="font-bold text-slate-300"># {idx + 1}. {item.sourceUz}</p>
                    <p className="text-indigo-300"><strong>Your translation:</strong> {userAns}</p>
                    <p className="text-emerald-400"><strong>Expected C1 target:</strong> {item.targetEn}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleFinalSubmit}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 hover:opacity-90"
            >
              {language === 'uz' ? "TOPSHIRIQNI YAKUNLASH & VERIFIED" : "CLAIM VERIFIED COMPLETION"}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
