import { Achievement } from '../types';

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_start',
    titleUz: '🚀 Qadam Tashlandi',
    titleEn: '🚀 First Step Taken',
    descriptionUz: '30 kunlik CEFR Hardcore chaqiriqni boshladingiz!',
    descriptionEn: 'Started the 30-Day CEFR Hardcore Challenge!',
    icon: '🚀'
  },
  {
    id: 'ach_day1',
    titleUz: '🔥 Day 1 Complete',
    titleEn: '🔥 Day 1 Victor',
    descriptionUz: 'Birinchi kunning barakali 7 ta missiyasini tugatdingiz.',
    descriptionEn: 'Successfully cleared all 7 daily missions on Day 1.',
    icon: '🔥'
  },
  {
    id: 'ach_streak3',
    titleUz: '⚡ 3 Kunlik Alanga',
    titleEn: '⚡ 3-Day Spark',
    descriptionUz: 'Ketma-ket 3 kun barcha darslarni bajardingiz.',
    descriptionEn: 'Maintained a perfect 3-day consecutive streak.',
    icon: '⚡'
  },
  {
    id: 'ach_streak7',
    titleUz: '🛡️ Bitta Hafta Chidamlilik',
    titleEn: '🛡️ One Week Mastery',
    descriptionUz: '7 kun biror marta ham dars qoldirmay o\'tdingiz!',
    descriptionEn: 'Completed 7 full days without missing a single lesson!',
    icon: '🛡️'
  },
  {
    id: 'ach_streak14',
    titleUz: '⚔️ Yarim Yozilgan Natija',
    titleEn: '⚔️ Halfway Master',
    descriptionUz: '14 kunlik streak! CEFR B2/C1 sari dadil odim.',
    descriptionEn: 'Hit a 14-day streak! Crushing B2/C1 readiness.',
    icon: '⚔️'
  },
  {
    id: 'ach_streak30',
    titleUz: '🏆 30 Kunlik CEFR Afsonasi',
    titleEn: '🏆 30-Day Legend',
    descriptionUz: '30 kunning birontasini ham qoldirmay C1 CEFR challenge g\'olibi bo\'ldingiz!',
    descriptionEn: 'Conquered all 30 days without failing! True C1 Master.',
    icon: '👑'
  },
  {
    id: 'ach_vocab100',
    titleUz: '📚 Lexical Beast',
    titleEn: '📚 Lexical Beast',
    descriptionUz: '100 ta C1 darajadagi akademik so\'zni mukammal o\'rgandingiz.',
    descriptionEn: 'Mastered 100 high-level academic C1 vocabulary words.',
    icon: '📚'
  },
  {
    id: 'ach_essay_pro',
    titleUz: '✍️ Essay Grandmaster',
    titleEn: '✍️ Essay Grandmaster',
    descriptionUz: 'AI tomonidan C1/C2 Band baholangan insho yozdingiz.',
    descriptionEn: 'Submitted a C1/C2 Band rated essay verified by GROQ AI.',
    icon: '✍️'
  },
  {
    id: 'ach_voice_master',
    titleUz: '🎙️ Fluent Orator',
    titleEn: '🎙️ Fluent Orator',
    descriptionUz: 'Speaking va Shadowing audio topshiriqlarini topshirdingiz.',
    descriptionEn: 'Completed Speaking audio recordings with high fluency scores.',
    icon: '🎙️'
  },
  {
    id: 'ach_coin_1000',
    titleUz: '💰 Tanga Qiroli',
    titleEn: '💰 Coin Tycoon',
    descriptionUz: '1000 ta oltin coin yig\'dingiz!',
    descriptionEn: 'Accumulated 1,000 golden coins from completed missions!',
    icon: '💰'
  },
  {
    id: 'ach_secret_night',
    titleUz: "🌙 Tungi Bag'ri kenglik (Maxfiy)",
    titleEn: '🌙 Midnight Scholar (Secret)',
    descriptionUz: "Soat 00:00 dan keyin bilim olishda davom etdingiz.",
    descriptionEn: 'Studied past midnight for extra mastery!',
    icon: '🌙',
    isSecret: true
  }
];

export const ACHIEVEMENTS_LIST = INITIAL_ACHIEVEMENTS;

