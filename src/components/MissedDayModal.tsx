import React from 'react';
import { useApp } from '../context/AppContext';
import { Flame, ShieldAlert, RefreshCw, AlertOctagon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const MissedDayModal: React.FC = () => {
  const { userProfile, language, dismissFailedModal } = useApp();

  if (!userProfile.isChallengeFailed) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-2xl">
        
        {/* Glowing Red Background Halo */}
        <div className="absolute w-[600px] h-[600px] bg-rose-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          className="relative w-full max-w-xl bg-slate-900/90 border-2 border-rose-500/50 rounded-3xl p-8 shadow-[0_0_80px_rgba(244,63,94,0.3)] text-center space-y-6 overflow-hidden"
        >
          {/* Top Warning Icon */}
          <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-tr from-rose-600 to-red-500 flex items-center justify-center shadow-lg shadow-rose-500/40 animate-bounce">
            <AlertOctagon className="w-10 h-10 text-white" />
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30">
              {language === 'uz' ? "CHALLENGE MAVOQI YO'QOTILDI" : "CHALLENGE FAILED"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {language === 'uz' ? "Siz kechagi darslarni o'tkazib yubordingiz!" : "You missed yesterday!"}
            </h2>
          </div>

          {/* Core Strict Rule Announcement Box */}
          <div className="p-6 rounded-2xl bg-slate-950/80 border border-rose-500/30 text-slate-200 space-y-3 font-medium text-base sm:text-lg leading-relaxed shadow-inner">
            <p className="text-rose-300 font-extrabold">
              {language === 'uz' 
                ? "The challenge has failed. Your streak has been reset." 
                : "The challenge has failed. Your streak has been reset."}
            </p>
            <p className="text-slate-300">
              {language === 'uz'
                ? "Progress returned to Day 1. Don't give up. Start again stronger."
                : "Progress returned to Day 1. Don't give up. Start again stronger."}
            </p>
            <div className="pt-2 flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-wider text-slate-400 border-t border-slate-800">
              <span className="flex items-center gap-1 text-rose-400">
                <Flame className="w-4 h-4" /> Streak: 0
              </span>
              <span>•</span>
              <span>XP: 0</span>
              <span>•</span>
              <span>Coins: 0</span>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={dismissFailedModal}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-600 via-red-600 to-amber-600 text-white font-extrabold text-lg shadow-xl shadow-rose-600/30 hover:opacity-95 transition-all flex items-center justify-center gap-3"
            >
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>
                {language === 'uz' ? "BOSHDAN QAYTA BOSHLASH (RESTART)" : "RESTART CHALLENGE AGAIN"}
              </span>
            </motion.button>
          </div>

          <p className="text-xs text-slate-500 italic">
            {language === 'uz'
              ? "Hech qanday Skip Day yo'q. Faqat intizom va Restart!"
              : "No skip day. No continue. Pure discipline and restart!"}
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
