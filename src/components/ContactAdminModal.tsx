import React from 'react';
import { MessageSquare, CheckCircle2, XCircle, ExternalLink, Send, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';

interface ContactAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactAdminModal: React.FC<ContactAdminModalProps> = ({ isOpen, onClose }) => {
  const { language } = useApp();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl space-y-6 relative overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-sky-500/10 border border-sky-500/20 rounded-2xl text-sky-400">
                <Send className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-sky-400 block">
                  TELEGRAM SUPPORT
                </span>
                <h2 className="text-xl font-black text-white">
                  {language === 'uz' ? "Admin Bilan Bog'lanish" : "Contact Admin"}
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center font-bold transition-all text-sm"
            >
              ✕
            </button>
          </div>

          {/* Introductory Note */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-2">
            <p className="font-bold text-sky-300 text-sm">
              {language === 'uz' ? "Hurmatli foydalanuvchi!" : "Dear User!"}
            </p>
            <p>
              {language === 'uz'
                ? "Agar sizda platforma bo'yicha texnik muammolar, xatoliklar (buglar), hisobingiz bilan bog'liq masalalar yoki takliflaringiz bo'lsa, Admin bilan bevosita bog'lanishingiz mumkin."
                : "If you encounter technical issues, bugs, account difficulties, or have suggestions, you can reach out directly to the Admin."}
            </p>
          </div>

          {/* Do's and Don'ts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* What Admin Helps With */}
            <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2.5">
              <h3 className="text-xs font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{language === 'uz' ? "Admin yordam beradi:" : "Admin helps with:"}</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>Sayt ishlamay qolsa (Downtime)</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>Login yoki hisob muammolari</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>Xatolar (buglar) va nosozliklar</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>Taklif va Yangi funksiya g'oyalari</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>Platformadan foydalanish savollari</span>
                </li>
              </ul>
            </div>

            {/* What Admin Does NOT Help With */}
            <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2.5">
              <h3 className="text-xs font-black text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <XCircle className="w-4 h-4 text-rose-400" />
                <span>{language === 'uz' ? "Admin javob bermaydi:" : "Admin does NOT handle:"}</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li className="flex items-start gap-1.5">
                  <span className="text-rose-400 font-bold">•</span>
                  <span>Imtihon javoblarini berish</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-rose-400 font-bold">•</span>
                  <span>Uy vazifalarini bajarib berish</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-rose-400 font-bold">•</span>
                  <span>Shaxsiy ingliz tili darslari</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-rose-400 font-bold">•</span>
                  <span>Platformadan tashqaridagi ishlar</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <a
              href="https://t.me/thesodiqjon"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-black text-sm flex items-center justify-center gap-2.5 shadow-xl shadow-sky-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Send className="w-5 h-5 text-white" />
              <span>📩 Contact Admin on Telegram (@thesodiqjon)</span>
              <ExternalLink className="w-4 h-4 text-sky-200" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
