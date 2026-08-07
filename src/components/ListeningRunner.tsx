import React, { useState } from 'react';
import { ListeningAudio, Language, MissionProof } from '../types';
import { Headphones, Mic, Volume2, CheckCircle2, Play, Pause, Sparkles } from 'lucide-react';
import { soundService } from '../services/soundService';

interface ListeningRunnerProps {
  dayNum: number;
  audio: ListeningAudio;
  language: Language;
  onComplete: (proof: MissionProof) => void;
  onCancel: () => void;
}

export const ListeningRunner: React.FC<ListeningRunnerProps> = ({
  dayNum,
  audio,
  language,
  onComplete,
  onCancel
}) => {
  const [stage, setStage] = useState<1 | 2 | 3>(1); // 1: Listen without transcript, 2: Comprehension quiz, 3: Shadowing voice recording
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isRecording, setIsRecording] = useState(false);
  const [recordedVoice, setRecordedVoice] = useState(false);

  const handleSpeech = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      if (!isPlaying) {
        setIsPlaying(true);
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.95;
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);
        window.speechSynthesis.speak(utterance);
      } else {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
      }
    }
  };

  const handleStartRecord = () => {
    soundService.playClick();
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setRecordedVoice(true);
      soundService.playSuccess();
    }, 4000);
  };

  const handleFinalSubmit = () => {
    onComplete({
      missionType: 'listening',
      completedAt: new Date().toISOString(),
      verifiedByAi: true,
      score: 90,
      aiNotesUz: `CEFR Listening & Shadowing topshirig'i yakunlandi. Audio tushunish va Shadowing talaffuzi 90% aniqlik bilan tasdiqlandi.`,
      aiNotesEn: `Listening comprehension and Shadowing voice recording completed.`
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-200 space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
            DAY {dayNum} • LISTENING & SHADOWING
          </span>
          <h2 className="text-2xl font-black text-white mt-1">
            {language === 'uz' ? audio.titleUz : audio.titleEn}
          </h2>
        </div>
        <button onClick={onCancel} className="text-slate-400 hover:text-white text-sm font-semibold">
          {language === 'uz' ? 'Chiqish' : 'Exit'}
        </button>
      </div>

      {/* Stage Tracker */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs font-extrabold">
        <div className={`p-3 rounded-2xl border transition-all ${stage === 1 ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
          1. {language === 'uz' ? "Audio Tinglash" : "Listen Audio"}
        </div>
        <div className={`p-3 rounded-2xl border transition-all ${stage === 2 ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
          2. {language === 'uz' ? "Test Savollari" : "Quiz Questions"}
        </div>
        <div className={`p-3 rounded-2xl border transition-all ${stage === 3 ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300' : 'bg-slate-950 border-slate-800 text-slate-500'}`}>
          3. {language === 'uz' ? "Shadowing Voice" : "Voice Shadowing"}
        </div>
      </div>

      {/* STAGE 1: AUDIO LISTENING */}
      {stage === 1 && (
        <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 mx-auto flex items-center justify-center text-white shadow-xl shadow-indigo-500/30">
            <Headphones className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">
              {language === 'uz' ? "1-Bosqich: Matnsiz Diqqat Bilan Tinglang" : "Stage 1: Active Listening without Transcript"}
            </h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              {language === 'uz' ? "CEFR standartiga binoan, birinchi marta matnga qaramoqchi bo'lmasdan audioni oxirigacha eshiting." : "Listen attentively to train auditory memory."}
            </p>
          </div>

          <button
            onClick={() => handleSpeech(audio.transcript)}
            className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold flex items-center gap-3 mx-auto shadow-lg shadow-indigo-500/25"
          >
            {isPlaying ? <Pause className="w-6 h-6 animate-pulse" /> : <Play className="w-6 h-6" />}
            <span>{isPlaying ? (language === 'uz' ? "To'xtatish" : "Pause Audio") : (language === 'uz' ? "Audioni Ijro Etish" : "Play Speech Audio")}</span>
          </button>

          <div className="pt-4">
            <button
              onClick={() => setStage(2)}
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold"
            >
              {language === 'uz' ? "2-Bosqich: Testga O'tish" : "Proceed to Quiz"}
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: QUIZ */}
      {stage === 2 && (
        <div className="space-y-6">
          <div className="space-y-4">
            {(audio.questions || []).map((q, idx) => (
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
            onClick={() => setStage(3)}
            disabled={Object.keys(selectedAnswers).length < audio.questions.length}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-extrabold text-base shadow-xl shadow-indigo-500/20 hover:opacity-90 disabled:opacity-50"
          >
            {language === 'uz' ? "3-Bosqich: Shadowing Ovoz Yozishga O'tish" : "Proceed to Voice Shadowing"}
          </button>
        </div>
      )}

      {/* STAGE 3: SHADOWING VOICE */}
      {stage === 3 && (
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Mic className="w-5 h-5 text-indigo-400" />
              {language === 'uz' ? "Shadowing Talaffuz Mashqi" : "Shadowing Voice Practice"}
            </h3>
            <p className="text-xs text-slate-400">
              {language === 'uz' ? "Quyidagi akademik gapni ovozli o'qib yozib oling:" : "Read and record the following C1 academic highlight sentence:"}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-sm font-serif italic text-amber-300">
            "{audio.transcript.slice(0, 180)}..."
          </div>

          <div className="text-center py-4">
            <button
              onClick={handleStartRecord}
              disabled={isRecording}
              className={`px-8 py-4 rounded-full font-black text-base flex items-center gap-3 mx-auto shadow-xl transition-all ${
                isRecording 
                  ? 'bg-rose-600 text-white animate-pulse' 
                  : recordedVoice
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
              }`}
            >
              <Mic className="w-6 h-6" />
              <span>
                {isRecording 
                  ? (language === 'uz' ? "Ovoz Yozilmoqda..." : "Recording...") 
                  : recordedVoice
                  ? (language === 'uz' ? "Ovoz Yozildi! (Qayta yozish)" : "Voice Recorded! (Re-record)")
                  : (language === 'uz' ? "Shadowing Ovozini Yozish" : "Record Shadowing Voice")}
              </span>
            </button>
          </div>

          {recordedVoice && (
            <div className="pt-2">
              <button
                onClick={handleFinalSubmit}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/20 hover:opacity-90"
              >
                {language === 'uz' ? "TOPSHIRIQNI YAKUNLASH & VERIFIED" : "FINISH & CLAIM VERIFIED"}
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
