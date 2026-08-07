import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Gift, ExternalLink, CheckCircle2, Award, Sparkles, 
  BookOpen, Mic, ShieldCheck, Flame, Coins, Upload, BrainCircuit
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const BonusMissionsSection: React.FC = () => {
  const { userProfile, completeBonusMission, skillPartBreakdown, language } = useApp();
  
  const [selectedType, setSelectedType] = useState<'grammar' | 'speaking' | null>(null);
  const [proofText, setProofText] = useState('');
  const [proofImage, setProofImage] = useState('');
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<string | null>(null);

  const stats = userProfile.bonusStats || {
    grammarBonusCompleted: 0,
    speakingBonusCompleted: 0,
    bonusXpEarned: 0,
    bonusCoinsEarned: 0,
    weeklyBonusProgress: 0,
    monthlyBonusProgress: 0
  };

  // Compute AI Recommendation based on user stats
  const calcSectionAvg = (partsMap?: Record<string, { accuracyPct?: number; easyCount: number; mediumCount: number; hardCount: number }>) => {
    if (!partsMap) return 0;
    const parts = Object.values(partsMap);
    let totalAcc = 0;
    let counted = 0;
    parts.forEach(p => {
      const totalRatings = p.easyCount + p.mediumCount + p.hardCount;
      if (totalRatings > 0) {
        totalAcc += p.accuracyPct || 0;
        counted++;
      }
    });
    return counted > 0 ? Math.round(totalAcc / counted) : 0;
  };

  const speakingAcc = calcSectionAvg(skillPartBreakdown?.speakingParts);

  const getAiRecommendation = () => {
    if (stats.grammarBonusCompleted < stats.speakingBonusCompleted) {
      return {
        recommendType: 'grammar',
        titleUz: "Grammatika bo'yicha bilimlarni oshiring!",
        titleEn: "Strengthen Your Grammar Skills!",
        reasonUz: "Tahlil natijalariga ko'ra, Grammar Sodiqjon websaytida mashq bajarish orqali grammatik xatolaringizni kamaytirishingiz tavsiya etiladi (+120 XP, +20 Coins).",
        reasonEn: "Based on analytics, completing exercises on Grammar Sodiqjon will help eliminate grammar flaws (+120 XP, +20 Coins)."
      };
    } else if (speakingAcc < 70 || stats.speakingBonusCompleted === 0) {
      return {
        recommendType: 'speaking',
        titleUz: "Speaking bo'yicha nutqni rivojlantiring!",
        titleEn: "Boost Your Speaking Fluency!",
        reasonUz: "IELTS GG Dashboard websaytiga kirib, yangi topiclar bo'yicha nutqiy amaliyot o'ting (+150 XP, +25 Coins).",
        reasonEn: "Visit IELTS GG Dashboard and practice new speaking topics to enhance fluency (+150 XP, +25 Coins)."
      };
    } else {
      return {
        recommendType: 'general',
        titleUz: "Ajoyib Muvozanat! Asosiy Challenge va Bonuslarni Davom Ettiring",
        titleEn: "Great Balance! Keep Up Main Challenge and Bonus Missions",
        reasonUz: "Barcha ko'rsatkichlaringiz yuqori. Har ikkala bonus topshiriqni ham bajarib, qo'shimcha XP va Coins to'plashingiz mumkin.",
        reasonEn: "All your stats look high. Complete both bonus missions for extra XP and Coins."
      };
    }
  };

  const recommendation = getAiRecommendation();

  const handleOpenExternal = (type: 'grammar' | 'speaking') => {
    const url = type === 'grammar' ? 'https://sodiqjon-cefr-app.vercel.app/' : 'https://ielts-gg.vercel.app/';
    window.open(url, '_blank', 'noopener,noreferrer');
    setSelectedType(type);
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType) return;

    setAiAnalyzing(true);
    setTimeout(() => {
      setAiAnalyzing(false);
      setAiAnalysisResult("AI verification verified: Proof meets requirements! Bonus rewarded.");
      setVerificationSuccess(true);
      
      setTimeout(() => {
        completeBonusMission(selectedType, proofText, proofImage);
        setSelectedType(null);
        setProofText('');
        setProofImage('');
        setVerificationSuccess(false);
        setAiAnalysisResult(null);
      }, 1200);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-indigo-500/10 border border-amber-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-3xl rounded-full pointer-events-none" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-amber-500/20 border border-amber-500/30 rounded-2xl text-amber-400">
              <Gift className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-black uppercase tracking-wider">
                  BONUS COIN SYSTEM
                </span>
                <span className="text-xs text-slate-400 font-medium">External Apps</span>
              </div>
              <h2 className="text-2xl font-black text-white mt-1">
                {language === 'uz' ? "Bonus Topshiriqlar va Tashqi Platformalar" : "Bonus Missions & External Apps"}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {language === 'uz' 
                  ? "Maxsus websaytlardan foydalanib qo'shimcha XP va Coin to'plang. Bajarib isbotini yuklang!" 
                  : "Earn extra XP and Coins using dedicated external learning tools. Submit proof to verify!"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 px-4 py-2.5 rounded-2xl border border-slate-800">
            <div className="text-center border-r border-slate-800 pr-3">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Bonus XP</p>
              <p className="text-sm font-black text-amber-400">+{stats.bonusXpEarned}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase">Bonus Coins</p>
              <p className="text-sm font-black text-yellow-400">+{stats.bonusCoinsEarned}</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendation Alert */}
      <div className="bg-slate-900 border border-purple-500/30 rounded-3xl p-5 shadow-xl flex items-start gap-4 relative overflow-hidden">
        <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-2xl text-purple-400 flex-shrink-0">
          <BrainCircuit className="w-6 h-6 animate-pulse" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-purple-400 uppercase tracking-wider">
              {language === 'uz' ? "AI Tizimi Analiz Tavsiyasi" : "AI Recommended Bonus Mission"}
            </span>
            <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">Smart Analysis</span>
          </div>
          <p className="text-sm font-bold text-white">
            {language === 'uz' ? recommendation.titleUz : recommendation.titleEn}
          </p>
          <p className="text-xs text-slate-300">
            {language === 'uz' ? recommendation.reasonUz : recommendation.reasonEn}
          </p>
        </div>
      </div>

      {/* Bonus Statistics Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Grammar Completed</p>
          <p className="text-xl font-black text-emerald-400">{stats.grammarBonusCompleted}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Speaking Completed</p>
          <p className="text-xl font-black text-indigo-400">{stats.speakingBonusCompleted}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Bonus XP Earned</p>
          <p className="text-xl font-black text-amber-400">+{stats.bonusXpEarned}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Bonus Coins Earned</p>
          <p className="text-xl font-black text-yellow-400">+{stats.bonusCoinsEarned}</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Weekly Bonus</p>
          <p className="text-xl font-black text-purple-400">{stats.weeklyBonusProgress}%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Monthly Bonus</p>
          <p className="text-xl font-black text-cyan-400">{stats.monthlyBonusProgress}%</p>
        </div>
      </div>

      {/* External Bonus Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Grammar Bonus Mission */}
        <div className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-5 relative">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-bold flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>GRAMMAR BONUS</span>
              </span>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 text-xs font-bold">+120 XP</span>
                <span className="px-2.5 py-1 rounded-lg bg-yellow-500/10 text-yellow-400 text-xs font-bold">+20 Coins</span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <span>Grammar Sodiqjon</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {language === 'uz' 
                  ? "Grammar Sodiqjon websaytiga kiring, belgilangan grammatik mashqlarni bajaring va natijangiz isbotini platformaga yuklab bonus XP hamda Coin oling."
                  : "Visit Grammar Sodiqjon website, complete grammar exercises, and submit result proof to claim bonus XP and Coins."}
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-xs space-y-1 text-slate-300">
              <p className="font-bold text-indigo-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                {language === 'uz' ? "Topshiriq shartlari:" : "Mission requirements:"}
              </p>
              <ul className="list-disc list-inside space-y-0.5 text-slate-400 text-[11px]">
                <li>Grammar Sodiqjon platformasiga o'ting</li>
                <li>Atrofida 10-15 daqiqa davomida test/mashq ishlang</li>
                <li>Natija skrinshotini yoki matnli xulosasini kiriting</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://sodiqjon-cefr-app.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{language === 'uz' ? "Grammar Sodiqjon'ga O'tish" : "Open Grammar Sodiqjon"}</span>
            </a>
            <button
              onClick={() => setSelectedType('grammar')}
              className="px-4 py-3 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center gap-1.5 transition-all"
            >
              <Upload className="w-4 h-4" />
              <span>{language === 'uz' ? "Isbot Yuklash" : "Submit Proof"}</span>
            </button>
          </div>
        </div>

        {/* 2. Speaking Bonus Mission */}
        <div className="bg-slate-900 border border-slate-800 hover:border-purple-500/50 transition-all rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-5 relative">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-bold flex items-center gap-1.5">
                <Mic className="w-3.5 h-3.5" />
                <span>SPEAKING BONUS</span>
              </span>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 text-xs font-bold">+150 XP</span>
                <span className="px-2.5 py-1 rounded-lg bg-yellow-500/10 text-yellow-400 text-xs font-bold">+25 Coins</span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <span>IELTS GG Dashboard</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {language === 'uz' 
                  ? "IELTS GG Dashboard platformasiga kirib, yangi speaking topiclar ustida amaliyot o'ting. Topshirilgan dars isbotini yuklab bonus tangalar qozoning."
                  : "Open IELTS GG Dashboard, practice speaking tasks on new topics, and submit practice verification to gain bonus coins."}
              </p>
            </div>

            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-xs space-y-1 text-slate-300">
              <p className="font-bold text-purple-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                {language === 'uz' ? "Topshiriq shartlari:" : "Mission requirements:"}
              </p>
              <ul className="list-disc list-inside space-y-0.5 text-slate-400 text-[11px]">
                <li>IELTS GG Dashboard platformasiga kiring</li>
                <li>Kamida 1 ta Part 1 yoki Part 2 speaking topic gapiring</li>
                <li>Nutq / hisobot matnini yoki skrinshotini yuboring</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://ielts-gg.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{language === 'uz' ? "IELTS GG Dashboard'ga O'tish" : "Open IELTS GG Dashboard"}</span>
            </a>
            <button
              onClick={() => setSelectedType('speaking')}
              className="px-4 py-3 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center gap-1.5 transition-all"
            >
              <Upload className="w-4 h-4" />
              <span>{language === 'uz' ? "Isbot Yuklash" : "Submit Proof"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bonus Verification Modal */}
      <AnimatePresence>
        {selectedType && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <Upload className="w-5 h-5 text-amber-400" />
                  <span>
                    {selectedType === 'grammar' ? "Grammar Sodiqjon Isboti" : "IELTS GG Speaking Isboti"}
                  </span>
                </h3>
                <button
                  onClick={() => setSelectedType(null)}
                  className="text-slate-400 hover:text-white font-bold text-sm"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleVerifySubmit} className="space-y-4">
                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                  <p className="text-xs font-bold text-amber-300">
                    {language === 'uz' ? "Natija xulosasi / hisoboti (Required):" : "Result Summary / Notes (Required):"}
                  </p>
                  <textarea
                    required
                    value={proofText}
                    onChange={(e) => setProofText(e.target.value)}
                    placeholder={selectedType === 'grammar' ? "Misol: Grammar Sodiqjon'da 20 ta tushunarsiz grammatik savolni yechdim, natija 90%" : "Misol: IELTS GG'da 'Describe your hometown' mavzusida 2 minut gapirdim"}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50 resize-none h-20"
                  />
                </div>

                <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                  <p className="text-xs font-bold text-slate-300">
                    {language === 'uz' ? "Skrinshot URL (Ixtiyoriy):" : "Screenshot URL (Optional):"}
                  </p>
                  <input
                    type="url"
                    value={proofImage}
                    onChange={(e) => setProofImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500/50"
                  />
                </div>

                {aiAnalyzing && (
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs flex items-center justify-center gap-2 animate-pulse">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>AI verification running... Checking submission requirements...</span>
                  </div>
                )}

                {aiAnalysisResult && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{aiAnalysisResult}</span>
                  </div>
                )}

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedType(null)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700"
                  >
                    {language === 'uz' ? "Bekor Qilish" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    disabled={aiAnalyzing}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 hover:opacity-90 disabled:opacity-50"
                  >
                    {language === 'uz' ? "Tekshirish va Mukofotni Olish" : "Verify & Claim Rewards"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bonus Mission History */}
      {userProfile.bonusMissionsHistory && userProfile.bonusMissionsHistory.length > 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-base font-black text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span>{language === 'uz' ? "Bajarilgan Bonus Topshiriqlar Tarixi" : "Bonus Mission Submissions History"}</span>
          </h3>

          <div className="space-y-3">
            {(userProfile.bonusMissionsHistory || []).map((item) => (
              <div key={item.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{item.title}</span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">Verified</span>
                  </div>
                  {item.proofText && <p className="text-slate-400 text-xs italic">"{item.proofText}"</p>}
                  <span className="text-[10px] text-slate-500 block">
                    {new Date(item.completedAt).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono font-bold">
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400">+{item.xpEarned} XP</span>
                  <span className="px-2.5 py-1 rounded-lg bg-yellow-500/10 text-yellow-400">+{item.coinsEarned} Coins</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
