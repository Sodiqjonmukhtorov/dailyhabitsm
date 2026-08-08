export type Language = 'uz' | 'en';

export type MissionType = 
  | 'vocabulary'
  | 'translation'
  | 'reading'
  | 'listening'
  | 'writing'
  | 'speaking'
  | 'grammar';

export interface VocabularyWord {
  id: string;
  word: string;
  cefrLevel: 'B2' | 'C1' | 'C2';
  phonetic: string;
  meaningUz: string;
  meaningEn: string;
  synonyms: string[];
  antonyms: string[];
  collocations: string[];
  exampleSentences: string[];
  speakingContext: string;
}

export interface TranslationItem {
  id: string;
  sourceUz: string;
  targetEn: string;
  grammarFocus: string;
  hint: string;
}

export interface ReadingQuestion {
  id: string;
  questionUz: string;
  questionEn: string;
  options: string[];
  correctIndex: number;
  explanationUz: string;
  explanationEn: string;
}

export interface ReadingPassage {
  id: string;
  titleUz: string;
  titleEn: string;
  part: 1 | 2 | 3 | 4 | 5;
  content: string;
  timeLimitMinutes: number;
  questions: ReadingQuestion[];
}

export interface ListeningItem {
  id: string;
  titleUz: string;
  titleEn: string;
  transcript: string;
  questions: ReadingQuestion[];
  shadowingSentences: string[];
}
export type ListeningAudio = ListeningItem;

export interface WritingTask {
  id: string;
  taskType: 'Task 1.1' | 'Task 1.2';
  type?: 'task1' | 'task2';
  titleUz: string;
  titleEn: string;
  promptUz: string;
  promptEn: string;
  suggestedStructure: string[];
  structureGuideUz?: string;
  targetVocabulary?: string[];
  minWords: number;
  sampleAnswer: string;
}
export type WritingPrompt = WritingTask;

export interface SpeakingTask {
  id: string;
  part: 1 | 2 | 3;
  titleUz?: string;
  titleEn?: string;
  topicUz: string;
  topicEn: string;
  questions: string[];
  bulletPointsUz?: string[];
  prepTimeSeconds: number;
  speakTimeSeconds: number;
  samplePointUz: string;
  samplePointEn: string;
}
export type SpeakingTopic = SpeakingTask;

export interface GrammarLesson {
  id: string;
  topicUz: string;
  topicEn: string;
  cefrLevel: 'B2' | 'C1';
  explanationUz: string;
  explanationEn: string;
  rules: string[];
  examples: string[];
  commonMistakes: string[];
  questions?: ReadingQuestion[];
  quizQuestions: ReadingQuestion[];
}

export interface DayCurriculum {
  dayNumber: number;
  dayNum?: number;
  themeUz: string;
  themeEn: string;
  topicUz?: string;
  topicEn?: string;
  vocabulary: VocabularyWord[];
  translations: TranslationItem[];
  reading: ReadingPassage;
  listening: ListeningItem;
  writing: WritingTask;
  speaking: SpeakingTask;
  grammar: GrammarLesson;
}

export interface MissionProof {
  missionType: MissionType;
  completedAt: string;
  verifiedByAi: boolean;
  score?: number;
  bandScore?: string;
  textInput?: string;
  audioBlobUrl?: string;
  aiNotesUz?: string;
  aiNotesEn?: string;
}

export interface DayProgress {
  dayNumber: number;
  dayNum?: number;
  isUnlocked: boolean;
  isCompleted: boolean;
  isFinishedAndLocked?: boolean;
  dailyCompletionRewarded?: boolean;
  completedMissions: Record<MissionType, boolean>;
  missions?: Array<{ type: MissionType; isCompleted: boolean }>;
  missionProofs: Partial<Record<MissionType, MissionProof>>;
  totalTimeSpentSeconds: number;
  xpEarned: number;
  coinsEarned: number;
  completedDate?: string;
  completedAtIso?: string;
  analysisSummary?: any;
  partRatings?: Record<string, DifficultyRating>;
}

export interface RewardItem {
  id: string;
  titleUz: string;
  titleEn: string;
  icon: string;
  coinCost: number;
  costCoins?: number;
  category: 'snack' | 'entertainment' | 'activity' | 'privilege';
  descriptionUz?: string;
  descriptionEn?: string;
  parentApprovalRequired: boolean;
}

export interface RedeemedReward {
  id: string;
  rewardId: string;
  titleUz: string;
  titleEn: string;
  coinCost: number;
  redeemedAt: string;
  status: 'pending_approval' | 'approved' | 'claimed';
}

export interface ParentLog {
  id: string;
  timestamp: string;
  actionUz: string;
  actionEn: string;
  details: string;
}

export interface PracticeAttempt {
  id: string;
  date: string;
  scorePct: number;
  mistakesRemaining: number;
  status: 'Fixed ✅' | 'Still needs practice 🔴';
  feedbackUz?: string;
  feedbackEn?: string;
}

export interface MistakeEntry {
  id: string;
  userId?: string;
  date: string;
  day: number;
  skill: 'Reading' | 'Listening' | 'Writing' | 'Speaking' | 'Grammar' | 'Vocabulary' | string;
  part: string;
  topic: string;
  mistakeCount: number;
  reason: string;
  errorCategory: 
    | 'Vocabulary' 
    | 'Grammar' 
    | "Didn't understand question" 
    | "Didn't understand passage" 
    | 'Distractor' 
    | 'Careless mistake' 
    | 'Time pressure' 
    | 'Pronunciation' 
    | 'Listening speed' 
    | 'Spelling' 
    | 'Sentence structure' 
    | 'Lack of ideas' 
    | 'Other'
    | string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  correctAnswer?: string;
  userAnswer?: string;
  questionNumber?: string | number;
  source?: string;
  createdAt: string;
  questionOrItem?: string;
  aiExplanationUz?: string;
  aiExplanationEn?: string;
  isResolved?: boolean;
  status?: 'Open 🔴' | 'Fixed ✅' | 'Needs Practice 🟡';
  aiAnalysis?: {
    whatWentWrongUz: string;
    whatWentWrongEn: string;
    whyItHappenedUz: string;
    whyItHappenedEn: string;
    howToAvoidUz: string;
    howToAvoidEn: string;
    whatToPracticeUz: string;
    whatToPracticeEn: string;
    recommendedExerciseUz: string;
    recommendedExerciseEn: string;
  };
  practiceHistory?: PracticeAttempt[];
}

export interface Achievement {
  id: string;
  titleUz: string;
  titleEn: string;
  descriptionUz: string;
  descriptionEn: string;
  icon: string;
  xpReward?: number;
  category?: string;
  unlockedAt?: string;
  isSecret?: boolean;
}

export type DifficultyRating = 'easy' | 'medium' | 'hard';

export type ReadingPart = 'part1' | 'part2' | 'part3' | 'part4' | 'part5';
export type ListeningPart = 'part1' | 'part2' | 'part3' | 'part4' | 'part5' | 'part6';
export type WritingPart = 'part1_1' | 'part1_2' | 'essay';
export type SpeakingPart = 'part1_1' | 'part1_2' | 'part2' | 'part3';

export type SkillSectionPart = ReadingPart | ListeningPart | WritingPart | SpeakingPart;

export interface PartRatingStats {
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  consecutiveHard: number;
  lastRating?: DifficultyRating;
  accuracyPct?: number;
  attemptsHistory: { rating: DifficultyRating; scorePct: number; timestamp: string }[];
}

export interface SkillPartBreakdown {
  readingParts: Record<ReadingPart, PartRatingStats>;
  listeningParts: Record<ListeningPart, PartRatingStats>;
  writingParts: Record<WritingPart, PartRatingStats>;
  speakingParts: Record<SpeakingPart, PartRatingStats>;
}

export type FocusMusicType = 'lofi' | 'rain' | 'forest' | 'piano' | 'brown_noise' | 'white_noise' | 'instrumental';

export interface FocusMusicStats {
  track: FocusMusicType;
  totalTimeMinutes: number;
  readingAccuracyPct: number;
  listeningErrorRatePct: number;
  writingWordsPerMin: number;
  speakingEfficiencyPct: number;
}

export interface SmartWeeklyPlan {
  weekNumber: number;
  focusAreas: {
    sectionPart: string;
    extraDrillsCount: number;
    reasonUz: string;
    reasonEn: string;
    recommendedGuideUz: string;
  }[];
  generatedAt: string;
}

export interface BreakSession {
  id: string;
  type: 'power_nap' | 'walk' | 'water_break' | 'stretching' | 'eye_rest';
  titleUz: string;
  titleEn: string;
  durationMinutes: number;
  completedAt?: string;
  isSkipped?: boolean;
}

export interface UserProfile {
  name: string;
  isNameSet?: boolean;
  targetCefrBand: 'B2' | 'C1' | 'C2';
  currentStreak: number;
  bestStreak: number;
  totalXp: number;
  coins: number;
  currentDayNumber: number; // 1..30
  challengeStartDate: string;
  lastActiveDate: string;
  isChallengeFailed: boolean;
  isChallengeCompleted: boolean;
  groqApiKey?: string;
  parentPin: string;
  resetPinHash?: string;
  resetPinLastChangedDate?: string;
  failedPinAttempts?: number;
  pinLockedUntil?: number;
  loginSessions?: LoginSession[];
  lastLoginTime?: string;
  lastLogoutTime?: string;
  unlockedAchievements?: string[];
  unlockedRewards?: string[];
  bonusStats?: BonusStats;
  bonusMissionsHistory?: BonusMissionEntry[];
}

export interface BonusStats {
  grammarBonusCompleted: number;
  speakingBonusCompleted: number;
  bonusXpEarned: number;
  bonusCoinsEarned: number;
  weeklyBonusProgress: number;
  monthlyBonusProgress: number;
}

export interface BonusMissionEntry {
  id: string;
  type: 'grammar' | 'speaking';
  title: string;
  externalUrl: string;
  completedAt: string;
  xpEarned: number;
  coinsEarned: number;
  proofText?: string;
  proofImage?: string;
}

export interface LoginSession {
  id: string;
  loginTime: string;
  loginDate: string;
  logoutTime?: string;
  sessionDurationSeconds: number;
  device: string;
  browser: string;
}

export interface ChallengeHistoryEntry {
  id: string;
  attemptNumber: number;
  startDate: string;
  endDate: string;
  status: 'completed' | 'reset' | 'failed';
  finalDayReached: number;
  totalXpEarned: number;
  totalCoinsEarned: number;
  resetReasonUz?: string;
  resetReasonEn?: string;
  summaryUz?: string;
  summaryEn?: string;
}

