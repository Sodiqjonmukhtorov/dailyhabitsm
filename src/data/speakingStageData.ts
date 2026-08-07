export interface StagePrepStep {
  dayOfWeekUz: string;
  dayOfWeekEn: string;
  stageTitleUz: string;
  stageTitleEn: string;
  durationMinutes: number;
  taskType: 'understand' | 'vocab' | 'brainstorm' | 'speak_1m' | 'speak_2m' | 'full_mock' | 'final_rehearsal';
  instructionsUz: string[];
  instructionsEn: string[];
  checklistUz: string[];
  checklistEn: string[];
}

export interface ExpansionTechnique {
  id: string;
  titleUz: string;
  titleEn: string;
  phraseUz: string;
  phraseEn: string;
  exampleUz: string;
  exampleEn: string;
  linkingWords: string[];
}

export interface TopicBrainstormPackage {
  topicId: string;
  titleUz: string;
  titleEn: string;
  part: 3;
  bulletPointsUz: string[];
  bulletPointsEn: string[];
  brainstormIdeasUz: string[];
  brainstormIdeasEn: string[];
  usefulVocabulary: Array<{ word: string; meaningUz: string; level: string }>;
  collocations: string[];
  linkingWords: string[];
  highLevelPhrases: string[];
  sampleAnswerB2: string;
  sampleAnswerC1: string;
  personalExamplesUz: string[];
  realLifeExamplesUz: string[];
}

export const SUNDAY_STAGE_ROADMAP: Record<string, StagePrepStep> = {
  'Monday': {
    dayOfWeekUz: 'Dushanba',
    dayOfWeekEn: 'Monday',
    stageTitleUz: '1. Topicni Tushunish va Analiz Klish',
    stageTitleEn: '1. Topic Deconstruction & Understanding',
    durationMinutes: 20,
    taskType: 'understand',
    instructionsUz: [
      "Bugungi Multi Level Speaking Part 3 topicining savolini diqqat bilan o'qib chiqing.",
      "Mavzuning asosiy kalit so'zlarini (keywords) ajratib oling va tahlil qiling.",
      "Ushbu mavzu bo'yicha uzbek va ingliz tilida o'zingiz bilgan 3 ta asosiy yo'nalishni belgiling."
    ],
    instructionsEn: [
      "Carefully read today's Multi-Level Speaking Part 3 topic prompt.",
      "Identify and underline key context keywords and target constraints.",
      "Outline 3 primary angles in English and Uzbek to tackle the presentation."
    ],
    checklistUz: [
      "Topic savolidagi cheklovlarni tushundim",
      "3 ta asosiy yo'nalishni daftarga yozdim",
      "Kalit so'zlar ro'yxatini shakllantirdim"
    ],
    checklistEn: [
      "Understood prompt boundaries and constraints",
      "Noted down 3 main speaking angles",
      "Created initial keyword list"
    ]
  },
  'Tuesday': {
    dayOfWeekUz: 'Seshanba',
    dayOfWeekEn: 'Tuesday',
    stageTitleUz: '2. C1 Vocabulary va Kollokatsiyalar Yig\'ish',
    stageTitleEn: '2. C1 Vocabulary & Collocation Gathering',
    durationMinutes: 25,
    taskType: 'vocab',
    instructionsUz: [
      "Mavzuga oid 10 ta C1 akademik so'z va 5 ta kuchli kollokatsiya yozib oling.",
      "Har bir so'zning sinonimini va biriktiruvchi bog'lovchilarini (linking words) tayyorlang.",
      "So'zlarni daftarga yozib baland ovozda 3 martadan talaffuz qiling."
    ],
    instructionsEn: [
      "Extract 10 C1 academic terms and 5 idiomatic collocations relevant to the topic.",
      "Pair each term with formal linking phrases and discourse markers.",
      "Pronounce every term aloud 3 times with correct stress and intonation."
    ],
    checklistUz: [
      "10 ta C1 so'z tayyorlandi",
      "5 ta kollokatsiya daftarga kiritildi",
      "Talaffuz baland ovozda takrorlandi"
    ],
    checklistEn: [
      "Collected 10 C1 vocabulary words",
      "Mapped 5 topic collocations",
      "Practiced spoken pronunciation aloud"
    ]
  },
  'Wednesday': {
    dayOfWeekUz: 'Chorshanba',
    dayOfWeekEn: 'Wednesday',
    stageTitleUz: '3. G\'oyalarni Brainstorming Qilish va Struktura',
    stageTitleEn: '3. Idea Brainstorming & Structural Notes',
    durationMinutes: 25,
    taskType: 'brainstorm',
    instructionsUz: [
      "7 ta fikrni kengaytirish texnikasidan foydalanib g'oyalarni rivojlantiring (Sabab, Misol, Taqqoslash va h.k.).",
      "2 daqiqalik nutq uchun Mind Map (Fikrlar xaritasi) chizing.",
      "O'zingizning shaxsiy tajribangiz va real hayotiy misollardan 2 tasini biriktiring."
    ],
    instructionsEn: [
      "Apply the 7 Non-Stop Expansion Techniques (Reason, Example, Comparison, etc.).",
      "Draw a clean mind-map structuring the 2-minute speech flow.",
      "Integrate 2 authentic real-life or personal anecdotal illustrations."
    ],
    checklistUz: [
      "7 ta texnika bo'yicha fikrlar yozildi",
      "Mind map diagrammasi tuzildi",
      "Real hayotiy misollar tayyorlandi"
    ],
    checklistEn: [
      "Applied 7 expansion techniques",
      "Constructed a visual Mind Map",
      "Integrated real-life personal examples"
    ]
  },
  'Thursday': {
    dayOfWeekUz: 'Payshanba',
    dayOfWeekEn: 'Thursday',
    stageTitleUz: '4. 1 Minutlik To\'xtovsiz Gapirish Mashqi',
    stageTitleEn: '4. 1-Minute Non-Stop Speech Sprint',
    durationMinutes: 20,
    taskType: 'speak_1m',
    instructionsUz: [
      "Timer ni 60 soniyaga qo'ying va daftarga qaramasdan gapiring.",
      "To'xtab qolmaslikka harakat qiling, agar g'oya tugasa 'Giving reason' yoki 'Comparison' texnikasini ishlating.",
      "Ovozingizni diktofonga yozib oling va tahlil qiling."
    ],
    instructionsEn: [
      "Set a 60-second countdown timer and speak fluently without looking at notes.",
      "Avoid pauses; if stuck, immediately transition using 'Giving Reasons' or 'Comparison'.",
      "Record your audio response and analyze hesitation markers."
    ],
    checklistUz: [
      "60 soniyalik timer bilan nutq so'zlandi",
      "Audio diktofonga yozib olindi",
      "Xatolar va pause lar tahlil qilindi"
    ],
    checklistEn: [
      "Completed 60-second timed speech",
      "Audio recorded on phone",
      "Analyzed pauses and grammar accuracy"
    ]
  },
  'Friday': {
    dayOfWeekUz: 'Juma',
    dayOfWeekEn: 'Friday',
    stageTitleUz: '5. 2 Minutlik To\'liq Nutq Mashqi',
    stageTitleEn: '5. Full 2-Minute Monologue Sprint',
    durationMinutes: 25,
    taskType: 'speak_2m',
    instructionsUz: [
      "Multi Level Speaking Part 3 standarti bo'yicha to'liq 2 daqiqa to'xtovsiz gapiring.",
      "Kirish (Introduction), 3 ta asosiy Nuqta va Yakuniy Xulosa (Conclusion) strukturasini saqlang.",
      "Ovoz balandligi, intonatsiya va nigoh tayyorgarligiga e'tibor bering."
    ],
    instructionsEn: [
      "Deliver a complete 2-minute non-stop monologue matching Multi-Level Part 3 criteria.",
      "Maintain strict structure: Intro, 3 Main Arguments, and Final Conclusion.",
      "Focus on vocal projection, natural intonation, and confident posture."
    ],
    checklistUz: [
      "To'liq 2 minut gapirildi",
      "Kirish va xulosa aniq qilindi",
      "Intonatsiya va sur'at nazorat qilindi"
    ],
    checklistEn: [
      "Spoke continuously for 2 full minutes",
      "Delivered intro and conclusive summary",
      "Maintained clear vocal projection"
    ]
  },
  'Saturday': {
    dayOfWeekUz: 'Shanba',
    dayOfWeekEn: 'Saturday',
    stageTitleUz: '6. To\'liq Sahnagacha Bo\'lgan Repetitsiya (Full Mock Practice)',
    stageTitleEn: '6. Full Dress Rehearsal & Mock Stage Practice',
    durationMinutes: 30,
    taskType: 'full_mock',
    instructionsUz: [
      "Oyna qarshisida yoki xonada tik turgan holda 2 daqiqalik nutqni namoyish qiling.",
      "Tana tili (body language), qo'l harakatlari va nigoh kontaktini mashq qiling.",
      "Barcha C1 so'zlar va iboralardan kamida 5 tasini nutqda muvaffaqiyatli qo'llang."
    ],
    instructionsEn: [
      "Stand up facing a mirror or room space and deliver the monologue physically.",
      "Incorporate assertive body language, hand gestures, and direct eye contact.",
      "Ensure at least 5 targeted C1 vocabulary terms are naturally embedded."
    ],
    checklistUz: [
      "Tik turib oyna qarshisida gapirildi",
      "Tana tili va qo'l harakatlari mashq qilindi",
      "5 ta C1 so'z nutqqa kiritildi"
    ],
    checklistEn: [
      "Spoke standing up in front of mirror",
      "Practiced body language & eye contact",
      "Embedded 5 C1 target vocabulary words"
    ]
  },
  'Sunday': {
    dayOfWeekUz: 'Yakshanba',
    dayOfWeekEn: 'Sunday',
    stageTitleUz: '7. Ota-onalar Oldida Sahnaga Chiqish (Final Rehearsal & Live Stage)',
    stageTitleEn: '7. Sunday Parent Stage Presentation (Live Performance)',
    durationMinutes: 30,
    taskType: 'final_rehearsal',
    instructionsUz: [
      "Ota-onangiz yoki yaqinlaringizni taklif qiling va ularning oldida sahnada turgandek so'zlang.",
      "1 minut tayyorgarlik ko'rib, 2 daqiqa davomida ingliz tilida erkin, ravon va ishonch bilan nutq so'zlang.",
      "Tugagach, ulardan fikr-mulohaza (feedback) oling va ilovada 'Sahnaga chiqdim' tugmasini bosing."
    ],
    instructionsEn: [
      "Gather your parents or family members in the room as your live audience.",
      "Take 1 minute prep, then deliver your 2-minute English stage presentation with complete confidence.",
      "Receive live applause/feedback and click 'Completed Stage Performance' in the app!"
    ],
    checklistUz: [
      "Ota-onalar zalga yig'ildi",
      "1 minut prep + 2 minut sahnada nutq so'zlandi",
      "Fikr-mulohazalar olindi va nishonlandi"
    ],
    checklistEn: [
      "Audience assembled in person",
      "Delivered 2-minute live stage speech",
      "Received feedback and celebrated milestone"
    ]
  }
};

export const EXPANSION_TECHNIQUES: ExpansionTechnique[] = [
  {
    id: 'reason',
    titleUz: '1. Sabab Aytish (Giving Reasons)',
    titleEn: '1. Giving Reasons',
    phraseUz: 'Bu hodisaning asosiy sababi shundaki...',
    phraseEn: 'The primary underlying factor behind this phenomenon is that...',
    exampleUz: 'Nima uchun insonlar xorijda o\'qishni xohlashadi? Asosiy sababi, sifatli ta\'lim va xalqaro tajriba olishdir.',
    exampleEn: 'Why do young people study abroad? The primary underlying factor is access to world-class research facilities and global career mobility.',
    linkingWords: ['Because of', 'Due to the fact that', 'Owing to', 'The fundamental reason being']
  },
  {
    id: 'example',
    titleUz: '2. Misol Berish (Providing Examples)',
    titleEn: '2. Providing Concrete Examples',
    phraseUz: 'Buni tushuntirish uchun real bir misol keltiradigan bo\'lsam...',
    phraseEn: 'To substantiate this point with a real-life instance...',
    exampleUz: 'Masalan, O\'zbekistonda raqamli IT parklarining tashkil etilishi yoshlar bandligini keskin oshirdi.',
    exampleEn: 'To substantiate this point, the rise of IT hubs in Tashkent has directly boosted youth employment opportunities.',
    linkingWords: ['For instance', 'To illustrate this', 'A prime case in point is', 'As an illustration']
  },
  {
    id: 'experience',
    titleUz: '3. Shaxsiy Tajriba Aytish (Sharing Personal Experience)',
    titleEn: '3. Personal Anecdote & Experience',
    phraseUz: 'Mening shaxsiy tajribamdan kelib chiqib aytadigan bo\'lsam...',
    phraseEn: 'Speaking from my own firsthand experience...',
    exampleUz: 'Shaxsiy tajribamda, kunlik ingliz tili marafoni menga so\'z boyligimni 2 baravar oshirishga yordam berdi.',
    exampleEn: 'Speaking from my own experience, maintaining a rigorous daily preparation schedule doubled my expressive fluency.',
    linkingWords: ['In my personal experience', 'Having personally encountered this', 'From my own perspective', 'As I have witnessed firsthand']
  },
  {
    id: 'comparison',
    titleUz: '4. Taqqoslash (Comparing Past & Present)',
    titleEn: '4. Past vs. Present Comparison',
    phraseUz: 'Ilgari holat boshqacha edi, hozirda esa...',
    phraseEn: 'Whereas in previous decades..., in modern contemporary society...',
    exampleUz: 'Ilgari insonlar kutubxonaga borishardi, hozirda esa ma\'lumotlarni internetdan lahzalarda olishadi.',
    exampleEn: 'Whereas in previous decades students relied entirely on physical libraries, modern learners access instantly digitized repositories.',
    linkingWords: ['In contrast to', 'Unlike in the past', 'On the flip side', 'Whereas previously']
  },
  {
    id: 'advantages',
    titleUz: '5. Afzalligini Aytish (Highlighting Advantages)',
    titleEn: '5. Highlighting Benefits & Advantages',
    phraseUz: 'Buning eng katta afzalliklaridan biri shundaki...',
    phraseEn: 'One of the most undeniable benefits associated with this is...',
    exampleUz: 'Masofaviy ta\'limning katta afzalligi - vaqtni tejash va dunyoning istalgan nuqtasida tahsil olish imkoniyatidir.',
    exampleEn: 'One of the most undeniable benefits of digital education is the elimination of geographical commuting constraints.',
    linkingWords: ['A distinct advantage is', 'On the positive spectrum', 'Furthermore, a major benefit is', 'Crucially, it offers']
  },
  {
    id: 'disadvantages',
    titleUz: '6. Kamchiligini Aytish (Acknowledging Disadvantages)',
    titleEn: '6. Addressing Potential Drawbacks',
    phraseUz: 'Biroq, buni salbiy oqibatlari ham yo\'q emas, masalan...',
    phraseEn: 'On the other hand, an obvious caveat or drawback that must be addressed is...',
    exampleUz: 'Ekran qarshisida ko\'p o\'tirish esa ko\'zni toliqtirishi va jismoniy faollikni kamaytirishi mumkin.',
    exampleEn: 'On the other hand, prolonged screen time risks causing visual fatigue and sedentary health issues.',
    linkingWords: ['Conversely, a drawback is', 'An obvious downside resides in', 'On the downside', 'Notwithstanding these benefits']
  },
  {
    id: 'conclusion',
    titleUz: '7. Xulosa Qilish (Summarizing & Concluding)',
    titleEn: '7. Summarizing & Final Verdict',
    phraseUz: 'Xulosa qilib aytganda, barcha omillarni hisobga olsak...',
    phraseEn: 'All things considered, taking every perspective into account...',
    exampleUz: 'Xulosa qilib aytganda, zamonaviy texnologiyalar to\'g\'ri ishlatilsa insoniyat taraqqiyotining dvigateli hisoblanadi.',
    exampleEn: 'All things considered, when harnessed responsibly, digital innovation remains an indispensable driver of human progress.',
    linkingWords: ['To sum up', 'In conclusion', 'All things considered', 'Taking everything into consideration']
  }
];

export const SAMPLE_STAGE_TOPICS: TopicBrainstormPackage[] = [
  {
    topicId: 'topic_edu_ai',
    titleUz: '1-Mavzu: Ta\'limda Sun\'iy Intelekt va Kelajak Maktablari',
    titleEn: 'Topic 1: Artificial Intelligence in Education & Future Schools',
    part: 3,
    bulletPointsUz: [
      "Maktablarda AI texnologiyalarini joriy etishning ijobiy tomonlari",
      "O'qituvchilar va sun'iy intelekt o'rtasidagi hamkorlik",
      "O'quvchilarning mustaqil fikrlashiga salbiy ta'siri bormi?"
    ],
    bulletPointsEn: [
      "The positive impacts of integrating AI tools in modern classrooms",
      "Synergy between human educators and artificial intelligence",
      "Potential risks regarding students' independent critical thinking"
    ],
    brainstormIdeasUz: [
      "AI har bir o'quvchining o'zlashtirish tezligiga qarab shaxsiy ta'lim dasturini tuzib beradi.",
      "O'qituvchilar ma'muriy topshiriqlardan ozod bo'lib, o'quvchilar bilan muloqotga ko'proq vaqt ajratadi.",
      "Biroq, tayyor insholarni AI ga yozdirib olish o'quvchilar miyasini dangasa qilib qo'yishi mumkin."
    ],
    brainstormIdeasEn: [
      "AI creates adaptive, personalized learning pathways tailored to individual cognitive paces.",
      "Educators are liberated from administrative grading tasks to focus on mentorship and emotional support.",
      "Over-reliance on automated text generation risks eroding students' analytical problem-solving skills."
    ],
    usefulVocabulary: [
      { word: "Adaptive learning", meaningUz: "Moslashuvchan ta'lim tizimi", level: "C1" },
      { word: "Pedagogical innovation", meaningUz: "Pedagogik yangilik/innovatsiya", level: "C1" },
      { word: "Cognitive engagement", meaningUz: "Zehniy faollik/ishtirok", level: "C1" },
      { word: "Automated evaluation", meaningUz: "Avtomatik baholash", level: "B2" }
    ],
    collocations: ["Pivotal role in education", "Foster critical thinking", "Fulfill academic potential", "Paradigmatic shift"],
    linkingWords: ["Consequently", "Furthermore", "In stark contrast", "From a pedagogical standpoint"],
    highLevelPhrases: [
      "It is widely acknowledged that AI serves as a catalyst for educational transformation.",
      "Rather than replacing human teachers, technology functions as an empowering assistant."
    ],
    sampleAnswerB2: "In my opinion, AI in education is very good. It helps students learn faster and check homework. Teachers can save time. But students should not cheat using AI.",
    sampleAnswerC1: "From my perspective, integrating artificial intelligence into contemporary education represents a monumental paradigmatic shift. Crucially, adaptive AI algorithms personalize learning content according to each student's cognitive pace. While critics argue that automated tools might compromise independent analytical thinking, I firmly believe that when deployed responsibly, AI elevates human pedagogical efficacy rather than diminishing it.",
    personalExamplesUz: [
      "O'zim ingliz tili va insho yozishda AI yordamida grammatik xatolarimni tahlil qilib boraman.",
      "Mening maktabdagi do'stlarim qiyin misollarni tushunish uchun AI yordamchilaridan foydalanishadi."
    ],
    realLifeExamplesUz: [
      "O'zbekistonda One Million Uzbek Coders loyihasida onlayn avtomatlashgan platformalar orqali yoshlar kodlashni o'rganmoqda.",
      "Stenford va Garvard universitetlarida AI tutorlar barcha talabalarga 24/7 yordam bermoqda."
    ]
  },
  {
    topicId: 'topic_health_habits',
    titleUz: '2-Mavzu: Yoshlar O\'rtasida Sog\'lom Turmush Tarzi va Jismoniy Tarbiya',
    titleEn: 'Topic 2: Promoting Healthy Lifestyle & Exercise Among Youth',
    part: 3,
    bulletPointsUz: [
      "Zamonaviy yoshlar nega kam harakat bo'lib qolmoqda?",
      "Kunlik mashq va proteinli ovqatlanishning xotiraga ta'siri",
      "Davlat va oila tomonidan sportni targ'ib qilish usullari"
    ],
    bulletPointsEn: [
      "Why modern youth tend to adopt sedentary screen-bound habits",
      "The direct impact of daily exercise and balanced nutrition on cognitive memory",
      "Effective family and policy measures to encourage active physical habits"
    ],
    brainstormIdeasUz: [
      "Smartfonlar va kompyuter o'yinlari yoshlarni ko'chada harakat qilishdan uzib qo'ymoqda.",
      "Ertalabki badantarbiiya va to'g'ri oqsil (protein) qabul qilish miyaga qon aylanishini oshiradi.",
      "Ota-onalar o'z shaxsiy o'rnagi orqali farzandlarini sportga qiziqtirishlari kerak."
    ],
    brainstormIdeasEn: [
      "Digital screen immersion breeds a sedentary lifestyle among teenagers.",
      "Physical exercise triggers neurogenesis and enhances oxygenation to the brain.",
      "Parents must model healthy routines rather than relying solely on verbal instruction."
    ],
    usefulVocabulary: [
      { word: "Sedentary lifestyle", meaningUz: "Kamharakat turmush tarzi", level: "B2" },
      { word: "Neuroplasticity", meaningUz: "Miyaning moslashuvchanligi", level: "C2" },
      { word: "Cognitive stamina", meaningUz: "Aqliy chidamlilik", level: "C1" },
      { word: "Nutritional intake", meaningUz: "Ozuqaviy moddalar qabuli", level: "B2" }
    ],
    collocations: ["Promote physical well-being", "Combat sedentary tendencies", "Enhance cognitive stamina", "Holistic health strategy"],
    linkingWords: ["Undoubtedly", "Moreover", "On the other hand", "Taking all factors into consideration"],
    highLevelPhrases: [
      "Physical fitness and mental acuity are inextricably linked.",
      "Establishing healthy daily habits early in youth lays the foundation for lifelong longevity."
    ],
    sampleAnswerB2: "Sport is very important for young people. Today many kids sit with phones all day. Eating good protein and doing 20 minutes workout helps them stay healthy.",
    sampleAnswerC1: "Undoubtedly, cultivating robust health habits among youth is vital for both physical longevity and academic excellence. In contemporary society, prolonged exposure to digital screens has unfortunately fostered a widespread sedentary trend. By incorporating structured daily exercise—such as targeted morning workouts and adequate nutritional protein—students can significantly bolster cerebral blood flow and cognitive stamina.",
    personalExamplesUz: [
      "O'zim har kuni ertalab workout mashqlarini bajarib, protein ichganimdan keyin dars qilish menga katta energiya beradi.",
      "Kunlik 30 soniyalik plank va push-up lar aqliy toliqishni zudlik bilan oladi."
    ],
    realLifeExamplesUz: [
      "O'zbekistonda 5 tashabbus doirasida mahallalarda workout va sport maydonchalari barpo etilmoqda.",
      "Xalqaro tadqiqotlar ko'rsatishicha, har kuni 20 minut mashq qiladigan o'quvchilar imtihonlarda 15% yuqori ball olishadi."
    ]
  }
];
