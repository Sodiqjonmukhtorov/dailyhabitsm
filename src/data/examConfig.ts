export interface ExamPartConfig {
  partNumber: number;
  questionCount: number;
  questionRange: string;
  descriptionUz: string;
  descriptionEn: string;
}

export interface SectionExamConfig {
  sectionName: 'reading' | 'listening';
  totalQuestions: number;
  parts: ExamPartConfig[];
}

export const LISTENING_EXAM_CONFIG: SectionExamConfig = {
  sectionName: 'listening',
  totalQuestions: 35,
  parts: [
    { partNumber: 1, questionCount: 8, questionRange: 'Q1–Q8', descriptionUz: 'Short conversations & social context', descriptionEn: 'Short conversations & social context' },
    { partNumber: 2, questionCount: 6, questionRange: 'Q9–Q14', descriptionUz: 'Monologue / Information talk', descriptionEn: 'Monologue / Information talk' },
    { partNumber: 3, questionCount: 4, questionRange: 'Q15–Q18', descriptionUz: 'Multiple speaker discussion', descriptionEn: 'Multiple speaker discussion' },
    { partNumber: 4, questionCount: 5, questionRange: 'Q19–Q23', descriptionUz: 'Academic / Vocational monologue', descriptionEn: 'Academic / Vocational monologue' },
    { partNumber: 5, questionCount: 6, questionRange: 'Q24–Q29', descriptionUz: 'Complex lecture / Academic discussion', descriptionEn: 'Complex lecture / Academic discussion' },
    { partNumber: 6, questionCount: 6, questionRange: 'Q30–Q35', descriptionUz: 'Advanced opinion & academic lecture', descriptionEn: 'Advanced opinion & academic lecture' },
  ]
};

export const READING_EXAM_CONFIG: SectionExamConfig = {
  sectionName: 'reading',
  totalQuestions: 35,
  parts: [
    { partNumber: 1, questionCount: 6, questionRange: 'Q1–Q6', descriptionUz: 'Short notices & functional texts', descriptionEn: 'Short notices & functional texts' },
    { partNumber: 2, questionCount: 6, questionRange: 'Q7–Q12', descriptionUz: 'Matching descriptions & profiles', descriptionEn: 'Matching descriptions & profiles' },
    { partNumber: 3, questionCount: 7, questionRange: 'Q13–Q19', descriptionUz: 'Factual article / Text comprehension', descriptionEn: 'Factual article / Text comprehension' },
    { partNumber: 4, questionCount: 8, questionRange: 'Q20–Q27', descriptionUz: 'Gapped text / Cohesion & coherence', descriptionEn: 'Gapped text / Cohesion & coherence' },
    { partNumber: 5, questionCount: 8, questionRange: 'Q28–Q35', descriptionUz: 'Long academic passage & deep opinion', descriptionEn: 'Long academic passage & deep opinion' },
  ]
};

export function calculateRawScore(partScores: Record<string, { correct: number; total: number }>) {
  let totalCorrect = 0;
  let totalQuestions = 0;

  Object.values(partScores).forEach((item) => {
    totalCorrect += Math.max(0, item.correct || 0);
    totalQuestions += item.total || 0;
  });

  const accuracyPct = totalQuestions > 0 
    ? Math.round((totalCorrect / totalQuestions) * 1000) / 10 
    : 0;

  return {
    totalCorrect,
    totalQuestions,
    accuracyPct
  };
}
