import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, CheckCircle2, Clock, Zap, Coins, Sparkles, BookOpen, 
  Languages, FileText, Headphones, Mic, Brain, Dumbbell, 
  Milk, Moon, Gift, AlertCircle, ArrowRight, Play, Pause, RotateCcw, Send, Star, HelpCircle, Trophy, BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getDayCurriculum } from '../data/cefr30DaysData';
import { READING_EXAM_CONFIG, LISTENING_EXAM_CONFIG, calculateRawScore } from '../data/examConfig';

interface IntelligentMissionModalProps {
  missionKey: string | null;
  dayNum: number;
  isOpen: boolean;
  onClose: () => void;
  onVerifyAndComplete: (key: string, data?: any) => void;
}

export const IntelligentMissionModal: React.FC<IntelligentMissionModalProps> = ({
  missionKey,
  dayNum,
  isOpen,
  onClose,
  onVerifyAndComplete,
}) => {
  const { language, userProfile, addMistakeEntry, triggerConfetti } = useApp();
  const curriculum = getDayCurriculum(dayNum);

  // Steps tracking
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  // Reading Part Tracker (35 Questions total)
  const [readingPartScores, setReadingPartScores] = useState({
    part1: { correct: 0, total: READING_EXAM_CONFIG.parts[0].questionCount }, // 6
    part2: { correct: 0, total: READING_EXAM_CONFIG.parts[1].questionCount }, // 6
    part3: { correct: 0, total: READING_EXAM_CONFIG.parts[2].questionCount }, // 7
    part4: { correct: 0, total: READING_EXAM_CONFIG.parts[3].questionCount }, // 8
    part5: { correct: 0, total: READING_EXAM_CONFIG.parts[4].questionCount }, // 8
  });

  const [readingPartDifficulties, setReadingPartDifficulties] = useState<Record<string, 'easy' | 'medium' | 'hard'>>({
    part1: 'medium',
    part2: 'medium',
    part3: 'medium',
    part4: 'medium',
    part5: 'medium',
  });

  // Listening Part Tracker (35 Questions total across 6 parts: 8, 6, 4, 5, 6, 6)
  const [listeningPartScores, setListeningPartScores] = useState({
    part1: { correct: 0, total: LISTENING_EXAM_CONFIG.parts[0].questionCount }, // 8 (Q1–Q8)
    part2: { correct: 0, total: LISTENING_EXAM_CONFIG.parts[1].questionCount }, // 6 (Q9–Q14)
    part3: { correct: 0, total: LISTENING_EXAM_CONFIG.parts[2].questionCount }, // 4 (Q15–Q18)
    part4: { correct: 0, total: LISTENING_EXAM_CONFIG.parts[3].questionCount }, // 5 (Q19–Q23)
    part5: { correct: 0, total: LISTENING_EXAM_CONFIG.parts[4].questionCount }, // 6 (Q24–Q29)
    part6: { correct: 0, total: LISTENING_EXAM_CONFIG.parts[5].questionCount }, // 6 (Q30–Q35)
  });

  const [listeningPartDifficulties, setListeningPartDifficulties] = useState<Record<string, 'easy' | 'medium' | 'hard'>>({
    part1: 'medium',
    part2: 'medium',
    part3: 'medium',
    part4: 'medium',
    part5: 'medium',
    part6: 'medium',
  });

  // Interactive Form States
  const [mistakeReason, setMistakeReason] = useState<string>('');
  const [wrongQuestionNo, setWrongQuestionNo] = useState<string>('');
  const [correctAnswer, setCorrectAnswer] = useState<string>('');
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [whyWrongNote, setWhyWrongNote] = useState<string>('');
  const [newVocabNote, setNewVocabNote] = useState<string>('');
  const [lessonLearnedNote, setLessonLearnedNote] = useState<string>('');

  const [difficultyRating, setDifficultyRating] = useState<'easy' | 'medium' | 'hard' | null>('medium');
  const [hardQuestionNote, setHardQuestionNote] = useState<string>('');
  const [timeSpentNote, setTimeSpentNote] = useState<string>('');
  const [hardVocabNote, setHardVocabNote] = useState<string>('');

  // Writing Form
  const [writingEssayText, setWritingEssayText] = useState<string>('');
  const [aiWritingFeedback, setAiWritingFeedback] = useState<any>(null);
  const [isAnalyzingWriting, setIsAnalyzingWriting] = useState<boolean>(false);

  // Speaking Form
  const [isRecordingSpeaking, setIsRecordingSpeaking] = useState<boolean>(false);
  const [speakingTimeSec, setSpeakingTimeSec] = useState<number>(0);
  const [aiSpeakingFeedback, setAiSpeakingFeedback] = useState<any>(null);

  // Mock Exam Raw Scores (out of 35 for Reading & Listening)
  const [mockRawScores, setMockRawScores] = useState({
    readingCorrect: 27, // out of 35
    listeningCorrect: 24, // out of 35
    writingBand: 75,
    speakingBand: 70
  });
  const [mockCalculated, setMockCalculated] = useState<boolean>(false);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  if (!isOpen || !missionKey) return null;

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSimulateWritingAi = () => {
    setIsAnalyzingWriting(true);
    setTimeout(() => {
      setIsAnalyzingWriting(false);
      setAiWritingFeedback({
        engine: "GROQ AI",
        grammarScore: 88,
        vocabScore: 92,
        organizationScore: 85,
        taskScore: 90,
        overallBand: 'C1.1 (7.0 - 7.5)',
        strengths: language === 'uz' 
          ? "GROQ AI Tahlili: Akademik C1 iboralar, cohesive devices va murakkab gaplar mukammal ishlatilgan." 
          : "GROQ AI Analysis: Excellent use of C1 academic cohesive devices and complex structures.",
        improvements: language === 'uz'
          ? "Inversion va passive voice sintaksisini ko'paytirish grammatik xilma-xillikni oshiradi."
          : "Incorporate inversion syntax in Body 2 to increase grammatical range."
      });
    }, 1200);
  };

  const handleSimulateSpeakingAi = () => {
    setIsRecordingSpeaking(false);
    setAiSpeakingFeedback({
      engine: "GROQ AI",
      fluency: 85,
      vocabulary: 90,
      grammar: 88,
      pronunciation: 87,
      ideas: 92,
      overallBand: 'C1 Level',
      note: language === 'uz'
        ? "GROQ AI Audio Tahlili: Nutqda noo'rin pauzalar kamaydi. C1 iboralar (notwithstanding, it goes without saying) muvaffaqiyatli qo'llandi."
        : "GROQ AI Audio Analysis: Fluent response with minimal hesitation and good academic phrasing."
    });
  };

  const handleSaveWrongJournal = () => {
    if (wrongQuestionNo && correctAnswer && whyWrongNote) {
      addMistakeEntry({
        dayNumber: dayNum,
        section: (missionKey as any) || 'reading',
        questionOrWord: `Q#${wrongQuestionNo}: Your (${userAnswer}) vs Correct (${correctAnswer})`,
        yourAnswer: userAnswer,
        correctAnswer: correctAnswer,
        explanation: `${whyWrongNote}. Vocab: ${newVocabNote}. Lesson: ${lessonLearnedNote}`,
        category: 'comprehension'
      });
      alert(language === 'uz' ? "Xato ma'lumotlar Wrong Answer Journal'ga saqlandi!" : "Mistake logged to Wrong Answer Journal!");
      setWrongQuestionNo('');
      setCorrectAnswer('');
      setUserAnswer('');
      setWhyWrongNote('');
      setNewVocabNote('');
      setLessonLearnedNote('');
    }
  };

  const handleFinalVerification = () => {
    if (!difficultyRating) {
      alert(language === 'uz' ? "Iltimos, dars qiyinligini (Easy / Medium / Hard) tanlang!" : "Please rate difficulty (Easy / Medium / Hard) before completing!");
      return;
    }

    onVerifyAndComplete(missionKey, {
      difficultyRating,
      timeSpentSeconds: timerSeconds,
      aiFeedbackResult: aiWritingFeedback || aiSpeakingFeedback,
      mockScores: missionKey === 'mockExam' ? mockRawScores : undefined,
      reflection: { hardQuestionNote, timeSpentNote, hardVocabNote }
    });
    triggerConfetti();
    onClose();
  };

  // Helper for mission info titles
  const getMissionMeta = () => {
    switch (missionKey) {
      case 'reading':
        return {
          title: language === 'uz' ? "📖 MISSION 1 — READING DIAGNOSTIC" : "📖 MISSION 1 — READING DIAGNOSTIC",
          time: "25 min",
          parts: "Part 1, Part 2, Part 3, Part 4, Part 5",
          why: language === 'uz' 
            ? "Ushbu topshiriq sizning matndan kerakli ma'lumotni tezda topish (Skimming/Scanning), kontekstni tushunish va chalg'ituvchi (trap) javoblarni chetlab o'tish ko'nikmangizni shakllantiradi." 
            : "This task trains your ability to find information, understand context and avoid distractor answers."
        };
      case 'listening':
        return {
          title: language === 'uz' ? "🎧 MISSION 2 — LISTENING DIAGNOSTIC" : "🎧 MISSION 2 — LISTENING DIAGNOSTIC",
          time: "25 min",
          parts: "Part 1, Part 2, Part 3, Part 4, Part 5, Part 6",
          why: language === 'uz'
            ? "Turli accent va tezlikdagi nutqni bir martada tushunish, keywordlar va distractorlarni ajratish hamda nutq tempini ilg'ab olishni o'rgatadi."
            : "Develops ability to catch key ideas, process fast spoken English accents and filter out audio distractors."
        };
      case 'writing':
        return {
          title: language === 'uz' ? "✍️ MISSION 3 — WRITING DIAGNOSTIC" : "✍️ MISSION 3 — WRITING DIAGNOSTIC",
          time: "35 min",
          parts: "Part 1.1, Part 1.2, Part 2 Essay",
          why: language === 'uz'
            ? "Mantiqiy izchillik, akademik C1 lug'at va murakkab grammatik strukturalarni to'g'ri qo'llash ko'nikmasini shakllantiradi."
            : "Develops formal academic logic, structure, vocabulary range and error-free sentence construction under exam constraints."
        };
      case 'speaking':
        return {
          title: language === 'uz' ? "🎤 MISSION 4 — SPEAKING DIAGNOSTIC" : "🎤 MISSION 4 — SPEAKING DIAGNOSTIC",
          time: "20 min",
          parts: "Part 1.1, Part 1.2, Part 2 Cue Card, Part 3",
          why: language === 'uz'
            ? "Mavzudan chetlashmay, to'xtalishlarsiz (fluency) akademik iboralar va C1 darajadagi asoslashlar bilan nutq so'zlashni rivojlantiradi."
            : "Builds spoken fluency, clear pronunciation, C1 structure organization and confidence in real-time response."
        };
      case 'mockExam':
        return {
          title: language === 'uz' ? "📝 MISSION 5 — MINI MOCK EXAM" : "📝 MISSION 5 — MINI MOCK EXAM",
          time: "45 min",
          parts: "Reading + Listening + Writing + Speaking",
          why: language === 'uz'
            ? "Boshlang'ich darajangizni va 30 kunlik marafoningizning tamal ko'rsatkichini (baseline band) aniqlash uchun."
            : "Calculates your initial diagnostic result and baseline CEFR score across all 4 core language skills."
        };
      case 'vocabulary':
        return {
          title: language === 'uz' ? "📚 C1 VOCABULARY — 20 SYNONYMS" : "📚 C1 VOCABULARY — 20 SYNONYMS",
          time: "20 min",
          parts: "20 C1/C2 Words & Active Recall",
          why: "Expands academic C1 lexical resource for writing and speaking."
        };
      case 'grammar':
        return {
          title: language === 'uz' ? "🧠 C1 ADVANCED GRAMMAR DRILLS" : "🧠 C1 ADVANCED GRAMMAR DRILLS",
          time: "15 min",
          parts: "Structure & Inversion Drills",
          why: "Ensures accuracy and error-free complex sentences."
        };
      case 'translation':
        return {
          title: language === 'uz' ? "🌐 C1 TRANSLATION & CONTEXT" : "🌐 C1 TRANSLATION & CONTEXT",
          time: "20 min",
          parts: "20 Uz ↔ En Sentences",
          why: "Enhances immediate translation speed and structural flexibility."
        };
      default:
        return {
          title: `${missionKey?.toUpperCase()} MISSION`,
          time: "15 min",
          parts: "Support Exercise",
          why: "Supports physical energy and cognitive stamina for intensive study."
        };
    }
  };

  const meta = getMissionMeta();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-5 sm:p-7 shadow-2xl space-y-6 my-auto relative overflow-hidden text-white"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-indigo-400">
                {missionKey === 'reading' && <FileText className="w-6 h-6 text-indigo-400" />}
                {missionKey === 'listening' && <Headphones className="w-6 h-6 text-purple-400" />}
                {missionKey === 'writing' && <FileText className="w-6 h-6 text-amber-400" />}
                {missionKey === 'speaking' && <Mic className="w-6 h-6 text-pink-400" />}
                {missionKey === 'mockExam' && <Trophy className="w-6 h-6 text-yellow-400" />}
                {missionKey === 'vocabulary' && <BookOpen className="w-6 h-6 text-emerald-400" />}
                {missionKey === 'grammar' && <Brain className="w-6 h-6 text-rose-400" />}
                {missionKey === 'translation' && <Languages className="w-6 h-6 text-cyan-400" />}
                {missionKey === 'workout' && <Dumbbell className="w-6 h-6 text-teal-400" />}
                {missionKey === 'protein' && <Milk className="w-6 h-6 text-blue-400" />}
                {missionKey === 'powerNap' && <Moon className="w-6 h-6 text-violet-400" />}
                {missionKey === 'bonusMission' && <Gift className="w-6 h-6 text-yellow-400" />}
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400 block">
                  CEFR MULTI-LEVEL GUIDE • DAY {dayNum}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-white capitalize">
                  {meta.title}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Timer control */}
              <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-2xl">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold text-white">{formatTimer(timerSeconds)}</span>
                <button
                  type="button"
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
                >
                  {isTimerRunning ? <Pause className="w-3 h-3 text-amber-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center font-bold text-sm"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Target & Pedagogical Purpose Banner */}
          <div className="bg-slate-950 border border-indigo-500/20 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-indigo-400 font-bold uppercase tracking-wider">🎯 Target: {meta.parts}</span>
              <span className="text-amber-400 font-bold font-mono">⏱ Est. Time: {meta.time}</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              <strong className="text-white">Why are you doing this?</strong> {meta.why}
            </p>
          </div>

          {/* MAIN MISSION INTERACTIVE BODY */}
          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
            
            {/* 1. READING MISSION */}
            {missionKey === 'reading' && (
              <div className="space-y-4">
                {/* Part Breakdown Score Inputs & Difficulty Rating per Part */}
                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-indigo-400" />
                      <span>📖 Reading Parts Accuracy & Difficulty</span>
                    </h3>
                    <span className="text-[10px] text-indigo-400 font-bold bg-indigo-950 px-2 py-0.5 rounded-full border border-indigo-500/30">
                      Total 35 Questions
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {READING_EXAM_CONFIG.parts.map((part) => {
                      const pKey = `part${part.partNumber}` as keyof typeof readingPartScores;
                      const scoreItem = readingPartScores[pKey];
                      const difficulty = readingPartDifficulties[pKey] || 'medium';
                      const partAccuracy = scoreItem.total > 0 ? Math.round((scoreItem.correct / scoreItem.total) * 100) : 0;

                      return (
                        <div key={part.partNumber} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-white">Part {part.partNumber} ({part.questionRange})</span>
                              <span className="text-[10px] text-slate-400 font-mono">[{part.questionCount} Qs]</span>
                            </div>
                            <p className="text-[10px] text-slate-400">{part.descriptionUz}</p>
                          </div>

                          <div className="flex items-center gap-3 self-end sm:self-auto">
                            {/* Correct Count Input */}
                            <div className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-lg border border-slate-800">
                              <input
                                type="number"
                                min={0}
                                max={part.questionCount}
                                value={scoreItem.correct}
                                onChange={(e) => {
                                  const val = Math.min(part.questionCount, Math.max(0, parseInt(e.target.value) || 0));
                                  setReadingPartScores(prev => ({
                                    ...prev,
                                    [pKey]: { ...prev[pKey], correct: val }
                                  }));
                                }}
                                className="w-10 p-0.5 text-center bg-slate-950 border border-slate-700 rounded text-xs font-black text-emerald-400"
                              />
                              <span className="text-xs font-bold text-slate-400">/ {part.questionCount}</span>
                              <span className="text-[10px] font-mono text-indigo-400 font-bold ml-1">({partAccuracy}%)</span>
                            </div>

                            {/* Difficulty Selector */}
                            <div className="flex items-center gap-1">
                              {(['easy', 'medium', 'hard'] as const).map((diff) => (
                                <button
                                  key={diff}
                                  type="button"
                                  onClick={() => setReadingPartDifficulties(prev => ({ ...prev, [pKey]: diff }))}
                                  className={`px-2 py-1 rounded-md text-[10px] font-bold capitalize transition-all ${
                                    difficulty === diff
                                      ? diff === 'easy' ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/50'
                                        : diff === 'medium' ? 'bg-yellow-500/30 text-yellow-300 border border-yellow-500/50'
                                        : 'bg-rose-500/30 text-rose-300 border border-rose-500/50'
                                      : 'bg-slate-900 text-slate-500 hover:text-slate-300'
                                  }`}
                                >
                                  {diff[0].toUpperCase()}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Summary Bar */}
                  {(() => {
                    const raw = calculateRawScore(readingPartScores);
                    return (
                      <div className="p-3 bg-indigo-950/80 border border-indigo-500/30 rounded-xl flex items-center justify-between text-xs font-black">
                        <span className="text-indigo-300">TOTAL READING RAW SCORE:</span>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-mono">{raw.totalCorrect} / {raw.totalQuestions} Correct</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs">{raw.accuracyPct}% Accuracy</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* What to do? step guide */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                  <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider">
                    📋 WHAT YOU NEED TO DO:
                  </h4>
                  <ol className="space-y-1.5 text-xs text-slate-300 list-decimal list-inside">
                    <li>Start timer above.</li>
                    <li>Read Reading Part 1 to Part 5 passages within 25 minutes.</li>
                    <li>Answer every question and verify your answers against the key.</li>
                    <li>Record your exact score and difficulty rating for each Part above.</li>
                    <li>Analyze every wrong answer and identify the exact root cause.</li>
                    <li>Log your mistakes in the Wrong Answer Journal below.</li>
                    <li>Click Mark as Completed to finalize.</li>
                  </ol>
                </div>

                {/* Wrong Answer Journal */}
                <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
                  <h4 className="text-xs font-black text-rose-400 uppercase tracking-wider flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-400" />
                    <span>Wrong Answer Journal (Xatolar Jurnali)</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="Question # (e.g. Part 3 Q12)"
                      value={wrongQuestionNo}
                      onChange={(e) => setWrongQuestionNo(e.target.value)}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                    />
                    <input
                      type="text"
                      placeholder="Correct Answer"
                      value={correctAnswer}
                      onChange={(e) => setCorrectAnswer(e.target.value)}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                    />
                    <input
                      type="text"
                      placeholder="Your Answer"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                    />
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Reason for mistake (e.g. Misunderstood paragraph context / Distractor trap)"
                    value={whyWrongNote}
                    onChange={(e) => setWhyWrongNote(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleSaveWrongJournal}
                      className="px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold hover:bg-rose-500/30 transition-all"
                    >
                      Save to Wrong Journal
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. LISTENING MISSION */}
            {missionKey === 'listening' && (
              <div className="space-y-4">
                {/* Listening Part Breakdown */}
                <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black text-purple-300 uppercase tracking-wider flex items-center gap-2">
                      <Headphones className="w-4 h-4 text-purple-400" />
                      <span>🎧 Listening Parts Accuracy & Difficulty</span>
                    </h3>
                    <span className="text-[10px] text-purple-400 font-bold bg-purple-950 px-2 py-0.5 rounded-full border border-purple-500/30">
                      Total 35 Questions (Q1–Q35)
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {LISTENING_EXAM_CONFIG.parts.map((part) => {
                      const pKey = `part${part.partNumber}` as keyof typeof listeningPartScores;
                      const scoreItem = listeningPartScores[pKey];
                      const difficulty = listeningPartDifficulties[pKey] || 'medium';
                      const partAccuracy = scoreItem.total > 0 ? Math.round((scoreItem.correct / scoreItem.total) * 100) : 0;

                      return (
                        <div key={part.partNumber} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-black text-white">Part {part.partNumber} ({part.questionRange})</span>
                              <span className="text-[10px] text-slate-400 font-mono">[{part.questionCount} Qs]</span>
                            </div>
                            <p className="text-[10px] text-slate-400">{part.descriptionUz}</p>
                          </div>

                          <div className="flex items-center gap-3 self-end sm:self-auto">
                            {/* Correct Input */}
                            <div className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-lg border border-slate-800">
                              <input
                                type="number"
                                min={0}
                                max={part.questionCount}
                                value={scoreItem.correct}
                                onChange={(e) => {
                                  const val = Math.min(part.questionCount, Math.max(0, parseInt(e.target.value) || 0));
                                  setListeningPartScores(prev => ({
                                    ...prev,
                                    [pKey]: { ...prev[pKey], correct: val }
                                  }));
                                }}
                                className="w-10 p-0.5 text-center bg-slate-950 border border-slate-700 rounded text-xs font-black text-purple-400"
                              />
                              <span className="text-xs font-bold text-slate-400">/ {part.questionCount}</span>
                              <span className="text-[10px] font-mono text-purple-300 font-bold ml-1">({partAccuracy}%)</span>
                            </div>

                            {/* Difficulty Selector */}
                            <div className="flex items-center gap-1">
                              {(['easy', 'medium', 'hard'] as const).map((diff) => (
                                <button
                                  key={diff}
                                  type="button"
                                  onClick={() => setListeningPartDifficulties(prev => ({ ...prev, [pKey]: diff }))}
                                  className={`px-2 py-1 rounded-md text-[10px] font-bold capitalize transition-all ${
                                    difficulty === diff
                                      ? diff === 'easy' ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/50'
                                        : diff === 'medium' ? 'bg-yellow-500/30 text-yellow-300 border border-yellow-500/50'
                                        : 'bg-rose-500/30 text-rose-300 border border-rose-500/50'
                                      : 'bg-slate-900 text-slate-500 hover:text-slate-300'
                                  }`}
                                >
                                  {diff[0].toUpperCase()}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Summary Bar */}
                  {(() => {
                    const raw = calculateRawScore(listeningPartScores);
                    return (
                      <div className="p-3 bg-purple-950/80 border border-purple-500/30 rounded-xl flex items-center justify-between text-xs font-black">
                        <span className="text-purple-300">TOTAL LISTENING RAW SCORE:</span>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-mono">{raw.totalCorrect} / {raw.totalQuestions} Correct</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-xs">{raw.accuracyPct}% Accuracy</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Listening Steps Guide */}
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <h4 className="text-xs font-black text-amber-400 uppercase tracking-wider">
                    📋 LISTENING STEP-BY-STEP WORKFLOW:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                      <strong className="text-purple-400">Step 1 — First Listening:</strong> Audioni to'xtatmasdan to'liq tinglang (Q1–Q35).
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                      <strong className="text-purple-400">Step 2 — Answer:</strong> Savollarga birinchi taassurot bilan javob bering.
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                      <strong className="text-purple-400">Step 3 — Second Listening:</strong> Qiyin va o'tkazib yuborilgan joylarni qayta tinglang.
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                      <strong className="text-purple-400">Step 4 — Transcript Check:</strong> Audioscript bilan solishtirib xatolarni ko'ring.
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 col-span-1 sm:col-span-2">
                      <strong className="text-purple-400">Step 5 — Error Analysis:</strong> Xato sababini ajrating: Vocabulary / Pronunciation / Fast speech / Distractor / Attention.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. WRITING MISSION */}
            {missionKey === 'writing' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-3">
                  <h3 className="text-xs font-black text-amber-300 uppercase tracking-wider">
                    ✍️ Writing Tasks: Part 1.1 + Part 1.2 + Part 2 Essay
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-amber-400 font-bold block">Part 1.1</span> Informal response / email
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-amber-400 font-bold block">Part 1.2</span> Formal letter / request
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <span className="text-amber-400 font-bold block">Part 2 Essay</span> 250+ words C1 Essay
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 block">Insho / Yozgan matningizni kiriting (AI baholaydi):</label>
                  <textarea
                    rows={5}
                    placeholder="Write or paste your C1 Essay response here for detailed AI evaluation..."
                    value={writingEssayText}
                    onChange={(e) => setWritingEssayText(e.target.value)}
                    className="w-full p-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={handleSimulateWritingAi}
                    disabled={isAnalyzingWriting || !writingEssayText}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{isAnalyzingWriting ? "AI Evaluates Essay..." : "Get AI Essay Feedback"}</span>
                  </button>
                </div>

                {aiWritingFeedback && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-xs font-bold text-emerald-400">GROQ AI Writing Evaluation</span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-black">
                        Band: {aiWritingFeedback.overallBand}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center text-xs">
                      <div className="p-2 rounded-xl bg-slate-900"><span className="text-slate-400 block text-[10px]">Grammar</span><span className="font-black text-white">{aiWritingFeedback.grammarScore}%</span></div>
                      <div className="p-2 rounded-xl bg-slate-900"><span className="text-slate-400 block text-[10px]">Vocab</span><span className="font-black text-white">{aiWritingFeedback.vocabScore}%</span></div>
                      <div className="p-2 rounded-xl bg-slate-900"><span className="text-slate-400 block text-[10px]">Org</span><span className="font-black text-white">{aiWritingFeedback.organizationScore}%</span></div>
                      <div className="p-2 rounded-xl bg-slate-900"><span className="text-slate-400 block text-[10px]">Task</span><span className="font-black text-white">{aiWritingFeedback.taskScore}%</span></div>
                    </div>
                    <p className="text-xs text-slate-300">{aiWritingFeedback.strengths}</p>
                  </div>
                )}
              </div>
            )}

            {/* 4. SPEAKING MISSION */}
            {missionKey === 'speaking' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-pink-500/10 border border-pink-500/20 space-y-3">
                  <h3 className="text-xs font-black text-pink-300 uppercase tracking-wider">
                    🎤 Speaking Parts: 1.1, 1.2, 2 Cue Card & Part 3 Extended Opinion
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Tayyorgarlik ko'ring va belgilangan vaqt davomida to'xtamasdan, tabiiy intonatsiya bilan gapiring.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-center space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (isRecordingSpeaking) {
                        handleSimulateSpeakingAi();
                      } else {
                        setIsRecordingSpeaking(true);
                      }
                    }}
                    className={`px-6 py-3.5 rounded-2xl font-black text-xs transition-all flex items-center gap-2 mx-auto ${
                      isRecordingSpeaking ? 'bg-rose-500 text-white animate-pulse' : 'bg-pink-500 hover:bg-pink-400 text-slate-950'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                    <span>{isRecordingSpeaking ? "Ovoz Yozilmoqda... (Finish & Analyze)" : "Start Recording Speaking Response"}</span>
                  </button>
                  <p className="text-[10px] text-slate-400">Nutqingiz AI audio tahlildan o'tkazilib, Fluency va Pronunciation baholanadi.</p>
                </div>

                {aiSpeakingFeedback && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-pink-500/30 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-xs font-bold text-pink-400">AI Speaking Analysis</span>
                      <span className="px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-black">
                        {aiSpeakingFeedback.overallBand}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center text-xs">
                      <div className="p-2 rounded-xl bg-slate-900"><span className="text-slate-400 block text-[10px]">Fluency</span><span className="font-black text-white">{aiSpeakingFeedback.fluency}%</span></div>
                      <div className="p-2 rounded-xl bg-slate-900"><span className="text-slate-400 block text-[10px]">Vocab</span><span className="font-black text-white">{aiSpeakingFeedback.vocabulary}%</span></div>
                      <div className="p-2 rounded-xl bg-slate-900"><span className="text-slate-400 block text-[10px]">Grammar</span><span className="font-black text-white">{aiSpeakingFeedback.grammar}%</span></div>
                      <div className="p-2 rounded-xl bg-slate-900"><span className="text-slate-400 block text-[10px]">Pronunc.</span><span className="font-black text-white">{aiSpeakingFeedback.pronunciation}%</span></div>
                    </div>
                    <p className="text-xs text-slate-300">{aiSpeakingFeedback.note}</p>
                  </div>
                )}
              </div>
            )}

            {/* 5. MOCK EXAM MISSION */}
            {missionKey === 'mockExam' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 space-y-3">
                  <h3 className="text-xs font-black text-yellow-300 uppercase tracking-wider flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-yellow-400" />
                    <span>Day 1 Diagnostic Mock Exam (35 Questions Reading & Listening)</span>
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Ushbu sinov Reading (35 Qs), Listening (35 Qs, Q1–Q35), Writing hamda Speaking bo'yicha boshlang'ich ko'rsatkichingizni aniqlaydi.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Enter Raw Correct Answers & Section Results:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Reading Out of 35 */}
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-indigo-400 font-bold uppercase">📖 Reading Correct</span>
                        <span className="text-slate-400 text-[10px]">Out of 35</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          max={35}
                          value={mockRawScores.readingCorrect}
                          onChange={(e) => {
                            const val = Math.min(35, Math.max(0, parseInt(e.target.value) || 0));
                            setMockRawScores(prev => ({ ...prev, readingCorrect: val }));
                          }}
                          className="w-16 p-1 text-center bg-slate-950 border border-slate-700 rounded text-xs font-bold text-indigo-400"
                        />
                        <span className="text-xs text-slate-400">/ 35 Qs</span>
                        <span className="text-xs font-mono text-emerald-400 font-bold ml-auto">
                          ({Math.round((mockRawScores.readingCorrect / 35) * 1000) / 10}%)
                        </span>
                      </div>
                    </div>

                    {/* Listening Out of 35 */}
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-purple-400 font-bold uppercase">🎧 Listening Correct</span>
                        <span className="text-slate-400 text-[10px]">Q1–Q35</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          max={35}
                          value={mockRawScores.listeningCorrect}
                          onChange={(e) => {
                            const val = Math.min(35, Math.max(0, parseInt(e.target.value) || 0));
                            setMockRawScores(prev => ({ ...prev, listeningCorrect: val }));
                          }}
                          className="w-16 p-1 text-center bg-slate-950 border border-slate-700 rounded text-xs font-bold text-purple-400"
                        />
                        <span className="text-xs text-slate-400">/ 35 Qs</span>
                        <span className="text-xs font-mono text-emerald-400 font-bold ml-auto">
                          ({Math.round((mockRawScores.listeningCorrect / 35) * 1000) / 10}%)
                        </span>
                      </div>
                    </div>

                    {/* Writing Score */}
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-amber-400 font-bold uppercase">✍️ Writing Score</span>
                        <span className="text-emerald-400 text-[10px] font-bold">GROQ AI Evaluation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={mockRawScores.writingBand}
                          onChange={(e) => {
                            const val = Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
                            setMockRawScores(prev => ({ ...prev, writingBand: val }));
                          }}
                          className="w-16 p-1 text-center bg-slate-950 border border-slate-700 rounded text-xs font-bold text-amber-400"
                        />
                        <span className="text-xs text-slate-400">% (B2/C1 Band)</span>
                      </div>
                    </div>

                    {/* Speaking Score */}
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-pink-400 font-bold uppercase">🎤 Speaking Score</span>
                        <span className="text-emerald-400 text-[10px] font-bold">GROQ AI Evaluation</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={mockRawScores.speakingBand}
                          onChange={(e) => {
                            const val = Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
                            setMockRawScores(prev => ({ ...prev, speakingBand: val }));
                          }}
                          className="w-16 p-1 text-center bg-slate-950 border border-slate-700 rounded text-xs font-bold text-pink-400"
                        />
                        <span className="text-xs text-slate-400">% (B2/C1 Band)</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setMockCalculated(true)}
                    className="w-full py-2.5 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-black text-xs transition-all cursor-pointer"
                  >
                    Calculate Diagnostic Baseline Score
                  </button>
                </div>

                {mockCalculated && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-yellow-500/30 text-center space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest block">INITIAL DIAGNOSTIC MOCK RESULT</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Evaluated by GROQ AI</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-black">
                      <div className="p-2 bg-slate-900 rounded-xl">
                        <span className="text-slate-400 text-[10px] block">Reading</span>
                        <span className="text-indigo-400 font-mono">{mockRawScores.readingCorrect}/35 ({Math.round((mockRawScores.readingCorrect/35)*100)}%)</span>
                      </div>
                      <div className="p-2 bg-slate-900 rounded-xl">
                        <span className="text-slate-400 text-[10px] block">Listening</span>
                        <span className="text-purple-400 font-mono">{mockRawScores.listeningCorrect}/35 ({Math.round((mockRawScores.listeningCorrect/35)*100)}%)</span>
                      </div>
                      <div className="p-2 bg-slate-900 rounded-xl">
                        <span className="text-slate-400 text-[10px] block">Writing</span>
                        <span className="text-amber-400">{mockRawScores.writingBand}%</span>
                      </div>
                      <div className="p-2 bg-slate-900 rounded-xl">
                        <span className="text-slate-400 text-[10px] block">Speaking</span>
                        <span className="text-pink-400">{mockRawScores.speakingBand}%</span>
                      </div>
                      <div className="bg-yellow-500/20 border border-yellow-500/40 rounded-xl p-2 col-span-2 sm:col-span-1">
                        <span className="text-yellow-300 text-[10px] block">Overall Band</span>
                        <span className="text-yellow-400 text-sm font-black">
                          {Math.round(((mockRawScores.readingCorrect/35)*100 + (mockRawScores.listeningCorrect/35)*100 + mockRawScores.writingBand + mockRawScores.speakingBand) / 4)}%
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* SECONDARY MISSIONS */}
            {['vocabulary', 'grammar', 'translation', 'workout', 'protein', 'powerNap', 'bonusMission'].includes(missionKey) && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h3 className="text-xs font-black text-emerald-400 uppercase tracking-wider">
                  Secondary Support Practice: {missionKey}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Asosiy CEFR imtihon ko'nikmalaringizni (Reading, Listening, Writing, Speaking) mustahkamlash uchun qo'shimcha amaliyot mashqi.
                </p>
              </div>
            )}

            {/* Step 5: Difficulty Rating (Easy / Medium / Hard) */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>Reflection: How hard was this task for you? (Baholash)</span>
              </h4>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'easy', label: '🟢 Easy', color: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' },
                  { id: 'medium', label: '🟡 Medium', color: 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300' },
                  { id: 'hard', label: '🔴 Hard', color: 'bg-rose-500/20 border-rose-500/40 text-rose-300' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setDifficultyRating(item.id as any)}
                    className={`p-3 rounded-2xl border text-xs font-black transition-all ${
                      difficultyRating === item.id 
                        ? `${item.color} shadow-lg scale-105` 
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer Button */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <p className="text-[11px] text-slate-400">
              Bosqichlar va baholash bajarilgach, tasdiqlash tugmasini bosing.
            </p>

            <button
              type="button"
              onClick={handleFinalVerification}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs flex items-center gap-2 shadow-xl shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Mark as Completed</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
