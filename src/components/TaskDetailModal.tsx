import React from 'react';
import { MissionType, Language } from '../types';
import { Target, Clock, Zap, BookOpen, CheckSquare, AlertTriangle, ArrowRight, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TaskDetailModalProps {
  missionType: MissionType | null;
  language: Language;
  onClose: () => void;
  onStartMission: (type: MissionType) => void;
}

export const TaskDetailModal: React.FC<TaskDetailModalProps> = ({
  missionType,
  language,
  onClose,
  onStartMission
}) => {
  if (!missionType) return null;

  const taskDataMap: Record<MissionType, {
    titleUz: string;
    titleEn: string;
    whyNeededUz: string;
    whyNeededEn: string;
    howToUz: string;
    howToEn: string;
    examplesUz: string[];
    examplesEn: string[];
    commonMistakesUz: string[];
    commonMistakesEn: string[];
    goalUz: string;
    goalEn: string;
    targetUz: string;
    targetEn: string;
    checklistUz: string[];
    checklistEn: string[];
    timeEst: string;
    difficulty: string;
    xp: number;
    coins: number;
  }> = {
    vocabulary: {
      titleUz: "Vocabulary Recall Test (So'zlashuv va Typing)",
      titleEn: "Vocabulary Recall Test & Active Typing",
      whyNeededUz: "C1/C2 darajasidagi murakkab so'zlarni faqat tanish emas, balki nutq va yozuvda aktiv ishlatish ko'nikmasini shakllantiradi.",
      whyNeededEn: "Trains active recall so C1/C2 words are spontaneously generated in speaking and writing exams.",
      howToUz: "20 ta C1 akademik so'zning ma'nosi va sinonimlarini o'rganing. So'ngra yopiq Recall Test da so'zlarni to'g'ri yozib berishingiz kerak.",
      howToEn: "Study 20 C1 academic words with collocations. Complete the active typing recall test to prove mastery.",
      examplesUz: ["Ubiquitous -> Pervasive / Omnipresent", "Exacerbate -> Worsen / Aggravate"],
      examplesEn: ["Ubiquitous -> Pervasive / Omnipresent", "Exacerbate -> Worsen / Aggravate"],
      commonMistakesUz: ["So'zning faqat birinchi ma'nosini yodlab, collocations (brikmasi) ga e'tibor bermaslik."],
      commonMistakesEn: ["Memorizing dictionary definitions without studying natural academic collocations."],
      goalUz: "20 ta yangi B2/C1 akademik so'zni xatosiz yozib topshirish.",
      goalEn: "Complete typing recall for all 20 B2/C1 academic words with 100% accuracy.",
      targetUz: "So'zlarni yozish aniqligi 90%+ va faol qo'llash.",
      targetEn: "Achieve 90%+ active spelling and context usage accuracy.",
      checklistUz: ["So'z ma'nosini o'qish", "Sinonim va Antonimlarni ko'rib chiqish", "Recall Typing Test ni bajarish"],
      checklistEn: ["Review word definitions", "Analyze synonyms and collocations", "Pass Recall Typing Test"],
      timeEst: "15-20 min",
      difficulty: "B2 - C1 Hard",
      xp: 100,
      coins: 20
    },
    translation: {
      titleUz: "Translation Practice (Uzbek ↔ English)",
      titleEn: "Translation Practice (Uzbek ↔ English)",
      whyNeededUz: "Tillar o'rtasidagi sintaksis va grammatik farqlarni chuqur tushunish hamda tezkor tarjima qilish mahoratini oshiradi.",
      whyNeededEn: "Develops rapid mental translation and eliminates native language grammar interference in C1 essays.",
      howToUz: "20 ta berilgan gapni o'zbek tilidan ingliz tiliga va ingliz tilidan o'zbek tiliga aniq va grammatik to'g'ri tarjima qiling.",
      howToEn: "Translate 20 sentences between Uzbek and English using correct C1 sentence architecture.",
      examplesUz: ["Atrof-muhitni muhofaza qilish hukumatlarning birinchi darajali mas'uliyati -> Environmental protection is a paramount responsibility."],
      examplesEn: ["Atrof-muhitni muhofaza qilish hukumatlarning birinchi darajali mas'uliyati -> Environmental protection is a paramount responsibility."],
      commonMistakesUz: ["Lafziy (word-for-word) tarjima qilish va inglizcha passive structures ga e'tibor bermaslik."],
      commonMistakesEn: ["Word-for-word literal translation instead of natural English C1 collocations."],
      goalUz: "20 gapni GROQ AI grammatik nazoratidan o'tkazib tarjima qilish.",
      goalEn: "Translate 20 target sentences with AI grammar verification.",
      targetUz: "90% grammatik to'g'rilik.",
      targetEn: "Achieve 90% translation accuracy.",
      checklistUz: ["10 Uzbek -> English gaplarni yozish", "10 English -> Uzbek gaplarni yozish", "AI xatolar tahlilini o'rganish"],
      checklistEn: ["Complete 10 Uz -> En items", "Complete 10 En -> Uz items", "Review AI grammar feedback"],
      timeEst: "20 min",
      difficulty: "C1 Advanced",
      xp: 150,
      coins: 25
    },
    reading: {
      titleUz: "CEFR Reading Passage & Mistake Analysis",
      titleEn: "CEFR Reading Passage & Mistake Analysis",
      whyNeededUz: "CEFR imtihonida beriladigan murakkab ilmiy va akademik matnlarni belgilangan vaqt ichida tez va aniq tushunishni ta'minlaydi.",
      whyNeededEn: "Trains speed reading, passage scanning, and distractor avoidance under strict exam timer conditions.",
      howToUz: "Matnni o'qing, 18 daqiqalik taymer bilan savollarga javob bering va xatolar ustida AI izohi bilan ishlang.",
      howToEn: "Read the C1 text, complete the timed multiple-choice quiz, and analyze wrong answer explanations.",
      examplesUz: ["Paragraph 2 da berilgan sabab-oqibat bog'liqligini topish."],
      examplesEn: ["Identifying cause-and-effect logical connections in paragraph 2."],
      commonMistakesUz: ["Savolni sinchkovlik bilan o'qimasdan shoshmasdan variant belgilash."],
      commonMistakesEn: ["Rushing through choices without verifying line-by-line evidence in the text."],
      goalUz: "Reading Part testini vaqtida bajarib, Mistake Journal ga qayd etish.",
      goalEn: "Finish the Reading passage quiz within time limit and record mistakes.",
      targetUz: "Barcha savollarga to'g'ri javob topish.",
      targetEn: "Achieve 85%+ accuracy.",
      checklistUz: ["Matnni sinchkovlik bilan o'qish", "Savollarni taymer bilan ishlash", "Xatolarni daftarga tahlil qilish"],
      checklistEn: ["Read passage carefully", "Answer questions before timer expires", "Log mistakes to Notebook"],
      timeEst: "25 min",
      difficulty: "C1 Hard",
      xp: 200,
      coins: 30
    },
    listening: {
      titleUz: "CEFR Listening & Shadowing Voice Recording",
      titleEn: "CEFR Listening & Shadowing Voice Recording",
      whyNeededUz: "Akademik muloqot va leksiyalarni birinchi marta eshitgandayoq tushunish hamda talaffuzni Shadowing orqali charxlaydi.",
      whyNeededEn: "Builds auditory processing speed and refines native-like C1 rhythm through sentence shadowing.",
      howToUz: "3 bosqich: Matnsiz eshitish, Pauzada tahlil qilish va Transcript orqali ovoz yozib Shadowing qilish.",
      howToEn: "3 stages: Listen without transcript, pause analysis, and record voice shadowing key sentences.",
      examplesUz: ["Lektor urg'u bergan akademik tushunchani takrorlash."],
      examplesEn: ["Shadowing the precise intonation of academic lecture highlights."],
      commonMistakesUz: ["Aaudio so'zlarini eshitayotib transcriptga ortiqcha suyanib qolish."],
      commonMistakesEn: ["Relying exclusively on the written transcript without active listening."],
      goalUz: "Audio test javoblarini topshirish va Shadowing ovozli yozuvini yuklash.",
      goalEn: "Pass audio quiz and record shadowing voice practice.",
      targetUz: "Shadowing da 80%+ talaffuz balli.",
      targetEn: "Obtain 80%+ pronunciation score.",
      checklistUz: ["Audioni transcript-siz tinglash", "Savollarni belgilash", "Shadowing ovozini yozish"],
      checklistEn: ["Listen without transcript first", "Complete comprehension questions", "Record voice shadowing"],
      timeEst: "20 min",
      difficulty: "C1 Upper",
      xp: 200,
      coins: 30
    },
    writing: {
      titleUz: "CEFR Essay Task 1.1 / 1.2 & GROQ AI Band",
      titleEn: "CEFR Essay Task 1.1 / 1.2 & GROQ AI Band",
      whyNeededUz: "Mavzuni akademik standartda ochib berish, dalillash va murakkab grammatik tuzilmalardan foydalana olishni rivojlantiradi.",
      whyNeededEn: "Trains logical essay structuring, cohesive paragraphing, and academic lexical range evaluated against official CEFR rubrics.",
      howToUz: "Insho mavzusini o'qing, kamida 250 (yoki 150) so'zlik insho yozing va GROQ AI dan rasmiy Band bahosini oling.",
      howToEn: "Draft essay according to prompt (min 250 words), submit for instant GROQ AI criterion band evaluation.",
      examplesUz: ["It is widely asserted that tertiary education constitutes an indispensable cornerstone..."],
      examplesEn: ["It is widely asserted that tertiary education constitutes an indispensable cornerstone..."],
      commonMistakesUz: ["Bir xil oddiy so'zlarni takrorlayverish va paragraphing (xatboshilar) ni unutish."],
      commonMistakesEn: ["Repetitive basic vocabulary and failing to maintain logical paragraph flow."],
      goalUz: "Talab qilingan so'z soniga mos insho topshirish.",
      goalEn: "Submit complete essay matching minimum word count constraints.",
      targetUz: "AI tomonidan C1/C2 Band bahosini qo'lga kiritish.",
      targetEn: "Achieve C1 or higher band score.",
      checklistUz: ["Promptni va structured rejani o'rganish", "Inshoni taymerda yozish", "GROQ AI xulosasini ko'rib chiqish"],
      checklistEn: ["Analyze prompt & structure guide", "Draft essay within word limits", "Review GROQ AI Band feedback"],
      timeEst: "30 min",
      difficulty: "C1 Master",
      xp: 300,
      coins: 40
    },
    speaking: {
      titleUz: "CEFR Speaking Test & AI Pronunciation Feedback",
      titleEn: "CEFR Speaking Test & AI Pronunciation Feedback",
      whyNeededUz: "Nutqdagi ikkilanishlar (hesitation) va pauzalarni yo'qotib, spontan javob berish ishonchini va ravonlikni ta'minlaydi.",
      whyNeededEn: "Eliminates speech anxiety, refines intonation, and ensures 2-minute uninterrupted speech fluency.",
      howToUz: "2 daqiqalik taymer bilan berilgan mavzuda nutq so'zlang va ovozingizni yozib AI tahlilini oling.",
      howToEn: "Speak continuously on the random topic for 2 minutes, record voice, and view AI fluency scores.",
      examplesUz: ["From my personal vantage point, taking everything into consideration..."],
      examplesEn: ["From my personal vantage point, taking everything into consideration..."],
      commonMistakesUz: ["Nutq jarayonida uzoq vaqt pauza qilish yoki o'zbekcha o'ylash."],
      commonMistakesEn: ["Frequent long pauses and translating sentences mentally in native language."],
      goalUz: "2 daqiqalik audio yozuvni to'liq topshirish.",
      goalEn: "Complete full 2-minute continuous audio recording.",
      targetUz: "Fluency score 8.0+ va Confidence 85%+.",
      targetEn: "Achieve 8.0+ fluency score and 85%+ confidence.",
      checklistUz: ["Tayyorgarlik taymerini kuzatish", "2 minut davomida uzluksiz gapirish", "AI tahlilini ko'rib chiqish"],
      checklistEn: ["Use preparation time wisely", "Speak for full 2 minutes", "Review AI speech metrics"],
      timeEst: "15 min",
      difficulty: "C1 Master",
      xp: 300,
      coins: 40
    },
    grammar: {
      titleUz: "C1 Advanced Grammar Lesson & Interactive Quiz",
      titleEn: "C1 Advanced Grammar Lesson & Interactive Quiz",
      whyNeededUz: "CEFR insho va nutqida murakkab (Cleft sentences, Inversion, Subjunctive) tuzilmalarni xatosiz ishlatish imkonini beradi.",
      whyNeededEn: "Master complex structural grammar necessary to achieve upper Band scores in writing and speaking.",
      howToUz: "Dars qoidasini o'rganing, misollar bilan tanishing va 100% natija bilan test va gap tuzish mashqini yakunlang.",
      howToEn: "Study formal grammar rules, review academic examples, and complete quiz exercises.",
      examplesUz: ["Had we invested capital earlier, the yield would have been higher."],
      examplesEn: ["Had we invested capital earlier, the yield would have been higher."],
      commonMistakesUz: ["Inverted conditionals da 'If' va 'Had' so'zlarini birga ishlatib qo'yish."],
      commonMistakesEn: ["Combining 'If' together with Inverted auxiliary verbs incorrectly."],
      goalUz: "Grammar darsini va quiz testlarini yakunlash.",
      goalEn: "Master grammar topic and clear quiz with high score.",
      targetUz: "Grammar quizda 100% to'g'ri javob.",
      targetEn: "Achieve 100% quiz accuracy.",
      checklistUz: ["Qoidani diqqat bilan o'qish", "Misollarni tahlil qilish", "Quiz topshirig'ini yakunlash"],
      checklistEn: ["Study core grammar rules", "Analyze academic examples", "Complete interactive quiz"],
      timeEst: "15 min",
      difficulty: "C1 Upper",
      xp: 150,
      coins: 25
    }
  };

  const task = taskDataMap[missionType];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 my-8 text-slate-200 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                TASK DETAIL SPECIFICATION
              </span>
              <h2 className="text-2xl font-black text-white mt-2">
                {language === 'uz' ? task.titleUz : task.titleEn}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800"
            >
              ✕
            </button>
          </div>

          {/* Core Info Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-indigo-400" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500">{language === 'uz' ? 'Vaqt' : 'Time'}</p>
                <p className="text-sm font-bold text-white">{task.timeEst}</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
              <Target className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500">{language === 'uz' ? 'Qiyinchilik' : 'Difficulty'}</p>
                <p className="text-sm font-bold text-white">{task.difficulty}</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
              <Zap className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500">{language === 'uz' ? 'Kutilgan XP' : 'Expected XP'}</p>
                <p className="text-sm font-bold text-amber-300">+{task.xp} XP</p>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
              <BookOpen className="w-5 h-5 text-emerald-400" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500">{language === 'uz' ? 'Tangalar' : 'Coins'}</p>
                <p className="text-sm font-bold text-emerald-300">+{task.coins} Coins</p>
              </div>
            </div>
          </div>

          {/* Sections Grid */}
          <div className="space-y-4 text-sm">
            
            {/* Why Needed */}
            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-1">
              <h4 className="font-extrabold text-indigo-300 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                {language === 'uz' ? "Nima uchun kerak?" : "Why is this essential?"}
              </h4>
              <p className="text-slate-300 leading-relaxed">
                {language === 'uz' ? task.whyNeededUz : task.whyNeededEn}
              </p>
            </div>

            {/* How To Complete */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <h4 className="font-extrabold text-white flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-emerald-400" />
                {language === 'uz' ? "Qanday bajariladi?" : "How to complete?"}
              </h4>
              <p className="text-slate-300 leading-relaxed">
                {language === 'uz' ? task.howToUz : task.howToEn}
              </p>
            </div>

            {/* Goal & Target */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-extrabold uppercase text-amber-400">
                  {language === 'uz' ? "Today's Goal (Maqsad)" : "Today's Goal"}
                </p>
                <p className="text-slate-200 font-medium">
                  {language === 'uz' ? task.goalUz : task.goalEn}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <p className="text-xs font-extrabold uppercase text-purple-400">
                  {language === 'uz' ? "Today's Target (Nishon)" : "Today's Target"}
                </p>
                <p className="text-slate-200 font-medium">
                  {language === 'uz' ? task.targetUz : task.targetEn}
                </p>
              </div>
            </div>

            {/* Common Mistakes */}
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-1">
              <h4 className="font-extrabold text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                {language === 'uz' ? "Tez-tez yo'l qo'yiladigan xatolar (Common Mistakes)" : "Common Mistakes to Avoid"}
              </h4>
              <ul className="list-disc list-inside text-rose-200/90 space-y-1">
                {((language === 'uz' ? task.commonMistakesUz : task.commonMistakesEn) || []).map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            </div>

            {/* Checklist */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <h4 className="font-extrabold text-slate-300">
                {language === 'uz' ? "Bugungi Checklist:" : "Today's Checklist:"}
              </h4>
              <div className="space-y-1.5">
                {((language === 'uz' ? task.checklistUz : task.checklistEn) || []).map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-xs flex items-center justify-center font-bold">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-between border-t border-slate-800 pt-4">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
            >
              {language === 'uz' ? "Yopish" : "Close"}
            </button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                onClose();
                onStartMission(missionType);
              }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-extrabold shadow-lg shadow-indigo-500/25 flex items-center gap-2"
            >
              <span>{language === 'uz' ? "TOPSHIRIQNI BOSHLASH" : "START MISSION NOW"}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
