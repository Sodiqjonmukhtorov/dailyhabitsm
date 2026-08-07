import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DifficultyRating, ReadingPart, ListeningPart, WritingPart, SpeakingPart } from '../types';
import { soundService } from '../services/soundService';
import { Sparkles, CheckCircle, Brain, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DifficultyRatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  section: 'reading' | 'listening' | 'writing' | 'speaking';
  partId: ReadingPart | ListeningPart | WritingPart | SpeakingPart;
  partTitleUz?: string;
  partTitleEn?: string;
}

export const DifficultyRatingModal: React.FC<DifficultyRatingModalProps> = ({
  isOpen,
  onClose,
  section,
  partId,
  partTitleUz,
  partTitleEn
}) => {
  const { language, recordPartRating, skillPartBreakdown } = useApp();
  const [selectedRating, setSelectedRating] = useState<DifficultyRating | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<string>('');

  if (!isOpen) return null;

  const getSectionKey = () => {
    if (section === 'reading') return 'readingParts';
    if (section === 'listening') return 'listeningParts';
    if (section === 'writing') return 'writingParts';
    return 'speakingParts';
  };

  const currentStats = skillPartBreakdown[getSectionKey()][partId as keyof (typeof skillPartBreakdown)[keyof typeof skillPartBreakdown]];

  const handleSelectRating = (rating: DifficultyRating) => {
    soundService.playClick();
    setSelectedRating(rating);
  };

  const handleSubmit = () => {
    if (!selectedRating) return;
    soundService.playSuccess();
    recordPartRating(section, partId, selectedRating);

    let feedback = '';
    const newConsecutiveHard = selectedRating === 'hard' ? (currentStats?.consecutiveHard || 0) + 1 : 0;

    if (selectedRating === 'hard' && newConsecutiveHard >= 3) {
      feedback = language === 'uz' 
        ? `⚠️ Ushbu ${(section || '').toUpperCase()} (${partId}) bo'limi ketma-ket ${newConsecutiveHard} marta qiyin deb baholandi. AI tizimi keyingi kunlar uchun ushbu bo'limga qo'shimcha Study Guide va +3 mini-test mashqini joylashtirdi!`
        : `⚠️ This ${(section || '').toUpperCase()} (${partId}) was rated hard ${newConsecutiveHard} times in a row. The AI system has scheduled extra study guides and +3 practice drills for this part!`;
    } else if (selectedRating === 'easy') {
      feedback = language === 'uz'
        ? `🟢 Ajoyib natija! Ushbu part siz uchun osonlashdi. AI tizimi zaif bo'limlaringizga ko'proq diqqat ajratadi.`
        : `🟢 Great job! This part is becoming easy for you. The AI system will shift focus to weaker sections.`;
    } else {
      feedback = language === 'uz'
        ? `🟡 Ma'lumot saqlandi! Tizim sizning bilim darajangizni muvozanatda saqlash uchun rejani doimiy yangilaydi.`
        : `🟡 Rating recorded! The adaptive engine will calibrate your upcoming daily plan.`;
    }

    setAiFeedback(feedback);
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-indigo-400">
                <Brain className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                  Adaptive AI Learning System
                </span>
                <h3 className="text-lg font-black text-white">
                  {language === 'uz' ? "Mashq Murakkablik Bahosi" : "Difficulty Rating Feedback"}
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!submitted ? (
            <div className="space-y-6">
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 text-center">
                <p className="text-sm font-semibold text-slate-400 mb-1">
                  {(section || '').toUpperCase()} • {partTitleUz || partTitleEn || partId}
                </p>
                <h4 className="text-lg font-bold text-slate-100">
                  {language === 'uz' 
                    ? "Bugungi mashq siz uchun qanday bo'ldi?" 
                    : "How was today's exercise for you?"}
                </h4>
              </div>

              {/* Rating Buttons */}
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectRating('easy')}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                    selectedRating === 'easy'
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-500/20 scale-105'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400'
                  }`}
                >
                  <span className="text-3xl">🟢</span>
                  <span className="font-extrabold text-sm sm:text-base">
                    {language === 'uz' ? "Oson (Easy)" : "Easy"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectRating('medium')}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                    selectedRating === 'medium'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-lg shadow-amber-500/20 scale-105'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-amber-500/50 hover:text-amber-400'
                  }`}
                >
                  <span className="text-3xl">🟡</span>
                  <span className="font-extrabold text-sm sm:text-base">
                    {language === 'uz' ? "O'rtacha (Medium)" : "Medium"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectRating('hard')}
                  className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                    selectedRating === 'hard'
                      ? 'bg-rose-500/20 border-rose-500 text-rose-300 shadow-lg shadow-rose-500/20 scale-105'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-rose-500/50 hover:text-rose-400'
                  }`}
                >
                  <span className="text-3xl">🔴</span>
                  <span className="font-extrabold text-sm sm:text-base">
                    {language === 'uz' ? "Qiyin (Hard)" : "Hard"}
                  </span>
                </button>
              </div>

              <button
                disabled={!selectedRating}
                onClick={handleSubmit}
                className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-40 text-white font-extrabold rounded-2xl shadow-lg shadow-indigo-500/25 transition flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>{language === 'uz' ? "AI Analizga Yuborish" : "Submit to Adaptive AI"}</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-extrabold text-white">
                  {language === 'uz' ? "Baholash Saqlandi!" : "Rating Saved!"}
                </h4>
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-left text-sm text-slate-300 leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <Brain className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <p>{aiFeedback}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-2xl transition"
              >
                {language === 'uz' ? "Yopish" : "Close"}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
