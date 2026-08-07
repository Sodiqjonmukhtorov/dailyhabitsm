import { DayCurriculum, VocabularyWord, TranslationItem, ReadingPassage, ListeningItem, WritingTask, SpeakingTask, GrammarLesson } from '../types';

// Helper to build 30 full days dynamically with structured C1 content
export function getDayCurriculum(dayNum: number): DayCurriculum {
  const dayThemesUz = [
    "Academic Vocabulary & Sentence Architecture",
    "Environment & Global Sustainability",
    "Technology, AI & Human Consciousness",
    "Psychology & Human Behavior",
    "Global Economy & Financial Systems",
    "Education & Modern Learning Paradigms",
    "Art, Culture & Philosophical Thought",
    "Media, News & Information Literacy",
    "Health, Neuroscience & Human Longevity",
    "Law, Ethics & International Governance",
    "Architecture, Urbanization & Infrastructure",
    "Space Exploration & Modern Physics",
    "Sociology, Diversity & Social Structure",
    "Business Leadership & Innovation",
    "Tourism, Cultural Heritage & Mobility",
    "Workplace Automation & Future Careers",
    "Philosophy & Human Ethics",
    "Linguistics & Language Acquisition",
    "Renewable Energy & Climate Solutions",
    "Cybersecurity & Digital Rights",
    "Genetics, Biotechnology & Bioethics",
    "Consumer Culture & Marketing Science",
    "Diplomacy & Global Conflict Resolution",
    "Cognitive Science & Memory Retention",
    "Macroeconomics & Global Trade",
    "Urban Planning & Smart Cities",
    "Artificial Intelligence in Healthcare",
    "Philosophical Logic & Argumentation",
    "The Future of Human Civilization",
    "Final CEFR Mastery & Exam Readiness"
  ];

  const dayThemesEn = [
    "Academic Vocabulary & Sentence Architecture",
    "Environment & Global Sustainability",
    "Technology, AI & Human Consciousness",
    "Psychology & Human Behavior",
    "Global Economy & Financial Systems",
    "Education & Modern Learning Paradigms",
    "Art, Culture & Philosophical Thought",
    "Media, News & Information Literacy",
    "Health, Neuroscience & Human Longevity",
    "Law, Ethics & International Governance",
    "Architecture, Urbanization & Infrastructure",
    "Space Exploration & Modern Physics",
    "Sociology, Diversity & Social Structure",
    "Business Leadership & Innovation",
    "Tourism, Cultural Heritage & Mobility",
    "Workplace Automation & Future Careers",
    "Philosophy & Human Ethics",
    "Linguistics & Language Acquisition",
    "Renewable Energy & Climate Solutions",
    "Cybersecurity & Digital Rights",
    "Genetics, Biotechnology & Bioethics",
    "Consumer Culture & Marketing Science",
    "Diplomacy & Global Conflict Resolution",
    "Cognitive Science & Memory Retention",
    "Macroeconomics & Global Trade",
    "Urban Planning & Smart Cities",
    "Artificial Intelligence in Healthcare",
    "Philosophical Logic & Argumentation",
    "The Future of Human Civilization",
    "Final CEFR Mastery & Exam Readiness"
  ];

  // Selected C1 vocabulary pool for day
  const vocabPool: VocabularyWord[] = [
    {
      id: `v1_${dayNum}`,
      word: "Ubiquitous",
      cefrLevel: "C1",
      phonetic: "/juːˈbɪk.wɪ.təs/",
      meaningUz: "Har yerda mavjud, hamma joyda uchraydigan",
      meaningEn: "Present, appearing, or found everywhere",
      synonyms: ["Omnipresent", "Pervasive", "Universal"],
      antonyms: ["Rare", "Scarce", "Infrequent"],
      collocations: ["ubiquitous presence", "become ubiquitous", "ubiquitous technology"],
      exampleSentences: [
        "Smartphones have become ubiquitous in modern urban societies.",
        "The ubiquitous nature of social media influences contemporary youth culture."
      ],
      speakingContext: "When discussing modern technological advancements in CEFR Speaking Part 3."
    },
    {
      id: `v2_${dayNum}`,
      word: "Exacerbate",
      cefrLevel: "C1",
      phonetic: "/ɪɡˈzæs.ə.beɪt/",
      meaningUz: "Yomonlashtirmoq, keskinlashtirmoq",
      meaningEn: "Make a problem, bad situation, or negative feeling worse",
      synonyms: ["Aggravate", "Worsen", "Intensify"],
      antonyms: ["Alleviate", "Ameliorate", "Mitigate"],
      collocations: ["exacerbate the crisis", "further exacerbate", "exacerbate tension"],
      exampleSentences: [
        "Uncontrolled carbon emissions continue to exacerbate global climate instability.",
        "Delaying structural reforms will only exacerbate current economic vulnerabilities."
      ],
      speakingContext: "Useful in CEFR Essay writing to describe negative cause-and-effect relationships."
    },
    {
      id: `v3_${dayNum}`,
      word: "Plausible",
      cefrLevel: "B2",
      phonetic: "/ˈplɔː.zə.bəl/",
      meaningUz: "Ishoqchali, mantiqan to'g'ri ko'rinadigan",
      meaningEn: "Seeming reasonable or probable",
      synonyms: ["Credible", "Feasible", "Believable"],
      antonyms: ["Implausible", "Unlikely", "Dubious"],
      collocations: ["plausible explanation", "highly plausible", "plausible scenario"],
      exampleSentences: [
        "Researchers presented a plausible hypothesis regarding the ancient settlement's decline.",
        "Without plausible empirical evidence, the theory remains purely speculative."
      ],
      speakingContext: "Excellent for evaluating arguments in Reading and Speaking Part 3."
    },
    {
      id: `v4_${dayNum}`,
      word: "Scrutinize",
      cefrLevel: "C1",
      phonetic: "/ˈskruː.tɪ.naɪz/",
      meaningUz: "Sinchkovlik bilan o'rganmoq / tekshirmoq",
      meaningEn: "Examine or inspect closely and thoroughly",
      synonyms: ["Inspect", "Analyze", "Evaluate"],
      antonyms: ["Ignore", "Overlook", "Neglect"],
      collocations: ["closely scrutinize", "scrutinize evidence", "scrutinize proposals"],
      exampleSentences: [
        "Audit committees must rigorously scrutinize financial disclosures before publishing.",
        "Environmental policy impacts should be thoroughly scrutinized by independent scholars."
      ],
      speakingContext: "Crucial for writing C1 task 2 essays discussing policy evaluation."
    },
    {
      id: `v5_${dayNum}`,
      word: "Paradigm",
      cefrLevel: "C1",
      phonetic: "/ˈpær.ə.daɪm/",
      meaningUz: "Model, namuna, nazariy qarashlar tizimi",
      meaningEn: "A typical example or pattern of something; a model",
      synonyms: ["Archetype", "Benchmark", "Standard"],
      antonyms: ["Anomaly", "Deviation"],
      collocations: ["paradigm shift", "dominant paradigm", "new paradigm"],
      exampleSentences: [
        "The shift towards artificial intelligence represents a paradigm shift in software development.",
        "Educational institutions must adopt a new learning paradigm centered on critical inquiry."
      ],
      speakingContext: "Key academic term for essays on education and technology."
    },
    {
      id: `v6_${dayNum}`,
      word: "Paramount",
      cefrLevel: "C1",
      phonetic: "/ˈpær.ə.maʊnt/",
      meaningUz: "Oliy darajada muhim, birinchi darajali",
      meaningEn: "More important than anything else; supreme",
      synonyms: ["Preeminent", "Critical", "Vital"],
      antonyms: ["Trivial", "Insignificant", "Secondary"],
      collocations: ["paramount importance", "paramount consideration", "of paramount value"],
      exampleSentences: [
        "Ensuring data security is of paramount importance for healthcare institutions.",
        "In international negotiations, maintaining diplomatic stability remains paramount."
      ],
      speakingContext: "Perfect upgrade for 'very important' in Writing and Speaking."
    },
    {
      id: `v7_${dayNum}`,
      word: "Meticulous",
      cefrLevel: "C1",
      phonetic: "/məˈtɪk.jə.ləs/",
      meaningUz: "Pishiq, mayda-chuyda detallarigacha e'tiborli",
      meaningEn: "Showing great attention to detail; very careful and precise",
      synonyms: ["Painstaking", "Thorough", "Conscientious"],
      antonyms: ["Careless", "Slapdash", "Negligent"],
      collocations: ["meticulous attention", "meticulous planning", "meticulous research"],
      exampleSentences: [
        "The archaeological excavation required meticulous planning to preserve delicate artifacts.",
        "Her meticulous preparation enabled her to achieve a band score of C2 in CEFR."
      ],
      speakingContext: "Ideal when describing work habits or scientific methods."
    },
    {
      id: `v8_${dayNum}`,
      word: "Disparate",
      cefrLevel: "C1",
      phonetic: "/ˈdɪs.pər.ət/",
      meaningUz: "Mutlaqo har xil, bir-biridan tubdan farqlanuvchi",
      meaningEn: "Essentially different in kind; not allowing comparison",
      synonyms: ["Diverse", "Heterogeneous", "Distinct"],
      antonyms: ["Homogeneous", "Identical", "Uniform"],
      collocations: ["disparate elements", "disparate cultures", "disparate findings"],
      exampleSentences: [
        "The committee attempted to synthesize disparate views into a coherent reform proposal.",
        "Global trade connects economically disparate regions under unified framework agreements."
      ],
      speakingContext: "Useful in Writing Task 1 and Task 2 synthesis."
    },
    {
      id: `v9_${dayNum}`,
      word: "Ambiguous",
      cefrLevel: "B2",
      phonetic: "/æmˈbɪɡ.ju.əs/",
      meaningUz: "Ikki ma'noli, noaniq",
      meaningEn: "Open to more than one interpretation; not having one obvious meaning",
      synonyms: ["Equivocal", "Vague", "Indistinct"],
      antonyms: ["Explicit", "Clear", "Unambiguous"],
      collocations: ["ambiguous statement", "highly ambiguous", "ambiguous wording"],
      exampleSentences: [
        "The legal clause contained ambiguous wording that led to prolonged disputes.",
        "Scientists avoided drawing definitive conclusions from ambiguous initial test results."
      ],
      speakingContext: "Great for criticizing arguments in Reading & Writing."
    },
    {
      id: `v10_${dayNum}`,
      word: "Elucidate",
      cefrLevel: "C1",
      phonetic: "/iˈluː.sɪ.deɪt/",
      meaningUz: "Oydinlashtirmoq, batafsil tushuntirib bermoq",
      meaningEn: "Make something clear; explain",
      synonyms: ["Clarify", "Explicate", "Illuminate"],
      antonyms: ["Obscure", "Confuse", "Complicate"],
      collocations: ["elucidate the mechanisms", "elucidate a concept", "further elucidate"],
      exampleSentences: [
        "The lecturer used detailed case studies to elucidate complex macroeconomic principles.",
        "Future research is necessary to elucidate the precise neurological cause of the condition."
      ],
      speakingContext: "Formal replacement for 'explain' in writing and academic discourse."
    },
    {
      id: `v11_${dayNum}`,
      word: "Pragmatic",
      cefrLevel: "B2",
      phonetic: "/præɡˈmæt.ɪk/",
      meaningUz: "Amaliy, havayi emas, real hayotga asoslangan",
      meaningEn: "Dealing with things sensibly and realistically based on practical considerations",
      synonyms: ["Practical", "Realistic", "Sensible"],
      antonyms: ["Idealistic", "Impractical", "Theoretical"],
      collocations: ["pragmatic approach", "pragmatic solution", "pragmatic policy"],
      exampleSentences: [
        "Policy makers adopted a pragmatic strategy to balance economic growth with environmental protection.",
        "Rather than relying on abstract theories, the team devised a pragmatic operational plan."
      ],
      speakingContext: "Excellent descriptor for problem-solving essays."
    },
    {
      id: `v12_${dayNum}`,
      word: "Profound",
      cefrLevel: "C1",
      phonetic: "/prəˈfaʊnd/",
      meaningUz: "Lal-tubli, chuqur, ulkan ta'sirga ega",
      meaningEn: "Very great or intense; having deep knowledge or insight",
      synonyms: ["Deep", "Far-reaching", "Significant"],
      antonyms: ["Superficial", "Shallow", "Trivial"],
      collocations: ["profound impact", "profound change", "profound implication"],
      exampleSentences: [
        "The industrial revolution exerted a profound impact on demographic urbanization patterns.",
        "Her philosophical treatise contains profound insights into human morality."
      ],
      speakingContext: "Very high impact word for essay introductions and conclusions."
    },
    {
      id: `v13_${dayNum}`,
      word: "Imperative",
      cefrLevel: "C1",
      phonetic: "/ɪmˈper.ə.tɪv/",
      meaningUz: "Muvaffaqiyat uchun shart va zarur bo'lgan",
      meaningEn: "Of vital importance; crucial",
      synonyms: ["Vital", "Crucial", "Essential"],
      antonyms: ["Optional", "Unnecessary"],
      collocations: ["it is imperative that", "moral imperative", "economic imperative"],
      exampleSentences: [
        "It is imperative that governments invest heavily in sustainable infrastructure immediately.",
        "Protecting natural biodiversity is an environmental imperative for future generations."
      ],
      speakingContext: "Strong persuasive term for C1 Speaking and Writing conclusions."
    },
    {
      id: `v14_${dayNum}`,
      word: "Coherent",
      cefrLevel: "B2",
      phonetic: "/kəʊˈhɪə.rənt/",
      meaningUz: "Mantiqan bir-biriga bog'liq va tushunarli",
      meaningEn: "Logical and consistent; forming a unified whole",
      synonyms: ["Articulate", "Consistent", "Logical"],
      antonyms: ["Incoherent", "Disjointed", "Inconsistent"],
      collocations: ["coherent argument", "coherent strategy", "coherent framework"],
      exampleSentences: [
        "The candidate presented a coherent argument supported by empirical statistical data.",
        "Without a coherent policy, energy transition efforts will remain fragmented."
      ],
      speakingContext: "Directly relates to the CEFR marking criteria 'Coherence and Cohesion'."
    },
    {
      id: `v15_${dayNum}`,
      word: "Cognitive",
      cefrLevel: "C1",
      phonetic: "/ˈkɒɡ.nə.tɪv/",
      meaningUz: "Miyaning bilish va fikrlash faoliyatiga oid",
      meaningEn: "Relating to cognition; mental processes of perception and judgment",
      synonyms: ["Intellectual", "Mental", "Perceptual"],
      antonyms: ["Physical", "Emotional"],
      collocations: ["cognitive development", "cognitive decline", "cognitive load"],
      exampleSentences: [
        "Bilingualism has been shown to enhance cognitive flexibility and problem-solving skills.",
        "Excessive screen time may impair cognitive focus among young students."
      ],
      speakingContext: "Academic term for education and psychology topics."
    },
    {
      id: `v16_${dayNum}`,
      word: "Disseminate",
      cefrLevel: "C1",
      phonetic: "/dɪˈsem.ɪ.neɪt/",
      meaningUz: "Keng tarqatmoq (ma'lumot, g'oya, bilimni)",
      meaningEn: "Spread or disperse (information, knowledge, or news) widely",
      synonyms: ["Propagate", "Promulgate", "Broadcast"],
      antonyms: ["Suppress", "Withhold", "Conceal"],
      collocations: ["disseminate information", "disseminate research findings", "widely disseminate"],
      exampleSentences: [
        "The organization utilizes digital platforms to disseminate educational resources globally.",
        "Public health authorities must rapidly disseminate accurate medical advice during crises."
      ],
      speakingContext: "Formal replacement for 'share' or 'spread' in academic writing."
    },
    {
      id: `v17_${dayNum}`,
      word: "Formidable",
      cefrLevel: "C1",
      phonetic: "/fɔːˈmɪd.ə.bəl/",
      meaningUz: "Ulkan va kuchli hayrat va cho'chish uyg'otuvchi",
      meaningEn: "Inspiring fear or respect through being impressively large or powerful",
      synonyms: ["Daunting", "Impressive", "Redoubtable"],
      antonyms: ["Weak", "Insignificant", "Feeble"],
      collocations: ["formidable challenge", "formidable opponent", "formidable obstacle"],
      exampleSentences: [
        "Overcoming global economic inflation presents a formidable task for modern central banks.",
        "The research team made impressive strides against a formidable array of technical hurdles."
      ],
      speakingContext: "Great for describing complex challenges in Speaking Part 3."
    },
    {
      id: `v18_${dayNum}`,
      word: "Inadvertently",
      cefrLevel: "C1",
      phonetic: "/ˌɪn.ədˈvɜː.tənt.li/",
      meaningUz: "Tasodifan, bexosdan, e'tiborsizlik oqibatida",
      meaningEn: "Without intention; accidentally",
      synonyms: ["Unintentionally", "Accidentally", "Involuntarily"],
      antonyms: ["Deliberately", "Intentionally", "Purposefully"],
      collocations: ["inadvertently cause", "inadvertently disclose", "inadvertently omit"],
      exampleSentences: [
        "Flaws in the algorithm inadvertently reinforced existing historical socio-economic biases.",
        "By leaving the document unprotected, confidential information was inadvertently exposed."
      ],
      speakingContext: "Essential for discussing unintended consequences in task 2 essays."
    },
    {
      id: `v19_${dayNum}`,
      word: "Exemplify",
      cefrLevel: "C1",
      phonetic: "/ɪɡˈzem.plɪ.faɪ/",
      meaningUz: "Yorqin misol bo'la olmoq, namunasi bo'lmoq",
      meaningEn: "Be a typical example of",
      synonyms: ["Illustrate", "Demonstrate", "Epitomize"],
      antonyms: ["Misrepresent", "Contradict"],
      collocations: ["exemplify the trend", "clearly exemplify", "exemplify success"],
      exampleSentences: [
        "This project exemplifies how collaborative urban design can rejuvenate neglected neighborhoods.",
        "Her rapid promotion exemplifies the meritocratic ethos of the technology firm."
      ],
      speakingContext: "Ideal for replacing 'show' or 'give an example' in C1 essays."
    },
    {
      id: `v20_${dayNum}`,
      word: "Intrinsic",
      cefrLevel: "C1",
      phonetic: "/ɪnˈtrɪn.zɪk/",
      meaningUz: "Ichki, ajralmas, mahsulot yoki tushunchaning o'ziga xos xususiyati",
      meaningEn: "Belonging naturally; essential",
      synonyms: ["Inherent", "Innate", "Fundamental"],
      antonyms: ["Extrinsic", "Acquired", "External"],
      collocations: ["intrinsic value", "intrinsic motivation", "intrinsic quality"],
      exampleSentences: [
        "Education possesses intrinsic value that extends far beyond immediate financial returns.",
        "Curiosity is an intrinsic component of scientific discovery and critical inquiry."
      ],
      speakingContext: "Sophisticated descriptor for intrinsic motivation and core values."
    }
  ];

  const translations: TranslationItem[] = [
    {
      id: `t1_${dayNum}`,
      sourceUz: "Atrof-muhitni muhofaza qilish hukumatlarning birinchi darajali mas'uliyati hisoblanadi.",
      targetEn: "Environmental protection is considered a paramount responsibility of governments.",
      grammarFocus: "Passive voice with C1 vocabulary (paramount)",
      hint: "Use 'paramount responsibility'"
    },
    {
      id: `t2_${dayNum}`,
      sourceUz: "To'g'ridan-to'g'ri islohotlar o'tkazilmas ekan, iqtisodiy inqiroz yanada chuqurlashadi.",
      targetEn: "Unless direct reforms are implemented, the economic crisis will further exacerbate.",
      grammarFocus: "Conditional clause with 'unless'",
      hint: "Use 'exacerbate' for worsen"
    },
    {
      id: `t3_${dayNum}`,
      sourceUz: "Sun'iy intellekt sohasidagi so'nggi yutuqlar insoniyat hayotiga ulkan ta'sir ko'rsatdi.",
      targetEn: "Recent breakthroughs in artificial intelligence have exerted a profound impact on human life.",
      grammarFocus: "Present Perfect + C1 collocation 'exerted a profound impact'",
      hint: "Use 'profound impact'"
    },
    {
      id: `t4_${dayNum}`,
      sourceUz: "Raqamli texnologiyalar barcha zamonaviy xodimlardan uzluksiz o'rganishni talab qiladi.",
      targetEn: "Digital technologies mandate continuous learning from all modern employees.",
      grammarFocus: "Mandate + Gerund / Noun clause",
      hint: "Use 'mandate' or 'require'"
    },
    {
      id: `t5_${dayNum}`,
      sourceUz: "Aynan shu ilmiy kashfiyot tibbiyot sohasida yangi davrni boshlab berdi.",
      targetEn: "It was precisely this scientific discovery that inaugurated a new era in medicine.",
      grammarFocus: "Cleft sentence structure (It was ... that ...)",
      hint: "Inaugurated / initiated"
    },
    {
      id: `t6_${dayNum}`,
      sourceUz: "Hujjatdagi ikki ma'noli iboralar sud muhokamasiga sabab bo'ldi.",
      targetEn: "The ambiguous wording in the document triggered judicial litigation.",
      grammarFocus: "Complex C1 Noun Phrase",
      hint: "Ambiguous wording"
    },
    {
      id: `t7_${dayNum}`,
      sourceUz: "Mutaxassislar ushbu taklifni sinchkovlik bilan tekshirishlari shart.",
      targetEn: "Experts must rigorously scrutinize this proposal.",
      grammarFocus: "Modals + C1 Adverb + Verb",
      hint: "Rigorously scrutinize"
    },
    {
      id: `t8_${dayNum}`,
      sourceUz: "Mavzu bo'yicha turlicha qarashlarni yagona konsepsiyaga birlashtirish zarur.",
      targetEn: "It is necessary to synthesize disparate viewpoints on the subject into a single concept.",
      grammarFocus: "Infinitive structure + 'synthesize disparate viewpoints'",
      hint: "Synthesize disparate"
    },
    {
      id: `t9_${dayNum}`,
      sourceUz: "Agarda infratuzilmaga o'z vaqtida investitsiya kiritilganida, yo'llardagi muammo hal bo'lardi.",
      targetEn: "Had timely investment been made into infrastructure, the road problem would have been resolved.",
      grammarFocus: "Inverted 3rd Conditional (Had + Subject + Past Participle)",
      hint: "Start with 'Had timely investment...'"
    },
    {
      id: `t10_${dayNum}`,
      sourceUz: "Tadqiqotchilar muammoning zamirida turgan sabablarni batafsil oydinlashtirishdi.",
      targetEn: "Researchers elucidated the underlying causes of the problem in detail.",
      grammarFocus: "Past simple + 'elucidate underlying causes'",
      hint: "Elucidate underlying causes"
    },
    {
      id: `t11_${dayNum}`,
      sourceUz: "Jamiyatda o'zaro ishonch bo'lmasa, har qanday iqtisodiy model samarasiz bo'lib qoladi.",
      targetEn: "Without mutual trust in society, any economic model remains ineffective.",
      grammarFocus: "Prepositional clause 'Without...'",
      hint: "Mutual trust"
    },
    {
      id: `t12_${dayNum}`,
      sourceUz: "Loyiha muvaffaqiyatining garovi - puxta va doimiy rejalashtirishdir.",
      targetEn: "The cornerstone of the project's success lies in meticulous and ongoing planning.",
      grammarFocus: "C1 Metaphorical collocation 'cornerstone lies in'",
      hint: "Cornerstone / Meticulous"
    },
    {
      id: `t13_${dayNum}`,
      sourceUz: "O'quvchilarning fikrlash doirasini kengaytirish zamonaviy ta'limning asosiy maqsadi hisoblanadi.",
      targetEn: "Broadening students' cognitive horizons constitutes the primary objective of modern education.",
      grammarFocus: "Gerund subject + 'constitutes'",
      hint: "Broadening cognitive horizons"
    },
    {
      id: `t14_${dayNum}`,
      sourceUz: "Ma'lumotlarning tezkor tarqalishi jamoatchilik fikriga keskin ta'sir o'tkazmoqda.",
      targetEn: "The rapid dissemination of information is exerting a drastic influence on public opinion.",
      grammarFocus: "Continuous aspect + Noun phrase subject",
      hint: "Rapid dissemination"
    },
    {
      id: `t15_${dayNum}`,
      sourceUz: "Hukumat amaliy va real yechimlarni ma'qul ko'rishi lozim.",
      targetEn: "The government ought to favor pragmatic and realistic solutions.",
      grammarFocus: "Ought to + C1 vocabulary",
      hint: "Pragmatic solutions"
    },
    {
      id: `t16_${dayNum}`,
      sourceUz: "Shaharsozlikda ekologik muvozanatni saqlash kechiktirib bo'lmas zaruriyatdir.",
      targetEn: "Maintaining ecological equilibrium in urban planning is an undeniable imperative.",
      grammarFocus: "Gerund subject + 'undeniable imperative'",
      hint: "Ecological equilibrium"
    },
    {
      id: `t17_${dayNum}`,
      sourceUz: "Xatolarini tan olish rahbarning zaifligi emas, balki kuchi belgisidir.",
      targetEn: "Acknowledging one's errors is not a sign of weakness, but rather a testament to strength.",
      grammarFocus: "Not X, but rather Y construction",
      hint: "A testament to strength"
    },
    {
      id: `t18_${dayNum}`,
      sourceUz: "Kompaniya global bozordagi o'rnini mustahkamlash uchun yangi strategiyani e'lon qildi.",
      targetEn: "The enterprise unveiled a novel strategy to consolidate its market position worldwide.",
      grammarFocus: "Infinitive of purpose + 'consolidate market position'",
      hint: "Unveiled / consolidate"
    },
    {
      id: `t19_${dayNum}`,
      sourceUz: "Shubhali dalillarga suyanib xulosa chiqarish xatarli hisoblanadi.",
      targetEn: "Drawing conclusions based on dubious evidence is considered hazardous.",
      grammarFocus: "Gerund phrase subject",
      hint: "Dubious evidence"
    },
    {
      id: `t20_${dayNum}`,
      sourceUz: "Ilm-fan va texnologiyalar uyg'unligi insoniyat kelajagini belgilab beradi.",
      targetEn: "The synergy between science and technology determines the trajectory of human civilization.",
      grammarFocus: "C1 vocabulary 'synergy' and 'trajectory'",
      hint: "Synergy / Trajectory"
    }
  ];

  const readingPassage: ReadingPassage = {
    id: `r_${dayNum}`,
    titleUz: `CEFR Reading Part ${((dayNum - 1) % 5) + 1}: ${dayThemesUz[(dayNum - 1) % 30]}`,
    titleEn: `CEFR Reading Part ${((dayNum - 1) % 5) + 1}: ${dayThemesEn[(dayNum - 1) % 30]}`,
    part: (((dayNum - 1) % 5) + 1) as 1 | 2 | 3 | 4 | 5,
    timeLimitMinutes: 18,
    content: `The paradigm of global urban infrastructure is currently undergoing an unprecedented metamorphosis. For centuries, cities evolved organically around trade arterial routes, riverbanks, and industrial manufacturing nodes. However, the contemporary convergence of rapid population growth, climate volatility, and ubiquitous digital telecommunications has forced urban planners to abandon conventional blueprints in favor of highly integrated 'smart city' eco-frameworks.

Primary among these emerging imperatives is the drastic reduction of systemic energy waste. Buildings account for approximately 40% of global greenhouse gas emissions. Traditional architectural practices prioritized initial construction costs over long-term thermodynamic efficiency, resulting in structures that inadvertently bleed thermal energy. In contrast, modern sustainable architecture incorporates passive solar principles, photovoltaic cladding, and AI-driven automated HVAC systems that dynamically adjust temperature profiles according to real-time spatial occupancy.

Furthermore, transportation infrastructure is experiencing a parallel revolution. The twentieth-century obsession with private combustion-engine vehicles generated unsustainable traffic congestion and severe atmospheric pollution. Metropolitan authorities from Seoul to Copenhagen are now prioritizing multi-modal transit networks. By consolidating autonomous electric shuttles, dedicated bicycle superhighways, and subterranean hyper-transit corridors, these municipalities aim to minimize transit friction while reclaiming urban pavement for green pedestrian parks.

Nevertheless, critics caution that technological optimism must be tempered with pragmatic socio-economic scrutiny. The deployment of sensor-dense surveillance networks necessary for smart infrastructure raises profound questions regarding citizen privacy and data governance. Without robust legislative guardrails, urban data ecosystems risk becoming instruments of corporate exploitation or state surveillance. Furthermore, the substantial financial capital required for smart transitions threatens to widen the chasm between affluent global metropolises and economically underdeveloped regional hubs. Thus, the ultimate success of future cities will depend not merely on algorithmic efficiency, but on their capacity to cultivate equitable, human-centric communities.`,
    questions: [
      {
        id: `rq1_${dayNum}`,
        questionUz: "Matnga ko'ra, an'anaviy me'morchilikning asosiy kamchiligi nimada bo'lgan?",
        questionEn: "According to the passage, what was the primary flaw of traditional architectural practices?",
        options: [
          "A) High initial aesthetic maintenance costs",
          "B) Prioritizing upfront construction expenditure over long-term energy efficiency",
          "C) Inability to withstand severe climate volatility",
          "D) Over-reliance on photovoltaic solar cladding"
        ],
        correctIndex: 1,
        explanationUz: "Matnning 2-xatboshida: 'Traditional architectural practices prioritized initial construction costs over long-term thermodynamic efficiency' deb aniq ko'rsatilgan.",
        explanationEn: "Paragraph 2 explicitly states that traditional practices prioritized initial construction costs over thermodynamic efficiency."
      },
      {
        id: `rq2_${dayNum}`,
        questionUz: "'Metamorphosis' so'zining ushbu matndagi ma'nosi qaysi javobga teng?",
        questionEn: "What does the word 'metamorphosis' in paragraph 1 closest mean?",
        options: [
          "A) Gradual stagnation",
          "B) Complete structural transformation",
          "C) Temporary financial decline",
          "D) Minor policy adjustment"
        ],
        correctIndex: 1,
        explanationUz: "'Metamorphosis' bu tubdan o'zgarish va yangilanish (structural transformation) degan ma'noni anglatadi.",
        explanationEn: "'Metamorphosis' refers to an unprecedented structural transformation."
      },
      {
        id: `rq3_${dayNum}`,
        questionUz: "Aqlli shaharlar infratuzilmasiga nisbatan qanday xavf va xavotir bildirildi?",
        questionEn: "What potential threat is highlighted regarding sensor-dense smart infrastructure?",
        options: [
          "A) Complete failure of electric vehicle batteries",
          "B) Citizen privacy risks and data exploitation without legal guardrails",
          "C) Reduction in public transit passenger capacity",
          "D) Incompatibility with solar panels"
        ],
        correctIndex: 1,
        explanationUz: "Oxirgi xatboshida sensor tarmoqlari inson maxfiyligi (citizen privacy) va ma'lumotlar xavfsizligiga xavf tug'dirishi aytilgan.",
        explanationEn: "Paragraph 4 warns that sensor networks raise profound questions regarding citizen privacy and data governance."
      },
      {
        id: `rq4_${dayNum}`,
        questionUz: "Zamonaviy shahar transport tizimining asosiy maqsadi nima?",
        questionEn: "What is the overarching goal of modern multi-modal transit networks?",
        options: [
          "A) To promote private luxury vehicle usage",
          "B) To minimize transit friction and reclaim urban land for green spaces",
          "C) To eliminate subterranean corridors",
          "D) To increase highway tolls"
        ],
        correctIndex: 1,
        explanationUz: "3-xatboshida 'aim to minimize transit friction while reclaiming urban pavement for green pedestrian parks' deyilgan.",
        explanationEn: "Paragraph 3 notes municipal efforts aim to minimize transit friction while reclaiming pavement for green parks."
      }
    ]
  };

  const listeningItem: ListeningItem = {
    id: `l_${dayNum}`,
    titleUz: `CEFR Listening Comprehension & Shadowing: Day ${dayNum}`,
    titleEn: `CEFR Listening Comprehension & Shadowing: Day ${dayNum}`,
    transcript: `Welcome to today's academic lecture on cognitive neuroplasticity and language acquisition. For decades, traditional neuroscientists maintained the dogma that the human adult brain was a static, unalterable organ once critical childhood developmental windows closed. However, ground-breaking neuroimaging studies over the past decade have utterly shattered this misconception. 

We now understand that neuroplasticity—the brain's innate capacity to reorganize its neural pathways in response to novel learning stimuli—remains operational throughout an individual's lifetime. When an adult undertakes the intense cognitive challenge of mastering a complex foreign language, such as English at a C1 or C2 level, profound structural alterations occur within the cerebral cortex. 

Specifically, MRI scans reveal measurable increases in gray matter density within the left parietal cortex and enhanced white matter integrity connecting the bilateral language centers. Furthermore, bilingually active adults exhibit a significantly delayed onset of age-related cognitive decline compared to monolingual peers. In essence, language learning serves as the ultimate cognitive workout, fortifying executive control networks against neural degeneration.`,
    questions: [
      {
        id: `lq1_${dayNum}`,
        questionUz: "Eski neyroilm gipotezasiga ko'ra katak miya haqida qanday xato tushuncha mavjud edi?",
        questionEn: "What outdated belief did traditional neuroscientists hold regarding the adult brain?",
        options: [
          "A) The adult brain possesses infinite neural plasticity",
          "B) The adult brain was a static, unalterable organ after childhood",
          "C) Gray matter decreases when learning languages",
          "D) Monolinguals have better memory retention"
        ],
        correctIndex: 1,
        explanationUz: "Lektor 'traditional neuroscientists maintained the dogma that the human adult brain was a static, unalterable organ' deb ta'kidladi.",
        explanationEn: "The speaker specifically notes the old dogma was that the adult brain was a static, unalterable organ."
      },
      {
        id: `lq2_${dayNum}`,
        questionUz: "Til o'rganish miyada qanday jismoniy o'zgarishlarga olib kelishi aniqlandi?",
        questionEn: "What physical alteration in the brain is observed during high-level adult language learning?",
        options: [
          "A) Decrease in white matter connections",
          "B) Increased gray matter density in the left parietal cortex",
          "C) Reduction in overall blood circulation",
          "D) Shrinkage of executive function centers"
        ],
        correctIndex: 1,
        explanationUz: "Leksiyada 'measurable increases in gray matter density within the left parietal cortex' ko'rsatilgan.",
        explanationEn: "MRI scans reveal measurable increases in gray matter density in the left parietal cortex."
      }
    ],
    shadowingSentences: [
      "Neuroplasticity is the brain's innate capacity to reorganize its neural pathways.",
      "When an adult masters a foreign language, profound structural alterations occur in the cerebral cortex.",
      "Language learning serves as the ultimate cognitive workout, fortifying executive control networks."
    ]
  };

  const writingTask: WritingTask = {
    id: `w_${dayNum}`,
    taskType: dayNum % 2 === 1 ? 'Task 1.2' : 'Task 1.1',
    titleUz: `CEFR Writing Essay: ${dayThemesUz[(dayNum - 1) % 30]}`,
    titleEn: `CEFR Writing Essay: ${dayThemesEn[(dayNum - 1) % 30]}`,
    promptUz: dayNum % 2 === 1 
      ? "Ba'zi mutaxassislar barcha oliy ta'lim muassasalari bepul bo'lishi va davlat tomonidan to'liq moliyalashtirilishi kerak deb hisoblashadi. Boshqalar esa bu sifat va talabalar mas'uliyatini tushirib yuboradi deydi. Har ikki nuqtai nazarni tahlil qiling va o'z munosabatingizni bering (kamida 250 so'z)."
      : "Raqamli texnologiyalar va masofaviy ish tizimining rivojlanishi shaharlarda transport yuklamasini va atrof-muhit ifloslanishini qanchalik kamaytirganini ko'rsatuvchi hisobot tayyorlang (kamida 150 so'z).",
    promptEn: dayNum % 2 === 1
      ? "Some educational experts argue that higher education should be free for all students and entirely state-funded. Others contend that this reduces university quality and student accountability. Discuss both views and give your own reasoned opinion (minimum 250 words)."
      : "Summarize the statistical trends regarding how remote employment and digital connectivity have impacted urban traffic congestion and atmospheric carbon emissions (minimum 150 words).",
    suggestedStructure: [
      "Introduction: Paraphrase prompt + Thesis statement with roadmap",
      "Body Paragraph 1: Arguments for state funding / digital reduction with evidence",
      "Body Paragraph 2: Counter-arguments and quality / infrastructure considerations",
      "Conclusion: Restate position using C1 cohesive vocabulary"
    ],
    minWords: dayNum % 2 === 1 ? 250 : 150,
    sampleAnswer: `It is widely asserted that tertiary education constitutes an indispensable cornerstone of social mobility and economic prosperity. While a school of thought advocates for universal state-funded higher education, critics argue that such a policy compromises educational excellence and student commitment. This essay will critically evaluate both perspectives before advancing a nuanced conclusion.

Proponents of fully funded university tuition emphasize the principle of meritocracy. When academic advancement is contingent upon financial capital rather than intellectual capacity, systemic socio-economic inequality is perpetuated. State subsidies democratize access, enabling talented individuals from impoverished backgrounds to pursue demanding fields such as medicine and engineering. Furthermore, a highly educated workforce boosts national productivity and innovation, generating tax revenues that ultimately offset initial public expenditure.

Conversely, opponents caution against the fiscal burden imposed on taxpayers. Maintaining world-class laboratories, library infrastructure, and competitive professorial salaries requires immense revenue. If higher education becomes entirely free, universities may face budgetary deficits, leading to over-crowded lecture halls and diminished research output. Moreover, when students bear a direct financial stake in their education, they demonstrate greater academic discipline and career urgency.

In conclusion, while universal free tuition presents fiscal challenges, the long-term societal dividends of an educated populace are paramount. Governments should implement income-contingent loans and merit-based grants to ensure no deserving student is hindered by financial barriers.`
  };

  const speakingTask: SpeakingTask = {
    id: `s_${dayNum}`,
    part: (((dayNum - 1) % 3) + 1) as 1 | 2 | 3,
    topicUz: `CEFR Speaking Part ${((dayNum - 1) % 3) + 1}: ${dayThemesUz[(dayNum - 1) % 30]}`,
    topicEn: `CEFR Speaking Part ${((dayNum - 1) % 3) + 1}: ${dayThemesEn[(dayNum - 1) % 30]}`,
    questions: [
      "How has technology transformed communication habits in your community over the past decade?",
      "What are the primary disadvantages of relying solely on digital media for news?",
      "In what ways can international cooperation mitigate global environmental challenges?"
    ],
    prepTimeSeconds: 60,
    speakTimeSeconds: 120,
    samplePointUz: "Boshlanishida 'From my personal vantage point...' yoki 'It is widely acknowledged that...' iboralaridan unumli foydalaning. Nutqda aniq C1 collocations ishlatiling.",
    samplePointEn: "Utilize advanced discourse markers such as 'Notwithstanding the fact that...' or 'Taking everything into consideration...' to maintain smooth C1 coherence."
  };

  const grammarLesson: GrammarLesson = {
    id: `g_${dayNum}`,
    topicUz: dayNum % 4 === 1 ? "Inverted Conditionals (Had I known, Should you require)" : dayNum % 4 === 2 ? "C1 Cleft Sentences (It was X that Y / What I admire is)" : dayNum % 4 === 3 ? "Advanced Passive Structures & Nominalization" : "Subjunctive Mood & Complex Relative Clauses",
    topicEn: dayNum % 4 === 1 ? "Inverted Conditionals (Had I known, Should you require)" : dayNum % 4 === 2 ? "C1 Cleft Sentences (It was X that Y / What I admire is)" : dayNum % 4 === 3 ? "Advanced Passive Structures & Nominalization" : "Subjunctive Mood & Complex Relative Clauses",
    cefrLevel: "C1",
    explanationUz: "Inverted Conditionals bu shart gipotezalarini yanada rasmiy va akademik uslubda ifodalash shaklidir. 'If' so'zi tushirib qoldirilib, yordamchi fe'l (Had, Were, Should) ega oldiga o'tkaziladi.",
    explanationEn: "Inverted Conditionals omit 'if' and place the auxiliary verb (Had, Were, Should) before the subject to create formal C1 emphasis.",
    rules: [
      "1st Conditional: 'If you need help' -> 'Should you require assistance...'",
      "2nd Conditional: 'If I were in your position' -> 'Were I to be in your position...'",
      "3rd Conditional: 'If we had implemented reforms' -> 'Had we implemented reforms...'"
    ],
    examples: [
      "Had the government intervened earlier, the economic crisis would have been averted.",
      "Should you require further clarification, do not hesitate to contact our department.",
      "Were climate change to accelerate, coastal metropolises would face unprecedented flooding."
    ],
    commonMistakes: [
      "Do NOT use 'If' together with Inversion (Wrong: 'If had I known').",
      "Ensure double past participle agreement in inverted 3rd conditionals."
    ],
    quizQuestions: [
      {
        id: `gq1_${dayNum}`,
        questionUz: "Qaysi gap to'g'ri shakllantirilgan Inverted 3rd Conditional hisoblanadi?",
        questionEn: "Which sentence accurately uses the Inverted 3rd Conditional?",
        options: [
          "A) If had we invested money, we would win.",
          "B) Had we invested capital earlier, the yield would have been higher.",
          "C) Were we invest capital, yield is higher.",
          "D) Should we have invested, we win."
        ],
        correctIndex: 1,
        explanationUz: "'Had + Subject + Past Participle' 3rd conditional inversion formulasi to'g'ri qo'llanilgan.",
        explanationEn: "'Had + Subject + Past Participle' correctly forms the inverted third conditional."
      },
      {
        id: `gq2_${dayNum}`,
        questionUz: "'If you need further details, call us' gapini Inverted shaklga o'tkazing:",
        questionEn: "Transform 'If you need further details, call us' into formal C1 Inversion:",
        options: [
          "A) Had you needed further details, call us.",
          "B) Should you require further details, please contact us.",
          "C) Were you needing details, call us.",
          "D) If should you need details, call us."
        ],
        correctIndex: 1,
        explanationUz: "'Should + Subject + Base Verb' birinchi tur shart ellementining rasmiy shaklidir.",
        explanationEn: "'Should + Subject + Verb' correctly inverts the first conditional."
      }
    ]
  };

  return {
    dayNumber: dayNum,
    themeUz: dayThemesUz[(dayNum - 1) % 30],
    themeEn: dayThemesEn[(dayNum - 1) % 30],
    vocabulary: vocabPool,
    translations: translations,
    reading: readingPassage,
    listening: listeningItem,
    writing: writingTask,
    speaking: speakingTask,
    grammar: grammarLesson
  };
}
