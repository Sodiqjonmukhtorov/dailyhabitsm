import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BookOpen, CheckCircle2, Trash2, Bot, AlertTriangle, Filter, Sparkles, 
  Repeat, PlusCircle, PieChart, TrendingUp, BarChart3, Clock, Calendar, 
  AlertOctagon, Check, ArrowRight, HelpCircle, FileText, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { soundService } from '../services/soundService';
import { GroqAiService, AiPracticeExercise, AiMistakeSummaryAnalysis } from '../services/groqAiService';
import { MistakeEntry } from '../types';

export const MistakeJournalView: React.FC = () => {
  const { 
    userProfile, mistakeJournal, addMistakeEntry, addPracticeAttempt, 
    resolveMistakeEntry, language, skillPartBreakdown 
  } = useApp();

  // Form State for Wrong Answer Journal
  const [selectedSkill, setSelectedSkill] = useState<string>('Reading');
  const [selectedPart, setSelectedPart] = useState<string>('Part 3');
  const [topicInput, setTopicInput] = useState<string>('Matching');
  const [questionNumInput, setQuestionNumInput] = useState<string>('12');
  const [userAnswerInput, setUserAnswerInput] = useState<string>('B');
  const [correctAnswerInput, setCorrectAnswerInput] = useState<string>('C');
  const [mistakeCountInput, setMistakeCountInput] = useState<number>(4);
  const [errorCategoryInput, setErrorCategoryInput] = useState<string>('Vocabulary');
  const [otherCategoryInput, setOtherCategoryInput] = useState<string>('');
  const [reasonInput, setReasonInput] = useState<string>('Vocabulary va distractorlarni ajrata olmadim.');
  const [difficultyInput, setDifficultyInput] = useState<'Easy' | 'Medium' | 'Hard'>('Hard');

  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [filterSkill, setFilterSkill] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'journal' | 'analytics' | 'reports'>('journal');

  // Interactive Practice Modal State
  const [activePracticeMistake, setActivePracticeMistake] = useState<MistakeEntry | null>(null);
  const [isGeneratingPractice, setIsGeneratingPractice] = useState<boolean>(false);
  const [practiceExercise, setPracticeExercise] = useState<AiPracticeExercise | null>(null);
  const [userPracticeAnswers, setUserPracticeAnswers] = useState<Record<string, string>>({});
  const [practiceResult, setPracticeResult] = useState<{ scorePct: number; mistakesRemaining: number; status: 'Fixed ✅' | 'Still needs practice 🔴' } | null>(null);

  // Overall AI Summary
  const [aiSummary, setAiSummary] = useState<AiMistakeSummaryAnalysis | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState<boolean>(false);

  // Skill parts options
  const skillPartOptions: Record<string, string[]> = {
    Reading: ['Part 1', 'Part 2', 'Part 3', 'Part 4', 'Part 5'],
    Listening: ['Part 1', 'Part 2', 'Part 3', 'Part 4', 'Part 5', 'Part 6'],
    Writing: ['Part 1.1', 'Part 1.2', 'Part 2 (Essay)'],
    Speaking: ['Part 1.1', 'Part 1.2', 'Part 2', 'Part 3'],
    Grammar: ['General Grammar', 'Tenses', 'Passive Voice', 'Conditionals', 'Inversion'],
    Vocabulary: ['C1 Synonyms', 'Collocations', 'Idioms', 'Topic Vocab']
  };

  const categories = [
    'Vocabulary',
    'Grammar',
    "Didn't understand question",
    "Didn't understand passage",
    'Distractor',
    'Careless mistake',
    'Time pressure',
    'Pronunciation',
    'Listening speed',
    'Spelling',
    'Sentence structure',
    'Lack of ideas',
    'Other'
  ];

  // Calculate stats
  const totalMistakesCount = (mistakeJournal || []).reduce((acc, m) => acc + (m.mistakeCount || 1), 0);

  const skillCounts: Record<string, number> = {
    Reading: 0,
    Listening: 0,
    Writing: 0,
    Speaking: 0,
    Grammar: 0,
    Vocabulary: 0
  };

  const categoryCounts: Record<string, number> = {};

  (mistakeJournal || []).forEach(m => {
    const s = m.skill || 'Reading';
    if (skillCounts[s] !== undefined) {
      skillCounts[s] += m.mistakeCount || 1;
    } else {
      skillCounts[s] = m.mistakeCount || 1;
    }

    const cat = m.errorCategory || 'Vocabulary';
    categoryCounts[cat] = (categoryCounts[cat] || 0) + (m.mistakeCount || 1);
  });

  // Today's Mistakes
  const todayStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const todayMistakes = (mistakeJournal || []).filter(m => m.date === todayStr);
  const todayTotal = todayMistakes.reduce((acc, m) => acc + (m.mistakeCount || 1), 0);

  // Today's main problem category
  const todayCategoryCounts: Record<string, number> = {};
  todayMistakes.forEach(m => {
    const cat = m.errorCategory || 'Vocabulary';
    todayCategoryCounts[cat] = (todayCategoryCounts[cat] || 0) + (m.mistakeCount || 1);
  });
  let todayMainCategory = 'Vocabulary';
  let todayMainCatCount = 0;
  Object.entries(todayCategoryCounts).forEach(([cat, cnt]) => {
    if (cnt > todayMainCatCount) {
      todayMainCatCount = cnt;
      todayMainCategory = cat;
    }
  });
  const todayMainCatPct = todayTotal > 0 ? Math.round((todayMainCatCount / todayTotal) * 100) : 0;

  // Filtered Mistakes
  const filteredMistakes = (mistakeJournal || []).filter(m => {
    if (filterSkill === 'all') return true;
    return (m.skill || '').toLowerCase() === filterSkill.toLowerCase();
  });

  // Handle Save Mistake
  const handleSaveMistake = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reasonInput.trim()) return;

    soundService.playClick();
    setIsSaving(true);

    const effectiveCategory = errorCategoryInput === 'Other' ? (otherCategoryInput.trim() || 'Other') : errorCategoryInput;

    // Call GROQ AI to analyze this mistake
    const aiAnalysis = await GroqAiService.analyzeMistakeWithGroq({
      skill: selectedSkill,
      part: selectedPart,
      topic: topicInput,
      reason: reasonInput,
      errorCategory: effectiveCategory,
      questionOrItem: `Question ${questionNumInput}`,
      userAnswer: userAnswerInput,
      correctAnswer: correctAnswerInput
    }, userProfile.groqApiKey);

    // Save mistake persistently
    addMistakeEntry({
      skill: selectedSkill,
      part: selectedPart,
      topic: topicInput,
      questionNumber: questionNumInput,
      userAnswer: userAnswerInput,
      correctAnswer: correctAnswerInput,
      mistakeCount: Number(mistakeCountInput) || 1,
      errorCategory: effectiveCategory,
      reason: reasonInput,
      difficulty: difficultyInput,
      source: 'Wrong Answer Journal',
      aiAnalysis
    });

    setIsSaving(false);
    soundService.playSuccess();
  };

  // Generate Overall Summary AI Analysis
  const handleLoadAiSummary = async () => {
    setIsLoadingSummary(true);
    const result = await GroqAiService.generateMistakeAnalyticsWithGroq({
      totalMistakes: totalMistakesCount,
      bySkill: skillCounts,
      byCategory: categoryCounts
    }, userProfile.groqApiKey);
    setAiSummary(result);
    setIsLoadingSummary(false);
  };

  useEffect(() => {
    if (totalMistakesCount > 0 && !aiSummary) {
      handleLoadAiSummary();
    }
  }, [totalMistakesCount]);

  // Open Practice Modal
  const handleStartPractice = async (mistake: MistakeEntry) => {
    soundService.playClick();
    setActivePracticeMistake(mistake);
    setIsGeneratingPractice(true);
    setUserPracticeAnswers({});
    setPracticeResult(null);

    const exercise = await GroqAiService.generatePracticeExerciseWithGroq({
      skill: mistake.skill,
      part: mistake.part,
      topic: mistake.topic,
      errorCategory: mistake.errorCategory
    }, userProfile.groqApiKey);

    setPracticeExercise(exercise);
    setIsGeneratingPractice(false);
  };

  // Submit Practice Exercise
  const handleSubmitPractice = () => {
    if (!practiceExercise || !activePracticeMistake) return;

    soundService.playClick();
    let correctCount = 0;
    practiceExercise.questions.forEach(q => {
      if (userPracticeAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const totalQuestions = practiceExercise.questions.length;
    const scorePct = Math.round((correctCount / totalQuestions) * 100);
    const mistakesRemaining = Math.max(0, activePracticeMistake.mistakeCount - correctCount);
    const status = mistakesRemaining === 0 ? 'Fixed ✅' : 'Still needs practice 🔴';

    setPracticeResult({ scorePct, mistakesRemaining, status });

    // Save attempt
    addPracticeAttempt(activePracticeMistake.id, {
      id: 'att_' + Date.now(),
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
      scorePct,
      mistakesRemaining,
      status
    });

    if (mistakesRemaining === 0) {
      soundService.playSuccess();
    } else {
      soundService.playFail();
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-rose-950/40 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-black uppercase tracking-wider">
            <AlertOctagon className="w-4 h-4 text-rose-400" />
            <span>{language === 'uz' ? "XATOLAR TIZIMI (MISTAKES TRACKING)" : "MISTAKES TRACKING ENGINE"}</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            {language === 'uz' ? "❌ Xatolarim & Wrong Answer Journal" : "❌ My Mistakes & Error Analytics"}
          </h1>
          <p className="text-sm text-slate-400 max-w-xl">
            {language === 'uz'
              ? "Barcha skill'lar bo'yicha yo'l qo'yilgan xatolaringiz saqlanadi, GROQ AI tomonidan tahlil qilinadi va qayta mashq orqali tuzatiladi."
              : "Track, analyze, and fix all your learning mistakes across Reading, Listening, Writing, Speaking, Grammar, and Vocabulary."}
          </p>
        </div>

        {/* Global Total Mistakes Widget */}
        <div className="bg-slate-950/90 border border-slate-800 p-5 rounded-2xl flex items-center gap-4 shadow-inner shrink-0 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 font-black text-2xl">
            {totalMistakesCount}
          </div>
          <div>
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
              {language === 'uz' ? "Jami Xatolar" : "Total Mistakes"}
            </span>
            <p className="text-sm font-extrabold text-white">
              {todayTotal} {language === 'uz' ? "bugun qayd etildi" : "logged today"}
            </p>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('journal')}
          className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'journal'
              ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-lg shadow-rose-600/20'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4 text-rose-400" />
          <span>{language === 'uz' ? "Wrong Answer Journal & Xatolar" : "Wrong Answer Journal"}</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'analytics'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/20'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-indigo-400" />
          <span>{language === 'uz' ? "Mistake Analytics & AI Tahlil" : "Mistake Analytics"}</span>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'reports'
              ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4 text-amber-400" />
          <span>{language === 'uz' ? "Kunlik / Haftalik Hisobot" : "Daily / Weekly Reports"}</span>
        </button>
      </div>

      {/* TAB 1: WRONG ANSWER JOURNAL & MISTAKE INPUT */}
      {activeTab === 'journal' && (
        <div className="space-y-8">
          
          {/* Section 1: Add New Mistake Form */}
          <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-lg font-black text-white flex items-center gap-2.5">
                <PlusCircle className="w-5 h-5 text-rose-400" />
                <span>{language === 'uz' ? "Yangi Xato Kiritish & Avtomatik Saqlash" : "Log New Mistake"}</span>
              </h2>
              <span className="text-xs text-slate-400 font-mono">
                {language === 'uz' ? "Save Mistake bosilgach persistent saqlanadi" : "Saves persistently to database"}
              </span>
            </div>

            <form onSubmit={handleSaveMistake} className="space-y-5">
              
              {/* Skill & Part Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Skill (Bo'lim)
                  </label>
                  <select
                    value={selectedSkill}
                    onChange={(e) => {
                      const skill = e.target.value;
                      setSelectedSkill(skill);
                      setSelectedPart(skillPartOptions[skill]?.[0] || 'Part 1');
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-rose-500"
                  >
                    <option value="Reading">📖 Reading</option>
                    <option value="Listening">🎧 Listening</option>
                    <option value="Writing">✍️ Writing</option>
                    <option value="Speaking">🎤 Speaking</option>
                    <option value="Grammar">📚 Grammar</option>
                    <option value="Vocabulary">🔤 Vocabulary</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Part (Qism)
                  </label>
                  <select
                    value={selectedPart}
                    onChange={(e) => setSelectedPart(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-rose-500"
                  >
                    {(skillPartOptions[selectedSkill] || ['Part 1']).map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Topic (Mavzu)
                  </label>
                  <input
                    type="text"
                    value={topicInput}
                    onChange={(e) => setTopicInput(e.target.value)}
                    placeholder="e.g. Matching, Distractor, Passive Voice..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              {/* Question Num, User Ans, Correct Ans, Mistake Count */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Question #
                  </label>
                  <input
                    type="text"
                    value={questionNumInput}
                    onChange={(e) => setQuestionNumInput(e.target.value)}
                    placeholder="e.g. 12"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    My Answer
                  </label>
                  <input
                    type="text"
                    value={userAnswerInput}
                    onChange={(e) => setUserAnswerInput(e.target.value)}
                    placeholder="e.g. B"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Correct Answer
                  </label>
                  <input
                    type="text"
                    value={correctAnswerInput}
                    onChange={(e) => setCorrectAnswerInput(e.target.value)}
                    placeholder="e.g. C"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Mistakes Count
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={mistakeCountInput}
                    onChange={(e) => setMistakeCountInput(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-rose-400 focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              {/* Error Category & Difficulty */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Error Category (Xato Sababi Turdoshligi)
                  </label>
                  <select
                    value={errorCategoryInput}
                    onChange={(e) => setErrorCategoryInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-amber-300 focus:outline-none focus:border-amber-500"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {errorCategoryInput === 'Other' && (
                    <input
                      type="text"
                      value={otherCategoryInput}
                      onChange={(e) => setOtherCategoryInput(e.target.value)}
                      placeholder="Specify custom error reason..."
                      className="w-full mt-2 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-xs font-bold text-white focus:outline-none focus:border-rose-500"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Difficulty Level (Qiyinchilik)
                  </label>
                  <select
                    value={difficultyInput}
                    onChange={(e) => setDifficultyInput(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-rose-500"
                  >
                    <option value="Easy">🟢 Easy</option>
                    <option value="Medium">🟡 Medium</option>
                    <option value="Hard">🔴 Hard</option>
                  </select>
                </div>
              </div>

              {/* Reason Description Area */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Reason / What went wrong? (Xato Sababini Aniq Izohlang)
                </label>
                <textarea
                  rows={3}
                  value={reasonInput}
                  onChange={(e) => setReasonInput(e.target.value)}
                  placeholder="e.g. Vocabulary va distractorlarni ajrata olmadim..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-2xl p-3.5 text-sm font-medium text-white placeholder-slate-500 focus:outline-none focus:border-rose-500"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 text-white font-black text-sm shadow-lg shadow-rose-600/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer"
              >
                {isSaving ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>GROQ AI Tahlil Qilmoqda va Saqlamoqda...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Save / Analyze Mistake (Xatoni Saqlash & Tahlil)</span>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Section 2: Mistakes List Header & Filter */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-3xl">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-rose-400" />
              <span>❌ {language === 'uz' ? "Xatolarim Ro'yxati" : "Logged Mistakes List"}</span>
            </h3>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 text-xs font-bold">
              {['all', 'Reading', 'Listening', 'Writing', 'Speaking', 'Grammar', 'Vocabulary'].map((s) => (
                <button
                  key={s}
                  onClick={() => setFilterSkill(s)}
                  className={`px-3 py-1.5 rounded-xl uppercase transition-all ${
                    filterSkill === s
                      ? 'bg-rose-600 text-white font-extrabold shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Mistakes Cards Grid / List */}
          {filteredMistakes.length === 0 ? (
            <div className="p-12 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h4 className="text-xl font-extrabold text-white">
                {language === 'uz' ? "Hozircha xatolar yo'q!" : "No logged mistakes found!"}
              </h4>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                {language === 'uz' ? "Yuqoridagi shakl orqali yangi xatoni saqlang va GROQ AI tahlilini ko'ring." : "Log a mistake above to see AI diagnostics."}
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredMistakes.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4"
                >
                  {/* Card Top Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-black uppercase">
                        {item.skill} • {item.part}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold">
                        Mavzu: {item.topic}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        item.difficulty === 'Hard' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}>
                        {item.difficulty}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
                      <span>Sana: <strong className="text-white">{item.date}</strong></span>
                      <span>Day: <strong className="text-indigo-400">{item.day}</strong></span>
                      <span className="px-2.5 py-1 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 font-black">
                        Mistakes: {item.mistakeCount}
                      </span>
                    </div>
                  </div>

                  {/* Main Reason & Answers */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                      <span className="text-[11px] font-black uppercase tracking-wider text-rose-400 block">
                        Xato Sababi Category: {item.errorCategory}
                      </span>
                      <p className="text-sm font-bold text-white">{item.reason}</p>
                      {item.questionNumber && (
                        <p className="text-xs text-slate-400 mt-1">
                          Savol: #{item.questionNumber} • Sizning javob: <span className="text-rose-400 font-bold">{item.userAnswer}</span> • To'g'ri javob: <span className="text-emerald-400 font-bold">{item.correctAnswer}</span>
                        </p>
                      )}
                    </div>

                    {/* Practice Status & Action */}
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-400 uppercase">Holat (Status):</span>
                        <span className={`px-3 py-1 rounded-xl text-xs font-black border ${
                          item.status === 'Fixed ✅' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                        }`}>
                          {item.status || 'Open 🔴'}
                        </span>
                      </div>

                      <div className="flex items-center justify-end gap-2">
                        {item.status !== 'Fixed ✅' && (
                          <button
                            onClick={() => resolveMistakeEntry(item.id)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Fixed deb belgilash</span>
                          </button>
                        )}

                        <button
                          onClick={() => handleStartPractice(item)}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/20 cursor-pointer"
                        >
                          <Repeat className="w-3.5 h-3.5" />
                          <span>🔁 Practice Again (Qayta Ishlash)</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* GROQ AI Analysis Accordion / Display */}
                  {item.aiAnalysis && (
                    <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-3 text-xs">
                      <div className="flex items-center gap-2 font-black text-indigo-300">
                        <Bot className="w-4 h-4 text-indigo-400" />
                        <span>GROQ AI Diagnostic Breakdown:</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-300">
                        <div className="p-3 rounded-xl bg-slate-950/80 border border-indigo-500/20">
                          <strong className="text-rose-400 block mb-0.5">What Went Wrong?</strong>
                          <p>{item.aiAnalysis.whatWentWrongUz}</p>
                        </div>

                        <div className="p-3 rounded-xl bg-slate-950/80 border border-indigo-500/20">
                          <strong className="text-amber-400 block mb-0.5">Why Did It Happen?</strong>
                          <p>{item.aiAnalysis.whyItHappenedUz}</p>
                        </div>

                        <div className="p-3 rounded-xl bg-slate-950/80 border border-indigo-500/20">
                          <strong className="text-emerald-400 block mb-0.5">How To Avoid It?</strong>
                          <p>{item.aiAnalysis.howToAvoidUz}</p>
                        </div>

                        <div className="p-3 rounded-xl bg-slate-950/80 border border-indigo-500/20">
                          <strong className="text-purple-400 block mb-0.5">Recommended Practice</strong>
                          <p>{item.aiAnalysis.recommendedExerciseUz}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Practice History List */}
                  {item.practiceHistory && item.practiceHistory.length > 0 && (
                    <div className="border-t border-slate-800 pt-3">
                      <p className="text-[11px] font-bold uppercase text-slate-400 mb-2">Qayta Ishlash Tarixi (Practice Attempts History):</p>
                      <div className="space-y-1.5">
                        {item.practiceHistory.map((att, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono">
                            <span className="text-slate-400">Practice {item.practiceHistory!.length - idx} ({att.date})</span>
                            <span className="text-indigo-300 font-bold">Natija: {att.scorePct}%</span>
                            <span className={att.status === 'Fixed ✅' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                              {att.status} (Qolgan xato: {att.mistakesRemaining})
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </motion.div>
              ))}
            </div>
          )}

        </div>
      )}

      {/* TAB 2: MISTAKE ANALYTICS & AI DIAGNOSTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          
          {/* MOST DIFFICULT PARTS BREAKDOWN (REAL STATE & DATA) */}
          <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl space-y-6">
            <h3 className="text-lg font-black text-white flex items-center gap-2 border-b border-slate-800 pb-4">
              <AlertTriangle className="w-5 h-5 text-rose-400" />
              <span>⚠️ Eng Qiyin Partlar Analitikasi (Most Difficult Parts Breakdown)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'Reading', parts: skillPartBreakdown.readingParts || {} },
                { name: 'Listening', parts: skillPartBreakdown.listeningParts || {} },
                { name: 'Writing', parts: skillPartBreakdown.writingParts || {} },
                { name: 'Speaking', parts: skillPartBreakdown.speakingParts || {} }
              ].map(sec => (
                <div key={sec.name} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                    <span className="font-extrabold text-sm text-indigo-300">{sec.name} Section Parts</span>
                    <span className="text-xs text-slate-400 font-bold">Difficulty Log</span>
                  </div>

                  {Object.keys(sec.parts).length === 0 ? (
                    <p className="text-xs text-slate-400 py-2">Hali ma'lumot yo'q. Kunlik missiyalarda baholang.</p>
                  ) : (
                    <div className="space-y-2">
                      {Object.entries(sec.parts).map(([pId, stats]: [string, any]) => (
                        <div key={pId} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                          <span className="font-black text-white uppercase">{pId}</span>
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-bold">
                              Easy: {stats.easyCount}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 font-bold">
                              Med: {stats.mediumCount}
                            </span>
                            <span className={`px-2 py-0.5 rounded-md font-extrabold ${stats.hardCount > 0 ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' : 'bg-slate-800 text-slate-400'}`}>
                              Hard: {stats.hardCount}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Top Categories Grid */}
          <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl space-y-6">
            <h3 className="text-lg font-black text-white flex items-center gap-2 border-b border-slate-800 pb-4">
              <PieChart className="w-5 h-5 text-rose-400" />
              <span>🔴 Eng ko'p xato qilinayotgan mavzular va sabablar</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(categoryCounts).length === 0 ? (
                <p className="text-xs text-slate-400 col-span-full py-4 text-center">Hozircha xatolar yo'q.</p>
              ) : (
                Object.entries(categoryCounts)
                  .sort((a, b) => b[1] - a[1])
                  .map(([cat, count]) => (
                    <div key={cat} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-white">{cat}</p>
                        <p className="text-xs text-slate-400">{Math.round((count / Math.max(1, totalMistakesCount)) * 100)}% ulush</p>
                      </div>
                      <span className="px-3 py-1.5 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 text-sm font-black">
                        {count} mistakes
                      </span>
                    </div>
                  ))
              )}
            </div>
          </div>

          {/* AI Comprehensive Analysis Box */}
          <div className="bg-gradient-to-r from-indigo-950/60 to-purple-950/60 border border-indigo-500/30 p-6 md:p-8 rounded-3xl space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-indigo-500/30 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600/30 flex items-center justify-center text-indigo-400">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-white">GROQ AI Mistake Analytics Conclusion</h3>
                  <p className="text-xs text-indigo-300">Intellektual xulosa va maslahatlar</p>
                </div>
              </div>

              <button
                onClick={handleLoadAiSummary}
                disabled={isLoadingSummary}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isLoadingSummary ? "Tahlil qilinmoqda..." : "Qayta Tahlil Qilish"}</span>
              </button>
            </div>

            {aiSummary ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-indigo-500/30">
                  <span className="text-xs font-extrabold uppercase text-rose-400 block mb-1">Eng Katta Muammo:</span>
                  <h4 className="text-xl font-black text-white">{aiSummary.topProblemCategoryUz} ({aiSummary.topProblemPercentage}%)</h4>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{aiSummary.summaryReportUz}</p>
                </div>

                <div>
                  <h5 className="text-xs font-bold uppercase text-indigo-300 mb-2">Tavsiya Etilayotgan Amaliy Qadamlar:</h5>
                  <div className="space-y-2">
                    {(aiSummary?.recommendationsUz || []).map((rec, i) => (
                      <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-indigo-300 text-center py-6">
                GROQ AI sizning barcha xatolaringizni tahlil qilib, strategik xulosa tayyorlamoqda.
              </p>
            )}
          </div>

        </div>
      )}

      {/* TAB 3: DAILY & WEEKLY MISTAKE REPORTS */}
      {activeTab === 'reports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Daily Mistake Report */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-400" />
                <span>Today's Mistake Report ({todayStr})</span>
              </h3>
              <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-bold text-xs border border-rose-500/30">
                Total: {todayTotal}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {Object.entries(skillCounts).map(([sk, cnt]) => {
                const todaySkCnt = todayMistakes.filter(m => m.skill === sk).reduce((a, b) => a + (b.mistakeCount || 1), 0);
                return (
                  <div key={sk} className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="font-bold text-white">{sk}</span>
                    <span className="font-mono text-slate-300">{todaySkCnt} mistakes</span>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-1">
              <span className="text-[11px] font-black uppercase text-amber-400 block">Today's Main Problem</span>
              <p className="text-base font-black text-white">{todayMainCategory}</p>
              <p className="text-xs text-slate-300">
                {todayTotal > 0 ? `Bugungi xatolarning ${todayMainCatPct}% qismi ${todayMainCategory} sababli yuzaga keldi.` : "Bugun xatolar kiritilmadi."}
              </p>
            </div>
          </div>

          {/* Weekly Mistake Report */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-400" />
                <span>Weekly Mistake Report (Shu Haftalik)</span>
              </h3>
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-bold text-xs border border-indigo-500/30">
                Shu hafta
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {Object.entries(skillCounts).map(([sk, cnt]) => (
                <div key={sk} className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="font-bold text-white">{sk}</span>
                  <div className="w-32 bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-full rounded-full" 
                      style={{ width: `${Math.min(100, (cnt / Math.max(1, totalMistakesCount)) * 100)}%` }}
                    />
                  </div>
                  <span className="font-mono text-indigo-300 font-bold">{cnt} mistakes</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-1">
              <span className="text-[11px] font-black uppercase text-indigo-300 block">GROQ AI Weekly Insight</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Haftalik tahlil natijasida Reading matching va Vocabulary xatolari ustida ko'proq takrorlash olib borilishi tavsiya etiladi.
              </p>
            </div>
          </div>

        </div>
      )}

      {/* INTERACTIVE PRACTICE MODAL (🔁 Practice Again) */}
      <AnimatePresence>
        {activePracticeMistake && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <Repeat className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-lg font-black text-white">
                    🔁 Interactive Practice: {activePracticeMistake.skill} ({activePracticeMistake.topic})
                  </h3>
                </div>
                <button
                  onClick={() => setActivePracticeMistake(null)}
                  className="text-slate-400 hover:text-white text-sm cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {isGeneratingPractice ? (
                <div className="py-12 text-center space-y-3">
                  <Sparkles className="w-10 h-10 text-indigo-400 animate-spin mx-auto" />
                  <p className="text-sm font-bold text-white">GROQ AI moslashtirilgan mashq tayyorlamoqda...</p>
                  <p className="text-xs text-slate-400">Sizning xato sababingiz ({activePracticeMistake.errorCategory}) inobatga olinmoqda.</p>
                </div>
              ) : practiceExercise ? (
                <div className="space-y-6">
                  
                  {/* Context / Instructions */}
                  <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-2">
                    <p className="text-sm font-bold text-indigo-300">{practiceExercise.titleUz}</p>
                    <p className="text-xs text-slate-300">{practiceExercise.instructionsUz}</p>
                    {practiceExercise.passageOrContext && (
                      <div className="mt-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 italic font-serif">
                        "{practiceExercise.passageOrContext}"
                      </div>
                    )}
                  </div>

                  {/* Questions List */}
                  <div className="space-y-5">
                    {(practiceExercise?.questions || []).map((q, idx) => (
                      <div key={q.id || idx} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                        <p className="text-sm font-bold text-white">
                          {idx + 1}. {q.question}
                        </p>

                        {/* Options */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {(q.options || ['True', 'False']).map((opt) => (
                            <button
                              key={opt}
                              onClick={() => setUserPracticeAnswers(prev => ({ ...prev, [q.id]: opt }))}
                              className={`p-3 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                                userPracticeAnswers[q.id] === opt
                                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>

                        {/* Explanation after result */}
                        {practiceResult && (
                          <div className={`p-3 rounded-xl text-xs space-y-1 ${
                            userPracticeAnswers[q.id] === q.correctAnswer ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300' : 'bg-rose-500/10 border border-rose-500/20 text-rose-300'
                          }`}>
                            <span className="font-bold">To'g'ri javob: {q.correctAnswer}</span>
                            <p>{q.explanationUz}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Result display */}
                  {practiceResult && (
                    <div className={`p-4 rounded-2xl border text-center space-y-2 ${
                      practiceResult.mistakesRemaining === 0 ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    }`}>
                      <h4 className="text-lg font-black">{practiceResult.status}</h4>
                      <p className="text-xs">
                        Natija: {practiceResult.scorePct}% • Qolgan xatolar: {practiceResult.mistakesRemaining}
                      </p>
                    </div>
                  )}

                  {/* Submit / Close Button */}
                  <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                    <button
                      onClick={() => setActivePracticeMistake(null)}
                      className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 cursor-pointer"
                    >
                      {language === 'uz' ? "Yopish" : "Close"}
                    </button>

                    {!practiceResult && (
                      <button
                        onClick={handleSubmitPractice}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-extrabold shadow-lg shadow-emerald-600/20 hover:opacity-90 cursor-pointer"
                      >
                        {language === 'uz' ? "Javoblarni Tekshirish" : "Submit & Check"}
                      </button>
                    )}
                  </div>

                </div>
              ) : null}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
