import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart3, Clock, TrendingUp, TrendingDown, 
  CheckCircle2, Award, Sparkles, Zap, PieChart
} from 'lucide-react';

export const MockExamAnalyticsView: React.FC = () => {
  const { language, skillPartBreakdown } = useApp();
  const [selectedSection, setSelectedSection] = useState<'all' | 'reading' | 'listening' | 'writing' | 'speaking'>('all');

  // Mock exam part data item definition
  interface PartMockData {
    id: string;
    section: 'reading' | 'listening' | 'writing' | 'speaking';
    nameUz: string;
    nameEn: string;
    accuracyPct: number;
    avgTimeMins: number;
    history: DifficultyRatingBadge[];
    trendPct: number; // positive = growth, negative = decline
    attempts: number[];
  }

  type DifficultyRatingBadge = 'easy' | 'medium' | 'hard';

  const getPartData = (section: 'reading' | 'listening' | 'writing' | 'speaking', partKey: string, id: string, nameUz: string, nameEn: string): PartMockData => {
    let stats: { easyCount: number; mediumCount: number; hardCount: number; accuracyPct?: number; attemptsHistory: { rating: DifficultyRatingBadge; scorePct: number }[] } | undefined;

    if (section === 'reading') stats = skillPartBreakdown.readingParts?.[partKey as keyof typeof skillPartBreakdown.readingParts];
    else if (section === 'listening') stats = skillPartBreakdown.listeningParts?.[partKey as keyof typeof skillPartBreakdown.listeningParts];
    else if (section === 'writing') stats = skillPartBreakdown.writingParts?.[partKey as keyof typeof skillPartBreakdown.writingParts];
    else if (section === 'speaking') stats = skillPartBreakdown.speakingParts?.[partKey as keyof typeof skillPartBreakdown.speakingParts];

    const attempts = stats?.attemptsHistory?.map(a => a.scorePct) || [];
    const history = stats?.attemptsHistory?.map(a => a.rating as DifficultyRatingBadge) || [];
    
    // Build ratings history if attemptsHistory is empty but counts exist
    if (history.length === 0 && stats) {
      for (let i = 0; i < stats.easyCount; i++) history.push('easy');
      for (let i = 0; i < stats.mediumCount; i++) history.push('medium');
      for (let i = 0; i < stats.hardCount; i++) history.push('hard');
    }

    const accuracyPct = stats?.accuracyPct || 0;
    const attemptsList = attempts.length > 0 ? attempts : [0];
    const trendPct = attempts.length > 1 ? attempts[attempts.length - 1] - attempts[0] : 0;
    const avgTimeMins = attempts.length > 0 ? Math.round(100 / attempts.length) / 10 : 0;

    return {
      id,
      section,
      nameUz,
      nameEn,
      accuracyPct,
      avgTimeMins,
      history,
      trendPct,
      attempts: attemptsList
    };
  };

  const mockExamParts: PartMockData[] = [
    // Reading
    getPartData('reading', 'part1', 'r1', 'Reading Part 1 (Short Texts)', 'Reading Part 1 (Short Texts)'),
    getPartData('reading', 'part2', 'r2', 'Reading Part 2 (Matching)', 'Reading Part 2 (Matching)'),
    getPartData('reading', 'part3', 'r3', 'Reading Part 3 (Multiple Choice)', 'Reading Part 3 (Multiple Choice)'),
    getPartData('reading', 'part4', 'r4', 'Reading Part 4 (Gapped Text)', 'Reading Part 4 (Gapped Text)'),
    getPartData('reading', 'part5', 'r5', 'Reading Part 5 (Open Cloze)', 'Reading Part 5 (Open Cloze)'),

    // Listening
    getPartData('listening', 'part1', 'l1', 'Listening Part 1 (Short Monologues)', 'Listening Part 1 (Short Monologues)'),
    getPartData('listening', 'part2', 'l2', 'Listening Part 2 (Multiple Choice)', 'Listening Part 2 (Multiple Choice)'),
    getPartData('listening', 'part3', 'l3', 'Listening Part 3 (Sentence Completion)', 'Listening Part 3 (Sentence Completion)'),
    getPartData('listening', 'part4', 'l4', 'Listening Part 4 (Academic Lecture)', 'Listening Part 4 (Academic Lecture)'),
    getPartData('listening', 'part5', 'l5', 'Listening Part 5 (Multiple Matching)', 'Listening Part 5 (Multiple Matching)'),
    getPartData('listening', 'part6', 'l6', 'Listening Part 6 (Note-Taking)', 'Listening Part 6 (Note-Taking)'),

    // Writing
    getPartData('writing', 'part1_1', 'w11', 'Writing Part 1.1 (Formal Letter)', 'Writing Part 1.1 (Formal Letter)'),
    getPartData('writing', 'part1_2', 'w12', 'Writing Part 1.2 (Report/Article)', 'Writing Part 1.2 (Report/Article)'),
    getPartData('writing', 'essay', 'w2', 'Writing Part 2 (Essay)', 'Writing Part 2 (Essay)'),

    // Speaking
    getPartData('speaking', 'part1_1', 's11', 'Speaking Part 1.1 (Personal Intro)', 'Speaking Part 1.1 (Personal Intro)'),
    getPartData('speaking', 'part1_2', 's12', 'Speaking Part 1.2 (Situation Questions)', 'Speaking Part 1.2 (Situation Questions)'),
    getPartData('speaking', 'part2', 's2', 'Speaking Part 2 (Cue Card Monologue)', 'Speaking Part 2 (Cue Card Monologue)'),
    getPartData('speaking', 'part3', 's3', 'Speaking Part 3 (Deep Discussion)', 'Speaking Part 3 (Deep Discussion)'),
  ];

  const filteredParts = selectedSection === 'all' 
    ? mockExamParts 
    : mockExamParts.filter(p => p.section === selectedSection);

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 border border-slate-800 p-6 sm:p-8">
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-extrabold uppercase tracking-widest">
            <BarChart3 className="w-4 h-4 text-indigo-400" />
            <span>Comprehensive CEFR Analytics</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {language === 'uz' ? "Mock Exam Part-by-Part Tahlili" : "Mock Exam Detailed Breakdown"}
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            {language === 'uz'
              ? "Har bir Reading (1–5), Listening (1–6), Writing (1.1, 1.2, Essay) va Speaking (1.1–3) partlari uchun aniqlik, o'rtacha vaqt, Easy/Hard tarixi va rivojlanish grafigi."
              : "Detailed breakdown per CEFR part: accuracy %, average response time, Easy/Medium/Hard history, and last 10 attempts trend graph."}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
        <button
          onClick={() => setSelectedSection('all')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition shrink-0 ${
            selectedSection === 'all'
              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          {language === 'uz' ? "Barchasi (All Parts)" : "All Parts"}
        </button>

        <button
          onClick={() => setSelectedSection('reading')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition shrink-0 ${
            selectedSection === 'reading'
              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Reading (Parts 1-5)
        </button>

        <button
          onClick={() => setSelectedSection('listening')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition shrink-0 ${
            selectedSection === 'listening'
              ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Listening (Parts 1-6)
        </button>

        <button
          onClick={() => setSelectedSection('writing')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition shrink-0 ${
            selectedSection === 'writing'
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Writing (1.1, 1.2, Essay)
        </button>

        <button
          onClick={() => setSelectedSection('speaking')}
          className={`px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition shrink-0 ${
            selectedSection === 'speaking'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Speaking (1.1 - 3)
        </button>
      </div>

      {/* Grid of Part Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredParts.map(part => {
          const isGrowth = part.trendPct >= 0;

          return (
            <div 
              key={part.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-3xl p-5 space-y-4 transition-all shadow-lg"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">
                    {part.section}
                  </span>
                  <h4 className="font-extrabold text-white text-base leading-snug">
                    {language === 'uz' ? part.nameUz : part.nameEn}
                  </h4>
                </div>
                {/* Trend Growth Badge */}
                <div className={`px-2.5 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 ${
                  isGrowth ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border border-rose-500/30 text-rose-400'
                }`}>
                  {isGrowth ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  <span>{isGrowth ? `+${part.trendPct}%` : `${part.trendPct}%`}</span>
                </div>
              </div>

              {/* Accuracy % & Average Time */}
              <div className="grid grid-cols-2 gap-3 bg-slate-950/80 border border-slate-800/80 rounded-2xl p-3">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Accuracy</span>
                  <div className="text-xl font-black text-white">{part.accuracyPct}%</div>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-medium">Avg Time</span>
                  <div className="text-xl font-black text-amber-400 flex items-center gap-1">
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span>{part.avgTimeMins}m</span>
                  </div>
                </div>
              </div>

              {/* Easy/Medium/Hard Rating History Badges */}
              <div className="space-y-1.5">
                <span className="text-xs text-slate-400 font-semibold">
                  {language === 'uz' ? "Baho Tarixi (Easy/Medium/Hard):" : "Difficulty History:"}
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(part.history || []).map((badge, idx) => (
                    <span 
                      key={idx}
                      className={`px-2.5 py-0.5 rounded-md text-xs font-bold uppercase ${
                        badge === 'easy' 
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : badge === 'medium'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>

              {/* Mini Sparkline Bar Chart for Last 5-10 Attempts */}
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>{language === 'uz' ? "Oxirgi urinishlar grafigi" : "Last attempts trend"}</span>
                  <span className="font-mono text-slate-300">
                    {part.attempts && part.attempts.length > 0 ? part.attempts[part.attempts.length - 1] : 0}%
                  </span>
                </div>
                <div className="flex items-end gap-1.5 h-12 bg-slate-950 rounded-xl p-2 border border-slate-800">
                  {(part.attempts || []).map((val, idx) => (
                    <div 
                      key={idx}
                      style={{ height: `${val}%` }}
                      className={`flex-1 rounded-sm transition-all ${
                        val >= 80 ? 'bg-emerald-500' : val >= 65 ? 'bg-indigo-500' : 'bg-rose-500'
                      }`}
                      title={`Attempt ${idx + 1}: ${val}%`}
                    />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
