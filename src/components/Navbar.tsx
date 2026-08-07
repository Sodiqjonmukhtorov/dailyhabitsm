import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Flame, Coins, Zap, ShieldAlert, Volume2, VolumeX, 
  Eye, EyeOff, Globe, Key, Settings, Award, UserCheck, RotateCcw, Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ResetProgressModal } from './ResetProgressModal';
import { ContactAdminModal } from './ContactAdminModal';

interface NavbarProps {
  onOpenParentDashboard?: () => void;
  onOpenStudentDashboard?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenParentDashboard, onOpenStudentDashboard }) => {
  const { 
    userProfile, language, soundMuted, focusMode, isParentMode,
    setLanguage, toggleSound, toggleFocusMode, setIsParentMode,
    setGroqApiKey, verifyParentPin, simulateMissedDay
  } = useApp();

  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(userProfile.groqApiKey || '');

  const handleParentPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyParentPin(pinInput)) {
      setIsParentMode(true);
      setShowPinModal(false);
      setPinInput('');
      setPinError(false);
      if (onOpenParentDashboard) onOpenParentDashboard();
    } else {
      setPinError(true);
    }
  };

  const handleSaveApiKey = () => {
    setGroqApiKey(apiKeyInput);
    setShowSettingsModal(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-900/80 border-b border-slate-800/80 shadow-2xl transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400 text-sm tracking-tighter">
                  CEFR
                </span>
              </div>
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-white flex items-center gap-1.5">
                <span>30-DAY HARDCORE</span>
                <span className="hidden md:inline-block text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-400 border border-emerald-500/30">
                  C1 Master
                </span>
              </h1>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                {language === 'uz' ? "Har kuni majburiy 7 ta missiya" : "Mandatory 7 Daily Missions"}
              </p>
            </div>
          </div>

          {/* Gamification Stats */}
          {!focusMode && (
            <div className="flex items-center gap-2 sm:gap-4">
              
              {/* Streak */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/30 text-orange-400 shadow-sm"
              >
                <Flame className="w-4 h-4 text-orange-500 animate-pulse fill-orange-500/30" />
                <span className="font-black text-sm">{userProfile.currentStreak}</span>
                <span className="text-[10px] uppercase tracking-wider font-bold text-orange-300 hidden sm:inline">
                  {language === 'uz' ? 'kun' : 'days'}
                </span>
              </motion.div>

              {/* Coins */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/30 text-amber-300 shadow-sm"
              >
                <Coins className="w-4 h-4 text-amber-400 fill-amber-400/30" />
                <span className="font-black text-sm">{userProfile.coins}</span>
              </motion.div>

              {/* XP */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/30 text-indigo-300 shadow-sm"
              >
                <Zap className="w-4 h-4 text-indigo-400 fill-indigo-400/30" />
                <span className="font-black text-sm">{userProfile.totalXp}</span>
                <span className="text-[10px] uppercase font-bold text-indigo-400 hidden sm:inline">XP</span>
              </motion.div>
            </div>
          )}

          {/* Controls Right */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* Language Switch */}
            <button
              onClick={() => setLanguage(language === 'uz' ? 'en' : 'uz')}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-xs font-bold text-slate-200 transition-all"
              title="Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>{language === 'uz' ? 'UZ' : 'EN'}</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 transition-all"
              title={soundMuted ? "Unmute Audio" : "Mute Audio"}
            >
              {soundMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            {/* Focus Mode Toggle */}
            <button
              onClick={toggleFocusMode}
              className={`p-2 rounded-lg border transition-all ${
                focusMode 
                  ? 'bg-purple-600/30 border-purple-500 text-purple-300 shadow-lg shadow-purple-500/20' 
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700 text-slate-300'
              }`}
              title={focusMode ? "Exit Focus Mode" : "Enter Focus Mode"}
            >
              {focusMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>

            {/* Parent Mode Toggle */}
            <button
              onClick={() => {
                if (isParentMode) {
                  if (onOpenParentDashboard) onOpenParentDashboard();
                } else {
                  setShowPinModal(true);
                }
              }}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition-all ${
                isParentMode 
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 shadow-md shadow-amber-500/20' 
                  : 'bg-slate-800/80 hover:bg-slate-700/80 border-slate-700 text-slate-300'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden lg:inline">
                {isParentMode ? (language === 'uz' ? 'Ota-ona Paneli' : 'Parent Panel') : (language === 'uz' ? 'Ota-ona Kirish' : 'Parent Login')}
              </span>
            </button>

            {/* Contact Admin (Telegram) Button */}
            <button
              onClick={() => setShowAdminModal(true)}
              className="px-2.5 py-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-300 text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm shadow-sky-500/10"
              title={language === 'uz' ? "Admin bilan Telegram orqali bog'lanish" : "Contact Admin on Telegram"}
            >
              <Send className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            {/* Settings & GROQ Key */}
            <button
              onClick={() => setShowSettingsModal(true)}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-300 hover:text-white transition-all"
              title="GROQ AI & Settings"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Reset All Progress Button */}
            <button
              onClick={() => setShowResetModal(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-bold transition-all shadow-sm"
              title={language === 'uz' ? "Barcha progressni nollashtirish (4-xonali PIN kodi talab etiladi)" : "Reset All Progress (4-digit PIN required)"}
            >
              <RotateCcw className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden sm:inline">{language === 'uz' ? "Reset Progress" : "Reset All"}</span>
            </button>

            {/* Debug Test Failure Trigger */}
            <button
              onClick={simulateMissedDay}
              className="hidden xl:flex items-center gap-1 px-2 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-[11px] font-bold transition-all"
              title="Test the strict Missed Day Failure and Streak Reset Rule"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{language === 'uz' ? "Dars qoldirishni sinash" : "Simulate Fail"}</span>
            </button>

          </div>

        </div>
      </header>

      {/* Parent Pin Modal */}
      <AnimatePresence>
        {showPinModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-amber-400" />
                  {language === 'uz' ? "Ota-ona Paneli Kirish" : "Parent Dashboard Access"}
                </h3>
                <button onClick={() => setShowPinModal(false)} className="text-slate-400 hover:text-white text-sm">✕</button>
              </div>

              <p className="text-sm text-slate-400">
                {language === 'uz' 
                  ? "Farzandingizning darslari va natijalarini kuzatish uchun ota-ona parolini kiriting." 
                  : "Enter the Parent Password to access the Guardian Dashboard."}
              </p>

              <form onSubmit={handleParentPinSubmit} className="space-y-4">
                <div>
                  <input
                    type="password"
                    maxLength={10}
                    value={pinInput}
                    onChange={(e) => { setPinInput(e.target.value); setPinError(false); }}
                    placeholder="*****"
                    className="w-full text-center tracking-[0.5em] text-2xl font-mono font-bold bg-slate-950 border border-slate-700 rounded-xl py-3 text-amber-400 focus:outline-none focus:border-amber-500"
                    autoFocus
                  />
                  {pinError && (
                    <p className="text-xs text-rose-400 font-semibold mt-1 text-center">
                      {language === 'uz' ? "Noto'g'ri parol kiritildi!" : "Incorrect Password!"}
                    </p>
                  )}
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowPinModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
                  >
                    {language === 'uz' ? "Bekor qilish" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 text-sm font-bold shadow-lg shadow-amber-500/20 hover:opacity-90"
                  >
                    {language === 'uz' ? "Tasdiqlash" : "Authorize"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Settings / GROQ API Modal */}
      <AnimatePresence>
        {showSettingsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Key className="w-5 h-5 text-indigo-400" />
                  {language === 'uz' ? "GROQ AI & Platforma Sozlamalari" : "GROQ AI & Platform Settings"}
                </h3>
                <button onClick={() => setShowSettingsModal(false)} className="text-slate-400 hover:text-white text-sm">✕</button>
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                  <p className="font-semibold text-indigo-300 mb-1">
                    {language === 'uz' ? "🤖GROQ AI Engine Faol" : "🤖 Powered exclusively by GROQ AI"}
                  </p>
                  <p className="text-xs text-slate-400">
                    {language === 'uz'
                      ? "Platforma faqat GROQ AI (llama-3.3-70b-versatile) orqali insho, nutq va grammatikani tekshiradi. API kalitingiz bo'lsa, quyiga kiriting."
                      : "Platform evaluates essays, speech, and grammar exclusively using GROQ AI. Enter your API key below for custom quota."}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">
                    {language === 'uz' ? "GROQ API Key (ixtiyoriy)" : "GROQ API Key (Optional)"}
                  </label>
                  <input
                    type="password"
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    placeholder="gsk_xxxxxxxxxxxxxxxxxxxx"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 font-mono text-sm"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    {language === 'uz' 
                      ? "Kalit kiritilmasa ham platforma o'rnatilgan intellektual baholash rejimi orqali ishlayveradi." 
                      : "If left empty, system operates on high-precision built-in evaluation mode."}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-3 flex flex-col sm:flex-row items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowSettingsModal(false);
                    setShowResetModal(true);
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{language === 'uz' ? "Reset All Progress" : "Reset All Progress"}</span>
                </button>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    onClick={() => setShowSettingsModal(false)}
                    className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
                  >
                    {language === 'uz' ? "Yopish" : "Close"}
                  </button>
                  <button
                    onClick={handleSaveApiKey}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/20 hover:opacity-90"
                  >
                    {language === 'uz' ? "Saqlash" : "Save Settings"}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4-Digit PIN Protected Reset Modal */}
      <ResetProgressModal 
        isOpen={showResetModal} 
        onClose={() => setShowResetModal(false)} 
      />

      {/* Contact Admin Telegram Modal */}
      <ContactAdminModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
      />
    </>
  );
};
