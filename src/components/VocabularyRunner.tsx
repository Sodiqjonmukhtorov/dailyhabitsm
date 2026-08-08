import React, { useState } from 'react';
import { VocabularyWord, Language, MissionProof } from '../types';
import { BookOpen, CheckCircle2, ArrowRight, RefreshCw, Sparkles, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { soundService } from '../services/soundService';

interface VocabularyRunnerProps {
  dayNum: number;
  words: VocabularyWord[];
  language: Language;
  onComplete: (proof: MissionProof) => void;
  onCancel: () => void;
}

export const VocabularyRunner: React.FC<VocabularyRunnerProps> = ({
  dayNum,
  words,
  language,
  onComplete,
  onCancel
}) => {
  const [phase, setPhase] = useState<'study' | 'test' | 'done'>('study');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  const [testScore, setTestScore] = useState(0);

  const currentWord = words[currentIndex] || words[0];

  const handleSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleNextStudyWord = () => {
    soundService.playClick();
    if (currentIndex < words.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setPhase('test');
      setCurrentIndex(0);
    }
  };

  const handleTestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundService.playClick();

    // Evaluate typing inputs
    let correct = 0;
    words.forEach(w => {
      const input = (userInputs[w.id] || '').trim().toLowerCase();
      const expected = (w.word || '').trim().toLowerCase();
      if (input && (input === expected || (w.synonyms || []).some(s => (s || '').trim().toLowerCase() === input))) {
        correct++;
      }
    });

    const finalPercent = Math.round((correct / words.length) * 100);
    setTestScore(finalPercent);
    setPhase('done');

    if (finalPercent >= 60) {
      soundService.playSuccess();
    } else {
      soundService.playFail();
    }
  };

  const handleFinalFinish = () => {
    onComplete({
      missionType: 'vocabulary',
      completedAt: new Date().toISOString(),
      verifiedByAi: true,
      score: testScore,
      aiNotesUz: `Recall Test natijasi: ${testScore}%. Leksik zaxira muvaffaqiyatli sinovdan o'tdi.`,
      aiNotesEn: `Recall Test score: ${testScore}%. Vocabulary active recall verified.`
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-200 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            DAY {dayNum} • VOCABULARY MISSION
          </span>
          <h2 className="text-2xl font-black text-white mt-1">
            {phase === 'study' ? (language === 'uz' ? "C1 Akademik So'zlar O'rganish" : "C1 Academic Vocabulary Study") :
             phase === 'test' ? (language === 'uz' ? "Active Recall Typing Test" : "Active Recall Typing Test") :
             (language === 'uz' ? "Natijalar & Tasdiqlash" : "Results & Verification")}
          </h2>
        </div>
        <button onClick={onCancel} className="text-slate-400 hover:text-white text-sm font-semibold">
          {language === 'uz' ? 'Chiqish' : 'Exit'}
        </button>
      </div>

      {/* PHASE 1: STUDY FLASHCARDS */}
      {phase === 'study' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>{language === 'uz' ? 'So\'z' : 'Word'} {currentIndex + 1} / {words.length}</span>
            <div className="w-48 bg-slate-800 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
              />
            </div>
          </div>

          <motion.div 
            key={currentWord.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-6 shadow-xl"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase">
                  {currentWord.cefrLevel} LEVEL
                </span>
                <h3 className="text-3xl sm:text-4xl font-black text-white mt-2 flex items-center gap-3">
                  <span>{currentWord.word}</span>
                  <button 
                    onClick={() => handleSpeech(currentWord.word)}
                    className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-all"
                    title="Pronounce Word"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </h3>
                <p className="text-sm font-mono text-slate-400 mt-1">{currentWord.phonetic}</p>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs uppercase font-extrabold text-slate-500">{language === 'uz' ? 'O\'zbekcha Ma\'nosi' : 'Meaning'}</p>
                <p className="text-lg font-extrabold text-amber-300">{currentWord.meaningUz}</p>
                <p className="text-xs text-slate-400 italic mt-0.5">{currentWord.meaningEn}</p>
              </div>
            </div>

            {/* Synonyms & Collocations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <p className="text-xs uppercase font-extrabold text-indigo-400">{language === 'uz' ? 'Sinonimlar' : 'Synonyms'}</p>
                <div className="flex flex-wrap gap-1.5">
                  {(currentWord.synonyms || []).map((s, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-300 text-xs font-bold border border-indigo-500/20">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                <p className="text-xs uppercase font-extrabold text-purple-400">{language === 'uz' ? 'Collocations (Birikmalar)' : 'Collocations'}</p>
                <div className="flex flex-wrap gap-1.5">
                  {(currentWord.collocations || []).map((c, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-300 text-xs font-bold border border-purple-500/20">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Example Sentences */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <p className="text-xs uppercase font-extrabold text-emerald-400">{language === 'uz' ? 'Akademik Gaplar' : 'Example Sentences'}</p>
              <ul className="list-disc list-inside space-y-1 text-slate-300 font-medium">
                {(currentWord.exampleSentences || []).map((sent, idx) => (
                  <li key={idx} className="leading-relaxed">{sent}</li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleNextStudyWord}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-extrabold flex items-center gap-2 shadow-lg shadow-indigo-500/20 hover:opacity-90"
            >
              <span>
                {currentIndex < words.length - 1 
                  ? (language === 'uz' ? "Keyingi so'z" : "Next Word") 
                  : (language === 'uz' ? "Typing Testga o'tish" : "Start Recall Test")}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* PHASE 2: TYPING RECALL TEST */}
      {phase === 'test' && (
        <form onSubmit={handleTestSubmit} className="space-y-6">
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-200 text-xs sm:text-sm font-medium">
            💡 {language === 'uz' 
              ? "Har bir o'zbekcha ma'nosi yoki sinonimlariga mos inglizcha so'zni aniq yozing." 
              : "Type the exact C1 target word corresponding to each definition or synonym set."}
          </div>

          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
            {words.map((w, idx) => (
              <div key={w.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400"># {idx + 1}</span>
                  <span className="text-xs text-indigo-400 font-semibold">{w.meaningUz} ({w.meaningEn})</span>
                </div>
                <p className="text-xs text-slate-400 italic">Synonyms: {(w.synonyms || []).join(', ')}</p>
                <input
                  type="text"
                  required
                  value={userInputs[w.id] || ''}
                  onChange={(e) => setUserInputs({ ...userInputs, [w.id]: e.target.value })}
                  placeholder="Type English word here..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-white font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 hover:opacity-90"
          >
            {language === 'uz' ? "TESTNI TOPSHIRISH & TEKSHIRISH" : "SUBMIT RECALL TEST"}
          </button>
        </form>
      )}

      {/* PHASE 3: RESULTS */}
      {phase === 'done' && (
        <div className="text-center space-y-6 py-6">
          <div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 shadow-xl shadow-emerald-500/30">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h3 className="text-3xl font-black text-white">
              {language === 'uz' ? "Vocabulary Test Yakunlandi!" : "Vocabulary Test Complete!"}
            </h3>
            <p className="text-lg font-bold text-amber-300">
              {language === 'uz' ? `Aniqlik Ko'rsatkichi: ${testScore}%` : `Recall Accuracy: ${testScore}%`}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300 text-sm max-w-md mx-auto">
            {testScore >= 60 
              ? (language === 'uz' ? "Ajoyib! Barcha C1 so'zlar eslab qolindi va isbotlandi." : "Excellent! Active recall verified.")
              : (language === 'uz' ? "Yana bir marta takrorlash va natijani oshirish tavsiya etiladi." : "Consider reviewing words again to maximize recall.")}
          </div>

          <div className="pt-4">
            <button
              onClick={handleFinalFinish}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-extrabold shadow-lg shadow-indigo-500/20 hover:opacity-90"
            >
              {language === 'uz' ? "TOPSHIRIQNI YAKUNLASH & VERIFIED" : "FINISH MISSION & CLAIM VERIFIED"}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
