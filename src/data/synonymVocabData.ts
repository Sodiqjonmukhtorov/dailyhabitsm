import { VocabularyWord } from '../types';

export interface SynonymStudyMethod {
  recommendedTime: string;
  durationMinutes: number;
  stepsUz: {
    recall: string;
    sentence: string;
    speaking: string;
    selfTest: string;
  };
  stepsEn: {
    recall: string;
    sentence: string;
    speaking: string;
    selfTest: string;
  };
}

export const SYNONYM_STUDY_GUIDE: SynonymStudyMethod = {
  recommendedTime: "08:30 - 09:00 yoki Kursdan keyin 11:30 - 12:00",
  durationMinutes: 30,
  stepsUz: {
    recall: "1. So'z va uning sinonimini o'qib, o'zbekcha ma'nosini eslashga harakat qiling.",
    sentence: "2. Har bir sinonim uchun 2 ta murakkab akademik gap (Complex Sentence) tuzing.",
    speaking: "3. So'zni 1 ta Multi-Level Speaking javobining iborasida baland ovozda aytib ko'ring.",
    selfTest: "4. O'zingizni sinash uchun uzbekcha ma'nosini berkitib, sinonimini xotiradan yozing."
  },
  stepsEn: {
    recall: "1. Read the word & its synonym, then attempt active recall of its exact nuance.",
    sentence: "2. Formulate 2 C1-level complex sentences utilizing the target synonym.",
    speaking: "3. Speak out loud 1 contextual response incorporating the word naturally.",
    selfTest: "4. Cover the English term and recall the target synonym purely from Uzbek definitions."
  }
};

// Returns 20 high-value C1/C2 Synonym words for each day (Day 1..30)
export function getDaily20Synonyms(dayNum: number): VocabularyWord[] {
  const baseSeed = (dayNum - 1) * 20;

  const C1_WORDS_POOL: Array<Omit<VocabularyWord, 'id'>> = [
    {
      word: "Ubiquitous",
      cefrLevel: "C1",
      phonetic: "/juːˈbɪk.wɪ.təs/",
      meaningUz: "Hamma joyda uchraydigan, juda keng tarqalgan",
      meaningEn: "Present, appearing, or found everywhere",
      synonyms: ["Omnipresent", "Pervasive", "Widespread", "Universal"],
      antonyms: ["Rare", "Scarce", "Infrequent"],
      collocations: ["Ubiquitous feature", "Ubiquitous presence", "Ubiquitous influence"],
      exampleSentences: [
        "Digital smartphones have become ubiquitous in modern urban societies.",
        "The ubiquitous nature of social media alters human communication patterns."
      ],
      speakingContext: "In my country, smart payment apps are ubiquitous across all retail sectors."
    },
    {
      word: "Pragmatic",
      cefrLevel: "C1",
      phonetic: "/præɡˈmæt.ɪk/",
      meaningUz: "Amaliy xulosa chiqaradigan, real yondashuvchi",
      meaningEn: "Dealing with things sensibly and realistically",
      synonyms: ["Practical", "Rational", "Realistic", "Sensible"],
      antonyms: ["Idealistic", "Impractical", "Speculative"],
      collocations: ["Pragmatic approach", "Pragmatic solution", "Pragmatic attitude"],
      exampleSentences: [
        "We need a pragmatic approach rather than adhering strictly to abstract ideology.",
        "Her pragmatic decision-making saved the project from imminent bankruptcy."
      ],
      speakingContext: "When faced with strict deadlines, taking a pragmatic stance is vital."
    },
    {
      word: "Exacerbate",
      cefrLevel: "C1",
      phonetic: "/ɪɡˈzæs.ə.beɪt/",
      meaningUz: "Yomonlashtirmoq, og'irlashtirmoq (muammoni)",
      meaningEn: "To make a problem, bad situation, or negative feeling worse",
      synonyms: ["Aggravate", "Worsen", "Intensify", "Compound"],
      antonyms: ["Alleviate", "Mitigate", "Ameliorate"],
      collocations: ["Exacerbate tension", "Exacerbate climate crisis", "Exacerbate inequality"],
      exampleSentences: [
        "Heavy industrial emissions threaten to exacerbate regional air pollution.",
        "Lack of sleep will severely exacerbate cognitive decline during high-stress exams."
      ],
      speakingContext: "Ignoring public transport infrastructure will exacerbate traffic congestion in major cities."
    },
    {
      word: "Mitigate",
      cefrLevel: "C1",
      phonetic: "/ˈmɪt.ɪ.ɡeɪt/",
      meaningUz: "Yumshatmoq, ta'sirini kamaytirmoq",
      meaningEn: "Make less severe, serious, or painful",
      synonyms: ["Alleviate", "Assuage", "Reduce", "Moderate"],
      antonyms: ["Exacerbate", "Intensify", "Aggravate"],
      collocations: ["Mitigate risks", "Mitigate impact", "Mitigate damage"],
      exampleSentences: [
        "Constructing flood barriers helps mitigate the destructive impact of heavy rainfall.",
        "Early intervention programs mitigate long-term educational disparities."
      ],
      speakingContext: "To mitigate exam anxiety, candidate should practice under timed conditions regularly."
    },
    {
      word: "Meticulous",
      cefrLevel: "C1",
      phonetic: "/mɪˈtɪk.jə.ləs/",
      meaningUz: "Juda sinchkov, har bir detalga e'tibor beradigan",
      meaningEn: "Showing great attention to detail; very careful and precise",
      synonyms: ["Painstaking", "Fastidious", "Scrupulous", "Thorough"],
      antonyms: ["Careless", "Negligent", "Slapdash"],
      collocations: ["Meticulous research", "Meticulous planning", "Meticulous attention"],
      exampleSentences: [
        "The scientific investigation required meticulous record-keeping over five years.",
        "Her meticulous preparation guaranteed a flawless multi-level speaking presentation."
      ],
      speakingContext: "I pride myself on taking a meticulous approach when drafting formal essays."
    },
    {
      word: "Substmtiate",
      cefrLevel: "C1",
      phonetic: "/səbˈstæn.ʃi.eɪt/",
      meaningUz: "Isbotlab bermoq, dalil bilan tasdiqlamoq",
      meaningEn: "Provide evidence to support or prove the truth of",
      synonyms: ["Corroborate", "Validate", "Verify", "Authenticate"],
      antonyms: ["Refute", "Disprove", "Contradict"],
      collocations: ["Substantiate a claim", "Substantiate findings", "Substantiate allegations"],
      exampleSentences: [
        "Researchers must present empirical data to substantiate their academic claims.",
        "Without concrete evidence, it is impossible to substantiate the hypothesis."
      ],
      speakingContext: "Candidates ought to substantiate their viewpoints with concrete real-life illustrations."
    },
    {
      word: "Compelling",
      cefrLevel: "C1",
      phonetic: "/kəmˈpel.ɪŋ/",
      meaningUz: "Ishontiradigan, o'ziga jalb etadigan darajada kuchli",
      meaningEn: "Evoking interest, attention, or admiration in a powerfully irresistible way",
      synonyms: ["Persuasive", "Captivating", "Convincing", "Engaging"],
      antonyms: ["Unconvincing", "Boring", "Repulsive"],
      collocations: ["Compelling argument", "Compelling evidence", "Compelling story"],
      exampleSentences: [
        "The professor delivered a compelling lecture on artificial neural networks.",
        "There is compelling reason to invest heavily in renewable wind energy."
      ],
      speakingContext: "I found the speaker's arguments remarkably compelling and well-reasoned."
    },
    {
      word: "Paradigm",
      cefrLevel: "C2",
      phonetic: "/ˈpær.ə.daɪm/",
      meaningUz: "Namlana oladigan namuna, dunyoqarash modeli",
      meaningEn: "A typical example or pattern of something; a model",
      synonyms: ["Archetype", "Benchmark", "Model", "Framework"],
      antonyms: ["Anomalous case", "Exception"],
      collocations: ["Paradigm shift", "Dominant paradigm", "New paradigm"],
      exampleSentences: [
        "The invention of the internet initiated a profound paradigm shift in global commerce.",
        "Quantum computing represents a radical new paradigm in processing speed."
      ],
      speakingContext: "Remote work models have ushered in a paradigm shift regarding work-life balance."
    },
    {
      word: "Efficacy",
      cefrLevel: "C1",
      phonetic: "/ˈef.ɪ.kə.si/",
      meaningUz: "Samadorlik, kutilgan natijani berish kuchi",
      meaningEn: "The ability to produce a desired or intended result",
      synonyms: ["Effectiveness", "Potency", "Productivity", "Usefulness"],
      antonyms: ["Ineffectiveness", "Futility", "Impotence"],
      collocations: ["Demonstrate efficacy", "Evaluate efficacy", "Maximum efficacy"],
      exampleSentences: [
        "Clinical trials demonstrated the high efficacy of the novel medical vaccine.",
        "Teachers continually test new instructional methodologies to boost learning efficacy."
      ],
      speakingContext: "To guarantee high learning efficacy, daily review routines are non-negotiable."
    },
    {
      word: "Pivotal",
      cefrLevel: "C1",
      phonetic: "/ˈpɪv.ə.təl/",
      meaningUz: "Hal qiluvchi, asosiy burilish nuqtasi bo'lgan",
      meaningEn: "Of crucial importance in relation to the development or success of something",
      synonyms: ["Crucial", "Vital", "Decisive", "Momentous"],
      antonyms: ["Trivial", "Insignificant", "Minor"],
      collocations: ["Pivotal role", "Pivotal moment", "Pivotal decision"],
      exampleSentences: [
        "Education plays a pivotal role in eradicating intergenerational poverty.",
        "The signing of the treaty marked a pivotal turning point in diplomatic relations."
      ],
      speakingContext: "Consistent practice plays a pivotal role in achieving C1 fluency."
    },
    {
      word: "Transient",
      cefrLevel: "C1",
      phonetic: "/ˈtræn.zi.ənt/",
      meaningUz: "O'tkinchi, vaqtinchalik saqlanib turadigan",
      meaningEn: "Lasting only for a short time; impermanent",
      synonyms: ["Fleeting", "Ephemeral", "Temporary", "Transitory"],
      antonyms: ["Permanent", "Enduring", "Perpetual"],
      collocations: ["Transient phase", "Transient population", "Transient phenomenon"],
      exampleSentences: [
        "Emotional impulses are often transient, whereas core values endure.",
        "Economic fluctuations during wartime are usually transient phenomena."
      ],
      speakingContext: "Many superficial trends on social media are inherently transient."
    },
    {
      word: "Elucidate",
      cefrLevel: "C2",
      phonetic: "/iˈluː.sɪ.deɪt/",
      meaningUz: "Tushuntirib bermoq, oydinlik kiritmoq",
      meaningEn: "Make something clear; explain thoroughly",
      synonyms: ["Clarify", "Explicate", "Illuminate", "Expound"],
      antonyms: ["Obfuscate", "Confuse", "Obscure"],
      collocations: ["Elucidate a concept", "Elucidate key points", "Elucidate meaning"],
      exampleSentences: [
        "The keynote speaker managed to elucidate complex philosophical ideas effortlessly.",
        "Further empirical studies are needed to elucidate the underlying genetic mechanisms."
      ],
      speakingContext: "Allow me to elucidate my perspective with a concrete personal illustration."
    },
    {
      word: "Plausible",
      cefrLevel: "C1",
      phonetic: "/ˈplɔː.zə.bəl/",
      meaningUz: "Mantiqan to'g'ri ko me'yordagi, bo'lishi mumkin bo'lgan",
      meaningEn: "Seeming reasonable or probable",
      synonyms: ["Credible", "Feasible", "Believable", "Reasonable"],
      antonyms: ["Implausible", "Unbelievable", "Improbable"],
      collocations: ["Plausible explanation", "Plausible scenario", "Plausible hypothesis"],
      exampleSentences: [
        "The scientist provided a highly plausible explanation for the unexpected chemical reaction.",
        "Unless you present a plausible alternative, the current proposal stands."
      ],
      speakingContext: "The government must put forward a plausible strategy to combat unemployment."
    },
    {
      word: "Imperative",
      cefrLevel: "C1",
      phonetic: "/ɪmˈper.ə.tɪv/",
      meaningUz: "Juda zarur, kechiktirib bo'lmaydigan, shart bo'lgan",
      meaningEn: "Of vital importance; crucial",
      synonyms: ["Essential", "Vital", "Crucial", "Mandatory"],
      antonyms: ["Optional", "Unnecessary", "Voluntary"],
      collocations: ["Moral imperative", "Categorical imperative", "Imperative necessity"],
      exampleSentences: [
        "It is imperative that we transition to sustainable energy sources immediately.",
        "Preserving linguistic diversity is a cultural imperative for global heritage."
      ],
      speakingContext: "In order to score a C1 Band, it is imperative to exhibit rich lexical resource."
    },
    {
      word: "Intrinsic",
      cefrLevel: "C1",
      phonetic: "/ɪnˈtrɪn.zɪk/",
      meaningUz: "Ichki, mohiyatida mavjud bo'lgan, ajralmas",
      meaningEn: "Belonging naturally; essential",
      synonyms: ["Inherent", "Innate", "Constitutive", "Essential"],
      antonyms: ["Extrinsic", "Acquired", "External"],
      collocations: ["Intrinsic value", "Intrinsic motivation", "Intrinsic quality"],
      exampleSentences: [
        "Curiosity is an intrinsic characteristic of human intellectual exploration.",
        "Freedom of expression possesses intrinsic value in any democratic nation."
      ],
      speakingContext: "Intrinsic motivation yields far greater learning results than external rewards."
    },
    {
      word: "Cognizant",
      cefrLevel: "C2",
      phonetic: "/ˈkɒɡ.nɪ.zənt/",
      meaningUz: "Xabardor bo'lgan, anglab turgan",
      meaningEn: "Having knowledge or being aware of",
      synonyms: ["Mindful", "Aware", "Conscious", "Apprised"],
      antonyms: ["Unaware", "Ignorant", "Oblivious"],
      collocations: ["Cognizant of risks", "Cognizant of reality", "Fully cognizant"],
      exampleSentences: [
        "Leaders must remain fully cognizant of potential economic repercussions.",
        "Being cognizant of your own cognitive biases is key to critical thinking."
      ],
      speakingContext: "I am fully cognizant of the challenges associated with mastering C1 English."
    },
    {
      word: "Tenacious",
      cefrLevel: "C1",
      phonetic: "/təˈneɪ.ʃəs/",
      meaningUz: "Matonatli, taslim bo'lmaydigan, mahkam yopishgan",
      meaningEn: "Tending to keep a firm hold of something; persistent",
      synonyms: ["Persistent", "Resolute", "Steadfast", "Dogged"],
      antonyms: ["Irresolute", "Weak-willed", "Yielding"],
      collocations: ["Tenacious effort", "Tenacious attitude", "Tenacious pursuit"],
      exampleSentences: [
        "Her tenacious commitment to research yielded a groundbreaking discovery.",
        "A tenacious mindset is crucial when overcoming language learning plateaus."
      ],
      speakingContext: "Only through tenacious daily discipline can candidate achieve top IELTS/CEFR bands."
    },
    {
      word: "Articulate",
      cefrLevel: "C1",
      phonetic: "/ɑːˈtɪk.jə.lət/",
      meaningUz: "Fikrlarini ravon va aniq tushuntira oladigan",
      meaningEn: "Having or showing the ability to speak fluently and coherently",
      synonyms: ["Eloquent", "Coherent", "Fluent", "Expressive"],
      antonyms: ["Inarticulate", "Hesitant", "Mumbled"],
      collocations: ["Articulate speaker", "Articulate defense", "Highly articulate"],
      exampleSentences: [
        "She is an articulate speaker who effortlessly sways her audience.",
        "Writing regular essays helps students become more articulate in formal debates."
      ],
      speakingContext: "To be deemed C1, a candidate must articulate complex arguments clearly."
    },
    {
      word: "Profound",
      cefrLevel: "C1",
      phonetic: "/prəˈfaʊnd/",
      meaningUz: "Juda chuqur, teran, kuchli ta'sirga ega",
      meaningEn: "Very great or intense; having or showing great knowledge or insight",
      synonyms: ["Deep", "Intense", "Far-reaching", "Insightful"],
      antonyms: ["Superficial", "Shallow", "Trivial"],
      collocations: ["Profound impact", "Profound effect", "Profound wisdom"],
      exampleSentences: [
        "Technological automation will have a profound impact on future job markets.",
        "The philosophical book left a profound impression on my world perspective."
      ],
      speakingContext: "Studying abroad often exerts a profound influence on one's personal development."
    },
    {
      word: "Superfluous",
      cefrLevel: "C2",
      phonetic: "/suːˈpɜː.flu.əs/",
      meaningUz: "Ortiqcha, keragidan ortiq va keraksiz",
      meaningEn: "Unnecessary, especially through being more than enough",
      synonyms: ["Redundant", "Excess", "Unnecessary", "Surplus"],
      antonyms: ["Essential", "Necessary", "Vital"],
      collocations: ["Superfluous detail", "Superfluous information", "Superfluous expenditure"],
      exampleSentences: [
        "Avoid adding superfluous words when writing concise academic abstracts.",
        "In modern minimalist design, all superfluous ornamentation is eliminated."
      ],
      speakingContext: "When answering speaking prompts, avoid repeating superfluous conversational filler."
    }
  ];

  // Map to 20 words for the given day using modulo shift
  return Array.from({ length: 20 }, (_, idx) => {
    const itemIndex = (baseSeed + idx) % C1_WORDS_POOL.length;
    const wordData = C1_WORDS_POOL[itemIndex];
    return {
      ...wordData,
      id: `syn_day${dayNum}_word${idx + 1}`
    };
  });
}
