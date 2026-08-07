import React, { useState } from 'react';
import { GrammarLesson, Language, MissionProof } from '../types';
import { useApp } from '../context/AppContext';
import { BookOpen, CheckCircle2, Sparkles, HelpCircle } from 'lucide-react';
import { soundService } from '../services/soundService';

interface GrammarRunnerProps {
  dayNum: number;
  lesson: GrammarLesson;
  language: Language;
  onComplete: (proof: MissionProof) => void;
  onCancel: () => void;
}

export const GrammarRunner: React.FC<GrammarRunnerProps> = ({
  dayNum,
  lesson,
  language,
  onComplete,
  onCancel
}) => {
  const { addMistakeEntry } = useApp();
  const [phase, setPhase] = useState<'study' | 'quiz' | 'done'>('study');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [scorePercent, setScorePercent] = useState(0);

  const handleStartQuiz = () => {
    soundService.playClick();
    setPhase('quiz');
  };

  const handleSubmitQuiz = () => {
    soundService.playClick();
    let correct = 0;

    lesson.questions.forEach(q => {
      const userChoice = selectedAnswers[q.id];
      if (userChoice === q.correctIndex) {
        correct++;
      } else {
        addMistakeEntry({
          category: 'grammar',
          questionOrItem: q.questionEn,
          userAnswer: userChoice !== undefined ? q.options[userChoice] : 'No answer selected',
          correctAnswer: q.options[q.correctIndex],
          aiExplanationUz: q.explanationUz,
          aiExplanationEn: q.explanationEn
        });
      }
    });

    const percent = Math.round((correct / lesson.questions.length) * 100);
    setScorePercent(percent);
    setIsQuizSubmitted(true);
    setPhase('done');

    if (percent >= 70) {
      soundService.playSuccess();
    } else {
      soundService.playFail();
    }
  };

  const handleFinalClaim = () => {
    onComplete({
      missionType: 'grammar',
      completedAt: new Date().toISOString(),
      verifiedByAi: true,
      score: scorePercent,
      aiNotesUz: `Grammar lesson (${lesson.topicUz}) va quiz topshirildi. Aniqlik: ${scorePercent}%.`,
      aiNotesEn: `Grammar lesson (${lesson.topicEn}) completed. Quiz score: ${scorePercent}%.`
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-200 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            DAY {dayNum} • C1 ADVANCED GRAMMAR
          </span>
          <h2 className="text-2xl font-black text-white mt-1">
            {language === 'uz' ? lesson.topicUz : lesson.topicEn}
          </h2>
        </div>
        <button onClick={onCancel} className="text-slate-400 hover:text-white text-sm font-semibold">
          {language === 'uz' ? 'Chiqish' : 'Exit'}
        </button>
      </div>

      {/* PHASE 1: STUDY LESSON */}
      {phase === 'study' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
            <h3 className="text-lg font-extrabold text-amber-400 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              {language === 'uz' ? "Qoida & Nazariya (Core Rule):" : "Core Rule & Structure:"}
            </h3>
            <p className="text-slate-200 leading-relaxed text-sm sm:text-base font-medium">
              {language === 'uz' ? lesson.explanationUz : lesson.explanationEn}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-3">
            <h4 className="text-xs font-extrabold uppercase text-indigo-400 tracking-wider">
              {language === 'uz' ? "CEFR C1 Akademik Misollar:" : "C1 Academic Examples:"}
            </h4>
            <div className="space-y-2">
              {(lesson.examples || []).map((ex, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-sm font-mono text-emerald-300">
                  ⚡ {ex}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleStartQuiz}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-extrabold text-base shadow-xl shadow-indigo-500/20 hover:opacity-90"
          >
            {language === 'uz' ? "INTERAKTIV GRAMMAR QUIZGA O'TISH" : "START INTERACTIVE GRAMMAR QUIZ"}
          </button>
        </div>
      )}

      {/* PHASE 2: QUIZ */}
      {phase === 'quiz' && (
        <div className="space-y-6">
          <div className="space-y-4">
            {(lesson.questions || []).map((q, idx) => (
              <div key={q.id} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <p className="text-sm font-extrabold text-white">
                  {idx + 1}. {language === 'uz' ? q.questionUz : q.questionEn}
                </p>
                <div className="space-y-2">
                  {(q.options || []).map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: optIdx })}
                      className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all ${
                        selectedAnswers[q.id] === optIdx
                          ? 'bg-indigo-600/30 border-indigo-500 text-indigo-200 font-bold'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmitQuiz}
            disabled={Object.keys(selectedAnswers).length < lesson.questions.length}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-extrabold text-base shadow-xl shadow-indigo-500/20 hover:opacity-90 disabled:opacity-50"
          >
            {language === 'uz' ? "QUIZ JAVOBLARINI TOPSHIRISH" : "SUBMIT QUIZ ANSWERS"}
          </button>
        </div>
      )}

      {/* PHASE 3: RESULTS */}
      {phase === 'done' && (
        <div className="text-center space-y-6 py-4">
          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4 max-w-md mx-auto">
            <h3 className="text-2xl font-black text-white">
              {language === 'uz' ? "Grammar Quiz Yakunlandi!" : "Grammar Quiz Complete!"}
            </h3>
            <p className="text-xl font-extrabold text-amber-300">
              {language === 'uz' ? `Natija: ${scorePercent}%` : `Quiz Score: ${scorePercent}%`}
            </p>
            <p className="text-xs text-slate-400">
              {language === 'uz' ? "Noto'g'ri topshirilgan savollar va qoida izohlari Xatolar Daftaringizga saqlandi." : "Mistakes logged to Notebook with AI explanations."}
            </p>
          </div>

          <button
            onClick={handleFinalClaim}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 hover:opacity-90"
          >
            {language === 'uz' ? "TOPSHIRIQNI YAKUNLASH & VERIFIED" : "FINISH MISSION & CLAIM VERIFIED"}
          </button>
        </div>
      )}

    </div>
  );
};
