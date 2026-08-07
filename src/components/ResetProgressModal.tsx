import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AlertTriangle, Key, Lock, RefreshCw, X, ShieldAlert, Check, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ResetProgressModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResetProgressModal: React.FC<ResetProgressModalProps> = ({ isOpen, onClose }) => {
  const { userProfile, setResetPin, resetAllProgressWithPin, language } = useApp();

  // Step flow: 'setup_pin' (if no pin exists) | 'warning' | 'enter_pin'
  const isPinCreated = !!userProfile.resetPinHash;

  const [step, setStep] = useState<'setup_pin' | 'warning' | 'enter_pin'>(
    isPinCreated ? 'warning' : 'setup_pin'
  );

  // Setup PIN inputs
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [setupError, setSetupError] = useState('');

  // Warning state
  const [isConfirmed, setIsConfirmed] = useState(false);

  // Enter PIN state
  const [enteredPin, setEnteredPin] = useState('');
  const [pinError, setPinError] = useState('');

  if (!isOpen) return null;

  const handleCreatePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSetupError('');

    if (!/^\d{4}$/.test(newPin)) {
      setSetupError(
        language === 'uz' 
          ? "PIN faqat 4 ta raqamdan (masalan: 1234, 0000) iborat bo'lishi kerak!" 
          : "PIN must be exactly 4 numeric digits!"
      );
      return;
    }

    if (newPin !== confirmPin) {
      setSetupError(
        language === 'uz' ? "Tasdiqlash PIN mos kelmadi!" : "Confirmation PIN does not match!"
      );
      return;
    }

    const success = setResetPin(newPin);
    if (success) {
      setStep('warning');
    }
  };

  const handleExecuteReset = (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');

    if (!/^\d{4}$/.test(enteredPin)) {
      setPinError(
        language === 'uz' ? "4 xonali PIN kiriting!" : "Enter 4-digit PIN!"
      );
      return;
    }

    const res = resetAllProgressWithPin(enteredPin);
    if (res.success) {
      // Reset executed successfully
      onClose();
      // Reset local modal state
      setEnteredPin('');
      setIsConfirmed(false);
      setStep('warning');
    } else {
      setPinError(res.errorMsg || (language === 'uz' ? "Incorrect PIN. Please try again." : "Incorrect PIN. Please try again."));
      setEnteredPin('');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full relative shadow-2xl space-y-6"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-2xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* STEP 1: CREATE 4-DIGIT RESET PIN (FIRST TIME ONLY) */}
          {step === 'setup_pin' && (
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Key className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-xl font-black text-white">
                  {language === 'uz' ? "Create 4-Digit Reset PIN" : "Create 4-Digit Reset PIN"}
                </h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {language === 'uz'
                    ? "Reset All Progress tugmasidan birinchi marta foydalanmoqdasiz. Barcha mehnat va progress tasodifan o'chmasligi uchun o'zingizning 4-xonali maxfiy Reset PIN kodingizni yarating."
                    : "Create a 4-digit Reset PIN. This PIN will be required whenever you reset your challenge to prevent accidental progress loss."}
                </p>
              </div>

              <form onSubmit={handleCreatePinSubmit} className="space-y-4 pt-2">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    {language === 'uz' ? "4-Xonali PIN kiriting" : "Enter 4-Digit PIN"}
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="• • • •"
                    className="w-full bg-slate-950 border border-slate-700 rounded-2xl py-3 px-4 text-amber-400 font-mono font-black tracking-[0.6em] text-center text-lg focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    {language === 'uz' ? "PIN-ni tasdiqlang" : "Confirm PIN"}
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    value={confirmPin}
                    onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="• • • •"
                    className="w-full bg-slate-950 border border-slate-700 rounded-2xl py-3 px-4 text-amber-400 font-mono font-black tracking-[0.6em] text-center text-lg focus:outline-none focus:border-amber-500"
                  />
                </div>

                {setupError && (
                  <p className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{setupError}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all uppercase tracking-wider"
                >
                  {language === 'uz' ? "PIN Saqlash va Davom Etish" : "Save PIN & Continue"}
                </button>
              </form>
            </div>
          )}

          {/* STEP 2: WARNING CONFIRMATION */}
          {step === 'warning' && (
            <div className="space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </div>

              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-rose-400">
                  {language === 'uz' ? "XAVFSIZLIK OGOHLANTIRISHLARI" : "CRITICAL WARNING"}
                </span>
                <h3 className="text-xl font-black text-white mt-1">
                  {language === 'uz' ? "⚠️ Reset All Progress" : "⚠️ Reset All Progress"}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed bg-slate-950 p-3.5 rounded-2xl border border-rose-500/20">
                  {language === 'uz'
                    ? "Bu amal joriy challenge va progressingizni (Current Day, XP, Coins, Streak, Taqvim va Kunlik ko'rsatkichlarni) butunlay 0 ga qaytaradi. Bu amalni ortga qaytarib bo'lmaydi."
                    : "This action will completely reset your current challenge progress (Current Day, XP, Coins, Streak, Calendar & Daily Stats) to 0. This operation cannot be undone."}
                </p>
              </div>

              {/* Confirmation Checkbox */}
              <label className="flex items-start gap-3 p-3 rounded-2xl bg-slate-950 border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors">
                <input
                  type="checkbox"
                  checked={isConfirmed}
                  onChange={(e) => setIsConfirmed(e.target.checked)}
                  className="mt-0.5 rounded border-slate-700 bg-slate-900 text-rose-500 focus:ring-rose-500 w-4 h-4"
                />
                <span className="text-xs text-slate-200 font-bold leading-snug">
                  {language === 'uz' 
                    ? "Ha, barcha joriy progressimni 0 ga qaytarishni tasdiqlayman."
                    : "Yes, I confirm that I want to reset all current progress to 0."}
                </span>
              </label>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
                >
                  {language === 'uz' ? "Bekor qilish" : "Cancel"}
                </button>

                <button
                  type="button"
                  disabled={!isConfirmed}
                  onClick={() => setStep('enter_pin')}
                  className={`flex-1 py-3 rounded-2xl font-black text-xs transition-all uppercase tracking-wider ${
                    isConfirmed
                      ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30'
                      : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                  }`}
                >
                  {language === 'uz' ? "Davom etish" : "Continue"}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ENTER 4-DIGIT RESET PIN */}
          {step === 'enter_pin' && (
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-xl font-black text-white">
                  {language === 'uz' ? "Enter your 4-Digit Reset PIN" : "Enter your 4-Digit Reset PIN"}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {language === 'uz'
                    ? "Reset qilishni tasdiqlash uchun 4 xonali PIN kodingizni kiriting."
                    : "Please enter your secret 4-digit PIN to authorize progress reset."}
                </p>
              </div>

              <form onSubmit={handleExecuteReset} className="space-y-4 pt-2">
                <div>
                  <input
                    type="password"
                    maxLength={4}
                    autoFocus
                    value={enteredPin}
                    onChange={(e) => setEnteredPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="• • • •"
                    className="w-full bg-slate-950 border border-slate-700 rounded-2xl py-3.5 px-4 text-amber-400 font-mono font-black tracking-[0.8em] text-center text-2xl focus:outline-none focus:border-amber-500"
                  />
                </div>

                {pinError && (
                  <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{pinError}</span>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep('warning')}
                    className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
                  >
                    {language === 'uz' ? "Orqaga" : "Back"}
                  </button>

                  <button
                    type="submit"
                    className="flex-1 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs shadow-lg shadow-rose-600/30 transition-all uppercase tracking-wider"
                  >
                    {language === 'uz' ? "Reset Qilish" : "Reset Progress"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
