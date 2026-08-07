import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const OnboardingModal: React.FC = () => {
  const { userProfile, updateUserName, language } = useApp();
  const [nameInput, setNameInput] = useState('Sodiqjon');
  const [error, setError] = useState('');

  // Show if name is not set
  const isVisible = !userProfile.name || !userProfile.isNameSet;

  if (!isVisible) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setError(language === 'uz' ? "Iltimos, ismingizni kiriting!" : "Please enter your name!");
      return;
    }
    updateUserName(trimmed);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 shadow-2xl shadow-indigo-500/10 text-center relative overflow-hidden"
        >
          {/* Subtle decorative glow */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Badge / Avatar */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 p-0.5 shadow-xl shadow-indigo-500/30 mb-6">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-indigo-400">
                <User className="w-10 h-10" />
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'uz' ? "Xush kelibsiz!" : "Welcome!"}</span>
            </div>

            <h2 className="text-2xl font-black text-white tracking-tight mb-2">
              {language === 'uz' ? "Ismingizni kiriting" : "Enter your name"}
            </h2>
            <p className="text-sm text-slate-400 font-medium mb-6 leading-relaxed">
              {language === 'uz'
                ? "Platformada sizni ushbu ism bilan chaqiramiz. Ism saqlangach, Student panelidan o'zgartirib bo'lmaydi."
                : "Enter your name to personalize your learning journey. This name will be saved for your profile."}
            </p>

            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter your name..."
                  autoFocus
                  className="w-full text-center text-lg font-bold bg-slate-900/90 border-2 border-slate-700/80 rounded-2xl py-3.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 transition-all"
                />
                {error && (
                  <p className="text-xs font-bold text-rose-400 mt-2">{error}</p>
                )}
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{language === 'uz' ? "Talaba profili uchun xavfsiz" : "Secured for student profile"}</span>
              </div>

              <button
                type="submit"
                className="w-full group relative flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-black text-base shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all active:scale-[0.98]"
              >
                <span>{language === 'uz' ? "Davom etish" : "Continue"}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
