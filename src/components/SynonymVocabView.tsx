import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getDaily20Synonyms, SYNONYM_STUDY_GUIDE } from '../data/synonymVocabData';
import { VocabularyWord } from '../types';
import { BookOpen, Sparkles, Volume2, RotateCcw, CheckCircle2, Search, Zap, Layers, ChevronRight, HelpCircle, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { soundService } from '../services/soundService';

export const SynonymVocabView: React.FC = () => {
  const { language, currentDay, triggerConfetti } = useApp();
  const [selectedDay, setSelectedDay] = useState<number>(currentDay);
  const [activeTab, setActiveTab] = useState<'daily20' | 'srs_review'>('daily20');

  const [searchTerm, setSearchTerm] = useState('');
  const [flippedWordIds, setFlippedWordIds] = useState<Record<string, boolean>>({});
  const [learnedWordIds, setLearnedWordIds] = useState<Record<string, boolean>>({});
  const [selectedWordModal, setSelectedWordModal] = useState<VocabularyWord | null>(null);

  const words = getDaily20Synonyms(selectedDay);

  const filteredWords = words.filter(w =>
    (w.word || '').toLowerCase().includes((searchTerm || '').toLowerCase()) ||
    (w.meaningUz || '').toLowerCase().includes((searchTerm || '').toLowerCase()) ||
    (w.synonyms || []).some(s => (s || '').toLowerCase().includes((searchTerm || '').toLowerCase()))
  );

  const handleToggleFlip = (id: string) => {
    soundService.playClick();
    setFlippedWordIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleLearned = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    soundService.playSuccess();
    const next = { ...learnedWordIds, [id]: !learnedWordIds[id] };
    setLearnedWordIds(next);

    const learnedCount = Object.values(next).filter(Boolean).length;
    if (learnedCount === 20) {
      soundService.playFanfare();
      triggerConfetti();
    }
  };

  const handleSpeakWord = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    soundService.playClick();
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const learnedCount = Object.values(learnedWordIds).filter(Boolean).length;

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      
      {/* View Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-black uppercase tracking-wider">
              C1/C2 SYNONYM VOCABULARY MASTERY
            </span>
            <h1 className="text-3xl font-black text-white mt-2">
              {language === 'uz' ? "Har Kuni 20 ta Sinonim Lug'at Yodlash" : "Daily 20 Synonym Vocabulary Drill"}
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              {language === 'uz' 
                ? "Har bir so'z uchun uzbekcha ma'nosi, sinonimi, antonimi, 2 ta namunaviy gap va 1 ta Speaking iborasi. Spaced Repetition (SRS) orqali qaytariladi."
                : "20 high-value synonym pairs daily with active recall, sentence drafting, and Spaced Repetition."}
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 p-4 rounded-2xl border border-slate-800 shrink-0">
            <Zap className="w-8 h-8 text-purple-400 animate-pulse" />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500">
                {language === 'uz' ? "Yodlangan So'zlar" : "Mastered Today"}
              </p>
              <p className="text-sm font-black text-purple-300">
                {learnedCount} / 20 Words ({Math.round((learnedCount / 20) * 100)}%)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Sub-Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('daily20')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all ${
            activeTab === 'daily20'
              ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>{language === 'uz' ? `DAY ${selectedDay} • 20 TA LUG'AT` : `DAY ${selectedDay} • 20 WORDS`}</span>
        </button>

        <button
          onClick={() => setActiveTab('srs_review')}
          className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold flex items-center gap-2 transition-all ${
            activeTab === 'srs_review'
              ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4 text-amber-400" />
          <span>{language === 'uz' ? "SPACED REPETITION (SRS) QAYTARISH" : "SPACED REPETITION (SRS)"}</span>
        </button>
      </div>

      {activeTab === 'daily20' && (
        <div className="space-y-6">
          
          {/* Study Timetable Breakdown Guide */}
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h2 className="text-base font-extrabold text-white">
                  {language === 'uz' ? "Avtomatik Yodlash Usuli va Vaqti:" : "Automated Study Method & Timetable:"}
                </h2>
              </div>
              <span className="px-3 py-1 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs font-black">
                ⏱ {SYNONYM_STUDY_GUIDE.recommendedTime} ({SYNONYM_STUDY_GUIDE.durationMinutes} min)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300">
                <p className="font-extrabold text-purple-400">1. Recall Qilish</p>
                <p className="mt-1 text-slate-400 leading-relaxed">{language === 'uz' ? SYNONYM_STUDY_GUIDE.stepsUz.recall : SYNONYM_STUDY_GUIDE.stepsEn.recall}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300">
                <p className="font-extrabold text-indigo-400">2. Sentence Tuzish</p>
                <p className="mt-1 text-slate-400 leading-relaxed">{language === 'uz' ? SYNONYM_STUDY_GUIDE.stepsUz.sentence : SYNONYM_STUDY_GUIDE.stepsEn.sentence}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300">
                <p className="font-extrabold text-emerald-400">3. Speaking Context</p>
                <p className="mt-1 text-slate-400 leading-relaxed">{language === 'uz' ? SYNONYM_STUDY_GUIDE.stepsUz.speaking : SYNONYM_STUDY_GUIDE.stepsEn.speaking}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 text-slate-300">
                <p className="font-extrabold text-amber-400">4. O'zini Test Qilish</p>
                <p className="mt-1 text-slate-400 leading-relaxed">{language === 'uz' ? SYNONYM_STUDY_GUIDE.stepsUz.selfTest : SYNONYM_STUDY_GUIDE.stepsEn.selfTest}</p>
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Search Bar */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder={language === 'uz' ? "So'z yoki sinonim qidirish..." : "Search word or synonym..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all"
              />
            </div>

            {/* Day Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1">
              {Array.from({ length: 30 }, (_, i) => i + 1).slice(0, 10).map((num) => (
                <button
                  key={num}
                  onClick={() => setSelectedDay(num)}
                  className={`px-3 py-1.5 rounded-xl font-extrabold text-xs transition-all shrink-0 ${
                    selectedDay === num
                      ? 'bg-purple-500 text-white'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Day {num}
                </button>
              ))}
            </div>
          </div>

          {/* Words Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredWords.map((item, index) => {
              const isFlipped = flippedWordIds[item.id] || false;
              const isLearned = learnedWordIds[item.id] || false;

              return (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => handleToggleFlip(item.id)}
                  className={`p-6 rounded-3xl border cursor-pointer transition-all flex flex-col justify-between min-h-[220px] space-y-4 relative ${
                    isLearned
                      ? 'bg-purple-950/20 border-purple-500/40 text-slate-300'
                      : 'bg-slate-900 border-slate-800 text-white hover:border-purple-500/50'
                  }`}
                >
                  {/* Card Front / Back */}
                  <div>
                    <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-slate-500">#{index + 1}</span>
                          <span className="px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 text-[10px] font-black">
                            {item.cefrLevel}
                          </span>
                          <span className="text-xs text-slate-400 font-mono">{item.phonetic}</span>
                        </div>
                        <h3 className="text-xl font-black text-white mt-1 flex items-center gap-2">
                          <span>{item.word}</span>
                          <button
                            onClick={(e) => handleSpeakWord(item.word, e)}
                            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                            title="Pronounce"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </h3>
                      </div>

                      <button
                        onClick={(e) => handleToggleLearned(item.id, e)}
                        className={`p-2 rounded-xl transition-all ${
                          isLearned ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-500 hover:text-slate-300'
                        }`}
                        title="Mark Learned"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                    </div>

                    {!isFlipped ? (
                      /* Card Front Details */
                      <div className="mt-4 space-y-2">
                        <p className="text-sm font-bold text-slate-200">
                          🇺🇿 <span className="text-amber-300">{item.meaningUz}</span>
                        </p>
                        
                        <div className="flex items-center gap-1.5 flex-wrap mt-2">
                          <span className="text-xs font-bold text-purple-400">Sinonimlar:</span>
                          {(item.synonyms || []).map((syn, i) => (
                            <span key={i} className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-purple-200">
                              {syn}
                            </span>
                          ))}
                        </div>

                        {(item.antonyms || []).length > 0 && (
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-bold text-rose-400">Antonimlar:</span>
                            {(item.antonyms || []).map((ant, i) => (
                              <span key={i} className="px-2 py-0.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-rose-300">
                                {ant}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      /* Card Back Details: Sentences & Speaking Context */
                      <div className="mt-4 space-y-2 text-xs">
                        <div>
                          <p className="font-extrabold text-indigo-400">📝 2 ta Namunaviy Gap:</p>
                          <ul className="list-disc list-inside text-slate-300 space-y-1 mt-1 font-mono">
                            {(item.exampleSentences || []).map((sent, i) => (
                              <li key={i}>{sent}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2 border-t border-slate-800/80">
                          <p className="font-extrabold text-emerald-400">🗣 Speaking Context:</p>
                          <p className="text-emerald-200/90 font-mono italic mt-0.5">"{item.speakingContext}"</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-500 font-bold">
                    <span>{isFlipped ? (language === 'uz' ? "Old tarafga o'tish ↩" : "Show front ↩") : (language === 'uz' ? "Gaplar va Speakingni ko'rish 🔄" : "Show sentences 🔄")}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedWordModal(item);
                      }}
                      className="text-purple-400 hover:underline flex items-center gap-1"
                    >
                      <span>{language === 'uz' ? "To'liq Tahlil" : "Full Detail"}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      )}

      {/* SRS Review Tab */}
      {activeTab === 'srs_review' && (
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="flex items-center gap-3">
            <Layers className="w-6 h-6 text-amber-400" />
            <div>
              <h2 className="text-xl font-black text-white">
                {language === 'uz' ? "Spaced Repetition System (SRS) Flashcards" : "Spaced Repetition System (SRS) Flashcards"}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {language === 'uz' 
                  ? "Tizim o'tgan kunlarda yodlangan so'zlarni avtomatik ravishda xotiradan o'chmasligi uchun ma'lum intervallarda qaytarib beradi."
                  : "Automatic spaced repetition intervals (Day +1, Day +3, Day +7) to lock words in long-term memory."}
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-4">
            <Sparkles className="w-10 h-10 text-purple-400 mx-auto" />
            <h3 className="text-lg font-black text-white">
              {language === 'uz' ? "SRS Qaytarish Seansi Tayyor!" : "SRS Review Queue Ready!"}
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              {language === 'uz' 
                ? "Oldingi kunlardagi 15 ta so'z bugungi takrorlash navbatida turibdi."
                : "15 words from previous study sessions are queued for spaced repetition review."}
            </p>
            <button
              onClick={() => {
                soundService.playSuccess();
                triggerConfetti();
              }}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-extrabold text-xs shadow-lg shadow-purple-500/20"
            >
              {language === 'uz' ? "SRS Qaytarishni Boshlash (Flashcards)" : "Start SRS Flashcard Session"}
            </button>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedWordModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-black uppercase text-purple-400 tracking-wider">
                  C1 SYNONYM SPECIFICATION
                </span>
                <h3 className="text-2xl font-black text-white mt-0.5">{selectedWordModal.word}</h3>
              </div>
              <button
                onClick={() => setSelectedWordModal(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <p className="font-bold text-slate-400 uppercase text-[10px]">Ma'nosi (Uzbek Meaning):</p>
                <p className="text-sm font-extrabold text-amber-300 mt-0.5">{selectedWordModal.meaningUz}</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <p className="font-bold text-slate-400 uppercase text-[10px]">Sinonimlar:</p>
                <p className="text-sm font-bold text-purple-300 mt-0.5">{(selectedWordModal.synonyms || []).join(', ')}</p>
              </div>

              {(selectedWordModal.antonyms || []).length > 0 && (
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <p className="font-bold text-slate-400 uppercase text-[10px]">Antonimlar:</p>
                  <p className="text-sm font-bold text-rose-300 mt-0.5">{(selectedWordModal.antonyms || []).join(', ')}</p>
                </div>
              )}

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <p className="font-bold text-slate-400 uppercase text-[10px]">Namunaviy Gaplar:</p>
                <ul className="list-disc list-inside text-slate-200 mt-1 space-y-1 font-mono">
                  {(selectedWordModal.exampleSentences || []).map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <p className="font-bold text-slate-400 uppercase text-[10px]">Speaking Iborasi:</p>
                <p className="text-emerald-300 italic font-mono mt-0.5">"{selectedWordModal.speakingContext}"</p>
              </div>
            </div>

            <button
              onClick={() => setSelectedWordModal(null)}
              className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs"
            >
              {language === 'uz' ? "Yopish" : "Close"}
            </button>
          </motion.div>
        </div>
      )}

    </div>
  );
};
