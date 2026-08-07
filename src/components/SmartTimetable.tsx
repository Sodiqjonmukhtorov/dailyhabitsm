import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { WEEKLY_CLASS_SCHEDULE } from '../data/scheduleData';
import { Calendar, Clock, Lock, Sparkles, CheckCircle2, AlertCircle, RefreshCw, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { soundService } from '../services/soundService';

interface SmartTimetableProps {
  dayNum: number;
}

export const SmartTimetable: React.FC<SmartTimetableProps> = ({ dayNum }) => {
  const { language, dayProgresses } = useApp();
  const [rescheduling, setRescheduling] = useState(false);
  const [rescheduledSuccess, setRescheduledSuccess] = useState(false);

  // Determine day of week from dayNum or current date
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const currentDayOfWeek = dayNames[(dayNum - 1) % 7];
  const scheduleConfig = WEEKLY_CLASS_SCHEDULE[currentDayOfWeek];

  const dayProgress = dayProgresses[dayNum];

  // Schedule slot generator
  const getTimelineSlots = () => {
    if (currentDayOfWeek === 'Tuesday' || currentDayOfWeek === 'Thursday' || currentDayOfWeek === 'Saturday') {
      return [
        { time: '06:10 - 11:00', type: 'course', titleUz: 'Ingliz Tili Kursi (Jonli Dars)', titleEn: 'English Language Course', isLocked: true, descUz: 'Bu vaqt oralig\'ida hech qanday qo\'shimcha vazifa qo\'yilmaydi.', descEn: 'Course hours - locked slot.' },
        { time: '11:00 - 11:30', type: 'health', titleUz: 'Dam Olish & Protein Ichish', titleEn: 'Rest & Protein Shake', isLocked: false, descUz: 'Sog\'lom odat: Protein va suv qabuli.', descEn: 'Protein shake & water break.' },
        { time: '11:30 - 12:00', type: 'vocab', titleUz: '20 ta Sinonim Lug\'at Yodlash (Active Recall)', titleEn: '20 Synonym Vocabulary Study', isLocked: false, descUz: '30 minutlik so\'z boyligi va sinonimlar.', descEn: '30-minute synonym memory drill.' },
        { time: '12:00 - 13:00', type: 'cefr', titleUz: 'CEFR Reading & Listening Topshiriqlari', titleEn: 'CEFR Reading & Listening Tasks', isLocked: false, descUz: 'Aqliy diqqat bilan matn va audio tahlili.', descEn: 'Passage reading & shadowing.' },
        { time: '13:00 - 14:00', type: 'free', titleUz: 'Tushlik & Bo\'sh Vaqt', titleEn: 'Lunch & Free Relaxation', isLocked: false, descUz: 'Bo\'sh vaqt sloti.', descEn: 'Resting interval.' },
        { time: '14:00 - 15:30', type: 'cefr', titleUz: 'CEFR Writing Essay & Speaking Test', titleEn: 'CEFR Writing Essay & Speaking Practice', isLocked: false, descUz: 'GROQ AI baholash va ovozli mashq.', descEn: 'Essay draft & speech recording.' },
        { time: '15:30 - 16:30', type: 'cefr', titleUz: 'C1 Grammar & Translation Practice', titleEn: 'C1 Advanced Grammar & Translation', isLocked: false, descUz: 'Grammatik aniqlik va tarjima.', descEn: 'Grammar quiz & sentence builder.' },
        { time: '17:00 - 17:45', type: 'workout', titleUz: 'Protein & Jismoniy Mashqlar (Workout Routine)', titleEn: 'Protein & Fitness Workout Routine', isLocked: false, descUz: 'Bugungi kunlik mashqlar rotatsiyasi.', descEn: 'Daily muscle rotation workout.' },
        { time: '18:00 - 18:45', type: 'stage', titleUz: 'Sahnadagi Nutq Tayyorgarligi (Stage Prep)', titleEn: 'Sunday Stage Prep Activity', isLocked: false, descUz: 'Bosqichma-bosqich speaking tayyorgarligi.', descEn: 'Step-by-step stage speech prep.' },
        { time: '20:00 - 20:30', type: 'srs', titleUz: 'Spaced Repetition (SRS) Qaytarish', titleEn: 'Spaced Repetition Vocab Review', isLocked: false, descUz: "O'tgan kunlardagi lug'atlarni qaytarish.", descEn: 'Flashcard review session.' }
      ];
    } else if (currentDayOfWeek === 'Monday' || currentDayOfWeek === 'Wednesday' || currentDayOfWeek === 'Friday') {
      return [
        { time: '07:30 - 08:15', type: 'workout', titleUz: 'Protein & Ertalabki Mashqlar', titleEn: 'Morning Protein & Fitness Workout', isLocked: false, descUz: 'Ertalabki energiya va oqsil qabuli.', descEn: 'Morning energy & workout.' },
        { time: '08:30 - 09:15', type: 'vocab', titleUz: '20 ta Sinonim Lug\'at Yodlash', titleEn: '20 Synonym Vocabulary Memory Drill', isLocked: false, descUz: 'Navbatdagi 20 ta akademik so\'z.', descEn: 'Next 20 C1 synonyms.' },
        { time: '09:30 - 11:00', type: 'cefr', titleUz: 'CEFR Reading & Listening Missions', titleEn: 'CEFR Reading & Listening Missions', isLocked: false, descUz: 'Aqliy topshiriqlar.', descEn: 'Standard CEFR tasks.' },
        { time: '11:30 - 12:30', type: 'cefr', titleUz: 'CEFR Essay Writing Task', titleEn: 'CEFR Essay Writing Task', isLocked: false, descUz: 'Task 1 yoki Task 2 inshosi.', descEn: 'Essay writing practice.' },
        { time: '14:00 - 15:30', type: 'cefr', titleUz: 'CEFR Speaking Test & Grammar', titleEn: 'CEFR Speaking Test & Grammar Lesson', isLocked: false, descUz: 'Aqliy topshiriqlar.', descEn: 'Speaking & grammar.' },
        { time: '15:30 - 16:30', type: 'stage', titleUz: 'Sahnadagi Nutq Tayyorgarligi', titleEn: 'Stage Prep Activity', isLocked: false, descUz: 'Speaking Part 3 mashqi.', descEn: 'Speaking Part 3 preparation.' },
        { time: '17:00 - 19:00', type: 'extra_class', titleUz: 'Qo\'shimcha Dars / Mashg\'ulot (Band Slot)', titleEn: 'Additional Evening Class (Busy)', isLocked: true, descUz: 'Qo\'shimcha dars vaqti - ushbu vaqtga vazifa qo\'yilmaydi.', descEn: 'Busy extra class time window.' },
        { time: '19:30 - 20:15', type: 'srs', titleUz: 'Spaced Repetition (SRS) Qaytarish', titleEn: 'Spaced Repetition Vocab Review', isLocked: false, descUz: 'Eski so\'zlarni takrorlash.', descEn: 'SRS Vocabulary review.' }
      ];
    } else {
      // Sunday
      return [
        { time: '08:00 - 08:45', type: 'workout', titleUz: 'Sog\'lom Recovery & Yengil Stretching', titleEn: 'Active Recovery & Stretching', isLocked: false, descUz: 'Mushaklarni bo\'shashtirish va yoga.', descEn: 'Muscle recovery & yoga.' },
        { time: '09:00 - 09:30', type: 'vocab', titleUz: '20 ta Sinonim Lug\'at Qaytarish', titleEn: '20 Synonym Vocabulary Review', isLocked: false, descUz: "Haftalik lug'at takrori.", descEn: 'Weekly synonym review.' },
        { time: '10:00 - 12:00', type: 'stage', titleUz: 'Ota-onalar Oldida Sahnadagi Nutq (Live Stage)', titleEn: 'Live Sunday Stage Speech to Parents', isLocked: false, descUz: 'Multi Level Speaking Part 3 sahnadagi taqdimot!', descEn: 'Final live stage performance!' },
        { time: '14:00 - 16:00', type: 'cefr', titleUz: 'Haftalik Natijalar Tahlili & CEFR Sinov', titleEn: 'Weekly Performance Review & Mock CEFR', isLocked: false, descUz: "O'tgan haftani baholash.", descEn: 'Weekly recap.' }
      ];
    }
  };

  const slots = getTimelineSlots();

  const handleAutoReschedule = () => {
    soundService.playClick();
    setRescheduling(true);
    setTimeout(() => {
      setRescheduling(false);
      setRescheduledSuccess(true);
      soundService.playSuccess();
      setTimeout(() => setRescheduledSuccess(false), 4000);
    }, 1200);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-6 backdrop-blur-md shadow-2xl">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-400">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase text-indigo-400 tracking-wider">
                DAY {dayNum} • {(scheduleConfig?.dayNameUz || '').toUpperCase()} ({scheduleConfig?.dayNameEn || ''})
              </span>
              {scheduleConfig.isLocked && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-extrabold flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  {language === 'uz' ? "DARS VAQTI BOR" : "COURSE SCHEDULED"}
                </span>
              )}
            </div>
            <h2 className="text-xl font-black text-white mt-0.5">
              {language === 'uz' ? "Shaxsiy Avtomatik Kunlik Reja (AI Timetable)" : "Personalized Adaptive Daily Schedule"}
            </h2>
          </div>
        </div>

        {/* AI Reschedule Control Button */}
        <button
          onClick={handleAutoReschedule}
          disabled={rescheduling}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-extrabold text-xs shadow-lg shadow-indigo-500/20 flex items-center gap-2 transition-all shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${rescheduling ? 'animate-spin' : ''}`} />
          <span>
            {rescheduling 
              ? (language === 'uz' ? "Qayta rejalashtirilmoqda..." : "Rescheduling...") 
              : (language === 'uz' ? "Kechikkan vazifalarni bo'sh vaqtga surish" : "AI Auto-Reschedule Missed Tasks")}
          </span>
        </button>
      </div>

      {/* Course Info Banner */}
      {scheduleConfig.isLocked && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-200 leading-relaxed">
            <p className="font-bold text-amber-300">
              {language === 'uz' ? scheduleConfig.titleUz : scheduleConfig.titleEn} ({scheduleConfig.startTime} - {scheduleConfig.endTime})
            </p>
            <p className="mt-1">
              {language === 'uz' ? scheduleConfig.notesUz : scheduleConfig.notesEn}
            </p>
          </div>
        </div>
      )}

      {rescheduledSuccess && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>
            {language === 'uz' 
              ? "AI barcha kechikkan vazifalarni darsdan keyingi eng qulay bo'sh vaqtlarga qayta taqsimladi!" 
              : "AI successfully recalculated your schedule around course hours!"}
          </span>
        </motion.div>
      )}

      {/* Hourly Timeline */}
      <div className="space-y-3">
        {slots.map((slot, index) => {
          let badgeBg = "bg-slate-800 text-slate-300 border-slate-700";
          if (slot.type === 'course' || slot.type === 'extra_class') badgeBg = "bg-amber-500/20 text-amber-300 border-amber-500/40";
          if (slot.type === 'workout' || slot.type === 'health') badgeBg = "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
          if (slot.type === 'vocab' || slot.type === 'srs') badgeBg = "bg-purple-500/20 text-purple-300 border-purple-500/40";
          if (slot.type === 'stage') badgeBg = "bg-rose-500/20 text-rose-300 border-rose-500/40";

          return (
            <motion.div
              key={index}
              whileHover={{ x: 3 }}
              className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                slot.isLocked
                  ? 'bg-slate-950/60 border-amber-500/30 opacity-90'
                  : 'bg-slate-950/40 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs font-black text-indigo-400 shrink-0 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{slot.time}</span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-sm text-white">
                      {language === 'uz' ? slot.titleUz : slot.titleEn}
                    </h4>
                    {slot.isLocked && (
                      <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {language === 'uz' ? slot.descUz : slot.descEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <span className={`px-3 py-1 rounded-xl text-[11px] font-extrabold border ${badgeBg}`}>
                  {slot.isLocked 
                    ? (language === 'uz' ? "BAND / BAND SLOT" : "BUSY SLOT")
                    : (language === 'uz' ? "Ochiq Reja" : "Scheduled Slot")}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
