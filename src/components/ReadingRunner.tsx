import React, { useState, useEffect } from 'react';
import { ReadingPassage, Language, MissionProof } from '../types';
import { useApp } from '../context/AppContext';
import { Clock, CheckCircle2, AlertCircle, BookMarked, Sparkles } from 'lucide-react';
import { soundService } from '../services/soundService';
import { DifficultyRatingModal } from './DifficultyRatingModal';

interface ReadingRunnerProps {
  dayNum: number;
  passage: ReadingPassage;
  language: Language;
  onComplete: (proof: MissionProof) => void;
  onCancel: () => void;
}

export const ReadingRunner: React.FC<ReadingRunnerProps> = ({
  dayNum,
  passage,
  language,
  onComplete,
  onCancel
}) => {
  const { addMistakeEntry } = useApp();
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(passage.timeLimitMinutes * 60);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [scorePercent, setScorePercent] = useState(0);
  const [showRatingModal, setShowRatingModal] = useState(false);


  useEffect(() => {
    if (isSubmitted) return;
    const interval = setInterval(() => {
      setTimeLeftSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSubmitQuiz = () => {
    soundService.playClick();
    let correct = 0;

    passage.questions.forEach(q => {
      const userChoice = selectedAnswers[q.id];
      if (userChoice === q.correctIndex) {
        correct++;
      } else {
        // Log to Mistake Notebook
        addMistakeEntry({
          category: 'reading',
          questionOrItem: q.questionEn,
          userAnswer: userChoice !== undefined ? q.options[userChoice] : 'No answer selected',
          correctAnswer: q.options[q.correctIndex],
          aiExplanationUz: q.explanationUz,
          aiExplanationEn: q.explanationEn
        });
      }
    });

    const percent = Math.round((correct / passage.questions.length) * 100);
    setScorePercent(percent);
    setIsSubmitted(true);

    if (percent >= 70) {
      soundService.playSuccess();
    } else {
      soundService.playFail();
    }
  };

  const handleFinalClaim = () => {
    onComplete({
      missionType: 'reading',
      completedAt: new Date().toISOString(),
      verifiedByAi: true,
      score: scorePercent,
      aiNotesUz: `CEFR Reading Part ${passage.part} matni o'qildi va savollar ishlindi. Aniqlik: ${scorePercent}%.`,
      aiNotesEn: `CEFR Reading Part ${passage.part} passage completed. Score: ${scorePercent}%.`
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-200 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            DAY {dayNum} • READING PART {passage.part}
          </span>
          <h2 className="text-2xl font-black text-white mt-1">
            {language === 'uz' ? passage.titleUz : passage.titleEn}
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono font-bold text-base">
            <Clock className="w-5 h-5 animate-pulse" />
            <span>{formatTime(timeLeftSeconds)}</span>
          </div>

          <button onClick={onCancel} className="text-slate-400 hover:text-white text-sm font-semibold">
            {language === 'uz' ? 'Chiqish' : 'Exit'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Reading Passage Text */}
        <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4 max-h-[60vh] overflow-y-auto pr-3">
          <h3 className="text-sm font-extrabold uppercase text-indigo-400 tracking-wider flex items-center gap-2">
            <BookMarked className="w-4 h-4" />
            {language === 'uz' ? "CEFR Akademik Matn" : "CEFR Passage"}
          </h3>
          <div className="text-sm text-slate-300 leading-relaxed space-y-4 whitespace-pre-line font-serif">
            {passage.content}
          </div>
        </div>

        {/* Questions & Quiz */}
        <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
          {(passage.questions || []).map((q, qIdx) => (
            <div key={q.id} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <p className="text-sm font-extrabold text-white">
                {qIdx + 1}. {language === 'uz' ? q.questionUz : q.questionEn}
              </p>

              <div className="space-y-2">
                {(q.options || []).map((opt, optIdx) => {
                  const isSelected = selectedAnswers[q.id] === optIdx;
                  const isCorrectOpt = q.correctIndex === optIdx;

                  let optClass = "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700";
                  if (isSubmitted) {
                    if (isCorrectOpt) optClass = "bg-emerald-950/60 border-emerald-500/50 text-emerald-200 font-bold";
                    else if (isSelected && !isCorrectOpt) optClass = "bg-rose-950/60 border-rose-500/50 text-rose-200";
                  } else if (isSelected) {
                    optClass = "bg-indigo-600/30 border-indigo-500 text-indigo-200 font-bold";
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={isSubmitted}
                      onClick={() => setSelectedAnswers({ ...selectedAnswers, [q.id]: optIdx })}
                      className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all ${optClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isSubmitted && (
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
                  <span className="font-bold text-amber-400">Izoh: </span>
                  {language === 'uz' ? q.explanationUz : q.explanationEn}
                </div>
              )}
            </div>
          ))}

          {!isSubmitted ? (
            <button
              onClick={handleSubmitQuiz}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-extrabold text-base shadow-xl shadow-indigo-500/20 hover:opacity-90"
            >
              {language === 'uz' ? "JAVOBLARNI TEKSHIRISH" : "SUBMIT & CHECK ANSWERS"}
            </button>
          ) : (
            <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-4">
              <h4 className="text-xl font-extrabold text-white">
                {language === 'uz' ? `Natija: ${scorePercent}%` : `Reading Score: ${scorePercent}%`}
              </h4>
              <p className="text-xs text-slate-400">
                {language === 'uz' ? "Noto'g'ri topshirilgan savollar Xatolar Daftaringizga (Mistakes Journal) avtomatik qo'shildi." : "Incorrect questions logged into your Mistakes Notebook."}
              </p>
              <button
                onClick={() => setShowRatingModal(true)}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-base shadow-lg shadow-emerald-500/20 hover:opacity-90"
              >
                {language === 'uz' ? "TOPSHIRIQNI YAKUNLASH & VERIFIED" : "FINISH MISSION & CLAIM VERIFIED"}
              </button>
            </div>
          )}

        </div>

      </div>

      <DifficultyRatingModal
        isOpen={showRatingModal}
        onClose={() => {
          setShowRatingModal(false);
          handleFinalClaim();
        }}
        section="reading"
        partId={`part${passage.part}` as any}
        partTitleUz={passage.titleUz}
        partTitleEn={passage.titleEn}
      />
    </div>
  );
};

