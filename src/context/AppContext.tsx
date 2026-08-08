import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  UserProfile, DayProgress, MissionType, MissionProof, 
  Language, RewardItem, RedeemedReward, ParentLog, MistakeEntry, PracticeAttempt, Achievement,
  SkillPartBreakdown, DifficultyRating, FocusMusicType, FocusMusicStats, PartRatingStats,
  ChallengeHistoryEntry, LoginSession, BonusMissionEntry, BonusStats
} from '../types';
import { REWARDS_CATALOG } from '../data/rewardsData';
import { INITIAL_ACHIEVEMENTS } from '../data/achievementsData';
import { soundService } from '../services/soundService';
import confetti from 'canvas-confetti';

interface AppContextType {
  userProfile: UserProfile;
  dayProgresses: Record<number, DayProgress>;
  language: Language;
  soundMuted: boolean;
  focusMode: boolean;
  isParentMode: boolean;
  mistakeJournal: MistakeEntry[];
  redeemedRewards: RedeemedReward[];
  parentLogs: ParentLog[];
  achievements: Achievement[];
  skillPartBreakdown: SkillPartBreakdown;
  focusMusicStats: Record<FocusMusicType, FocusMusicStats>;
  challengeHistory: ChallengeHistoryEntry[];
  customRewardPrices: Record<string, number>;
  
  // Real-time Clock & Session Stats
  currentTime: Date;
  currentSessionSeconds: number;
  isUserOnline: boolean;
  
  // Actions
  setLanguage: (lang: Language) => void;
  toggleSound: () => void;
  toggleFocusMode: () => void;
  setIsParentMode: (val: boolean) => void;
  setGroqApiKey: (key: string) => void;
  verifyParentPin: (pin: string) => boolean;
  updateUserName: (name: string) => void;
  updateParentPin: (newPin: string) => void;
  setResetPin: (pin: string) => boolean;
  resetAllProgressWithPin: (pin: string) => { success: boolean; errorMsg?: string };
  updateResetPinFromParent: (newPin: string) => boolean;
  recordPartRating: (section: 'reading' | 'listening' | 'writing' | 'speaking', partId: string, rating: DifficultyRating, scorePct?: number) => void;
  recordFocusMusicTime: (track: FocusMusicType, minutes: number, section?: string) => void;
  updateRewardPrice: (rewardId: string, newPrice: number) => void;
  
  startChallenge: () => void;
  completeMission: (dayNum: number, missionType: MissionType, proof: MissionProof) => void;
  finishDayMissions: (dayNum: number, summaryData?: any) => { success: boolean; alreadyRewarded: boolean };
  checkIsDayUnlocked: (dayNum: number) => boolean;
  getUnlockTimeRemaining: (dayNum: number) => { isUnlocked: boolean; textUz: string; textEn: string; secondsRemaining: number };
  completeBonusMission: (type: 'grammar' | 'speaking', proofText?: string, proofImage?: string) => void;
  simulateMissedDay: () => void;
  restartChallenge: () => void;
  dismissFailedModal: () => void;
  
  redeemReward: (reward: RewardItem) => boolean;
  approveReward: (redeemedId: string) => void;
  addMistakeEntry: (entry: Partial<MistakeEntry>) => MistakeEntry;
  addPracticeAttempt: (mistakeId: string, attempt: PracticeAttempt) => void;
  resolveMistakeEntry: (id: string) => void;
  
  triggerConfetti: () => void;
}


export const hashPin = (pin: string): string => {
  let hash = 0;
  for (let i = 0; i < pin.length; i++) {
    const char = pin.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return 'pin_hash_' + Math.abs(hash).toString(16) + '_' + pin.length;
};

const STORAGE_KEY = 'CEFR_30DAY_HARDCORE_STATE_V1';

const defaultProfile: UserProfile = {
  name: '',
  isNameSet: false,
  targetCefrBand: 'C1',
  currentStreak: 0,
  bestStreak: 0,
  totalXp: 0,
  coins: 0,
  currentDayNumber: 1,
  challengeStartDate: new Date().toISOString(),
  lastActiveDate: new Date().toISOString().split('T')[0],
  isChallengeFailed: false,
  isChallengeCompleted: false,
  groqApiKey: '',
  parentPin: '55555',
  unlockedAchievements: [],
  unlockedRewards: [],
  bonusStats: {
    grammarBonusCompleted: 0,
    speakingBonusCompleted: 0,
    bonusXpEarned: 0,
    bonusCoinsEarned: 0,
    weeklyBonusProgress: 0,
    monthlyBonusProgress: 0
  },
  bonusMissionsHistory: []
};

const createInitialDayProgresses = (): Record<number, DayProgress> => {
  const progresses: Record<number, DayProgress> = {};
  for (let i = 1; i <= 30; i++) {
    progresses[i] = {
      dayNumber: i,
      isUnlocked: i === 1,
      isCompleted: false,
      completedMissions: {
        vocabulary: false,
        translation: false,
        reading: false,
        listening: false,
        writing: false,
        speaking: false,
        grammar: false
      },
      missionProofs: {},
      totalTimeSpentSeconds: 0,
      xpEarned: 0,
      coinsEarned: 0
    };
  }
  return progresses;
};

const createInitialPartRatingStats = (): PartRatingStats => ({
  easyCount: 0,
  mediumCount: 0,
  hardCount: 0,
  consecutiveHard: 0,
  accuracyPct: 0,
  attemptsHistory: []
});

const createInitialSkillBreakdown = (): SkillPartBreakdown => ({
  readingParts: {
    part1: createInitialPartRatingStats(),
    part2: createInitialPartRatingStats(),
    part3: createInitialPartRatingStats(),
    part4: createInitialPartRatingStats(),
    part5: createInitialPartRatingStats(),
  },
  listeningParts: {
    part1: createInitialPartRatingStats(),
    part2: createInitialPartRatingStats(),
    part3: createInitialPartRatingStats(),
    part4: createInitialPartRatingStats(),
    part5: createInitialPartRatingStats(),
    part6: createInitialPartRatingStats(),
  },
  writingParts: {
    part1_1: createInitialPartRatingStats(),
    part1_2: createInitialPartRatingStats(),
    essay: createInitialPartRatingStats(),
  },
  speakingParts: {
    part1_1: createInitialPartRatingStats(),
    part1_2: createInitialPartRatingStats(),
    part2: createInitialPartRatingStats(),
    part3: createInitialPartRatingStats(),
  }
});

const createInitialFocusMusicStats = (): Record<FocusMusicType, FocusMusicStats> => ({
  lofi: { track: 'lofi', totalTimeMinutes: 0, readingAccuracyPct: 0, listeningErrorRatePct: 0, writingWordsPerMin: 0, speakingEfficiencyPct: 0 },
  rain: { track: 'rain', totalTimeMinutes: 0, readingAccuracyPct: 0, listeningErrorRatePct: 0, writingWordsPerMin: 0, speakingEfficiencyPct: 0 },
  forest: { track: 'forest', totalTimeMinutes: 0, readingAccuracyPct: 0, listeningErrorRatePct: 0, writingWordsPerMin: 0, speakingEfficiencyPct: 0 },
  piano: { track: 'piano', totalTimeMinutes: 0, readingAccuracyPct: 0, listeningErrorRatePct: 0, writingWordsPerMin: 0, speakingEfficiencyPct: 0 },
  brown_noise: { track: 'brown_noise', totalTimeMinutes: 0, readingAccuracyPct: 0, listeningErrorRatePct: 0, writingWordsPerMin: 0, speakingEfficiencyPct: 0 },
  white_noise: { track: 'white_noise', totalTimeMinutes: 0, readingAccuracyPct: 0, listeningErrorRatePct: 0, writingWordsPerMin: 0, speakingEfficiencyPct: 0 },
  instrumental: { track: 'instrumental', totalTimeMinutes: 0, readingAccuracyPct: 0, listeningErrorRatePct: 0, writingWordsPerMin: 0, speakingEfficiencyPct: 0 }
});

const detectDevice = (): string => {
  if (typeof navigator === 'undefined') return 'Desktop Web';
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'Mobile (Android)';
  if (/iphone|ipad|ipod/i.test(ua)) return 'Mobile (iOS)';
  if (/macintosh|mac os x/i.test(ua)) return 'Desktop (macOS)';
  if (/windows/i.test(ua)) return 'Desktop (Windows)';
  if (/linux/i.test(ua)) return 'Desktop (Linux)';
  return 'Desktop Web';
};

const detectBrowser = (): string => {
  if (typeof navigator === 'undefined') return 'Chrome';
  const ua = navigator.userAgent;
  if (ua.includes('Chrome') && !ua.includes('Edg')) return 'Chrome';
  if (ua.includes('Safari') && !ua.includes('Chrome')) return 'Safari';
  if (ua.includes('Firefox')) return 'Firefox';
  if (ua.includes('Edg')) return 'Edge';
  return 'Web Browser';
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userProfile, setUserProfile] = useState<UserProfile>(defaultProfile);
  const [dayProgresses, setDayProgresses] = useState<Record<number, DayProgress>>(createInitialDayProgresses());
  const [language, setLanguageState] = useState<Language>('uz');
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [isParentMode, setIsParentMode] = useState<boolean>(false);
  const [mistakeJournal, setMistakeJournal] = useState<MistakeEntry[]>([]);
  const [redeemedRewards, setRedeemedRewards] = useState<RedeemedReward[]>([]);
  const [customRewardPrices, setCustomRewardPrices] = useState<Record<string, number>>({});
  const [parentLogs, setParentLogs] = useState<ParentLog[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [skillPartBreakdown, setSkillPartBreakdown] = useState<SkillPartBreakdown>(createInitialSkillBreakdown());
  const [focusMusicStats, setFocusMusicStats] = useState<Record<FocusMusicType, FocusMusicStats>>(createInitialFocusMusicStats());
  const [challengeHistory, setChallengeHistory] = useState<ChallengeHistoryEntry[]>([]);

  // Realtime Clock & Session tracking
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [currentSessionSeconds, setCurrentSessionSeconds] = useState<number>(0);
  const [isUserOnline, setIsUserOnline] = useState<boolean>(true);

  // Live clock interval & active session timer
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setCurrentTime(new Date());
      setCurrentSessionSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(clockInterval);
  }, []);

  // Initialize login session on mount
  useEffect(() => {
    const loginIso = new Date().toISOString();
    const loginDateStr = loginIso.split('T')[0];

    const newSession: LoginSession = {
      id: 'sess_' + Date.now(),
      loginTime: loginIso,
      loginDate: loginDateStr,
      sessionDurationSeconds: 0,
      device: detectDevice(),
      browser: detectBrowser()
    };

    setUserProfile(prev => {
      const existingSessions = prev.loginSessions || [];
      const updatedSessions = [newSession, ...existingSessions].slice(0, 50);
      return {
        ...prev,
        lastLoginTime: loginIso,
        loginSessions: updatedSessions
      };
    });

    const handleUnload = () => {
      const logoutIso = new Date().toISOString();
      setUserProfile(prev => ({
        ...prev,
        lastLogoutTime: logoutIso
      }));
    };

    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, []);

  // Load from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.userProfile) setUserProfile(parsed.userProfile);
        if (parsed.dayProgresses) setDayProgresses(parsed.dayProgresses);
        if (parsed.language) setLanguageState(parsed.language);
        if (parsed.soundMuted !== undefined) {
          setSoundMuted(parsed.soundMuted);
          soundService.setMuted(parsed.soundMuted);
        }
        if (parsed.mistakeJournal) setMistakeJournal(parsed.mistakeJournal);
        if (parsed.redeemedRewards) setRedeemedRewards(parsed.redeemedRewards);
        if (parsed.parentLogs) setParentLogs(parsed.parentLogs);
        if (parsed.achievements) setAchievements(parsed.achievements);
        if (parsed.skillPartBreakdown) setSkillPartBreakdown(parsed.skillPartBreakdown);
        if (parsed.focusMusicStats) setFocusMusicStats(parsed.focusMusicStats);
        if (parsed.challengeHistory) setChallengeHistory(parsed.challengeHistory);
      }
    } catch (e) {
      console.error('Failed to parse state from localStorage', e);
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    try {
      const payload = {
        userProfile,
        dayProgresses,
        language,
        soundMuted,
        mistakeJournal,
        redeemedRewards,
        parentLogs,
        achievements,
        skillPartBreakdown,
        focusMusicStats,
        challengeHistory
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.error('Failed to save state to localStorage', e);
    }
  }, [userProfile, dayProgresses, language, soundMuted, mistakeJournal, redeemedRewards, parentLogs, achievements, skillPartBreakdown, focusMusicStats, challengeHistory]);


  // Automatic Check for Missed Day
  useEffect(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    if (userProfile.lastActiveDate && userProfile.lastActiveDate !== todayStr && !userProfile.isChallengeFailed) {
      const last = new Date(userProfile.lastActiveDate);
      const curr = new Date(todayStr);
      const diffTime = Math.abs(curr.getTime() - last.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      // If more than 1 calendar day passed and current day's missions were NOT completed
      const currentDayData = dayProgresses[userProfile.currentDayNumber];
      if (diffDays > 1 && currentDayData && !currentDayData.isCompleted) {
        // Trigger Missed Day Failure!
        triggerMissedDayFailure();
      }
    }
  }, []);

  const setLanguage = (lang: Language) => {
    soundService.playClick();
    setLanguageState(lang);
  };

  const toggleSound = () => {
    const next = !soundMuted;
    setSoundMuted(next);
    soundService.setMuted(next);
    if (!next) soundService.playClick();
  };

  const toggleFocusMode = () => {
    soundService.playClick();
    setFocusMode(!focusMode);
  };

  const setGroqApiKey = (key: string) => {
    setUserProfile(prev => ({ ...prev, groqApiKey: key }));
  };

  const verifyParentPin = (pin: string): boolean => {
    return pin === userProfile.parentPin;
  };

  const updateUserName = (name: string) => {
    soundService.playSuccess();
    setUserProfile(prev => ({
      ...prev,
      name,
      isNameSet: true
    }));
  };

  const updateParentPin = (newPin: string) => {
    soundService.playSuccess();
    setUserProfile(prev => ({
      ...prev,
      parentPin: newPin
    }));
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const startChallenge = () => {
    soundService.playFanfare();
    triggerConfetti();
    setUserProfile(prev => ({
      ...prev,
      challengeStartDate: new Date().toISOString(),
      lastActiveDate: new Date().toISOString().split('T')[0],
      isChallengeFailed: false
    }));
  };

  const archiveCurrentChallenge = (status: 'completed' | 'reset' | 'failed', reasonUz: string, reasonEn: string) => {
    if (userProfile.totalXp === 0 && userProfile.currentDayNumber === 1 && !userProfile.challengeStartDate) return;
    
    const newHistoryEntry: ChallengeHistoryEntry = {
      id: 'ch_' + Date.now(),
      attemptNumber: challengeHistory.length + 1,
      startDate: userProfile.challengeStartDate ? userProfile.challengeStartDate.split('T')[0] : new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
      status,
      finalDayReached: userProfile.currentDayNumber,
      totalXpEarned: userProfile.totalXp,
      totalCoinsEarned: userProfile.coins,
      resetReasonUz: reasonUz,
      resetReasonEn: reasonEn,
      summaryUz: `Erishilgan kun: Day ${userProfile.currentDayNumber}, Jami XP: ${userProfile.totalXp}, Tangalar: ${userProfile.coins}`,
      summaryEn: `Reached Day ${userProfile.currentDayNumber}, Total XP: ${userProfile.totalXp}, Coins: ${userProfile.coins}`
    };
    setChallengeHistory(prev => [newHistoryEntry, ...prev]);
  };

  const triggerMissedDayFailure = () => {
    soundService.playFail();
    archiveCurrentChallenge('failed', "Bir kungi darslar o'tkazib yuborilgani sababli challenge to'xtatildi", "Challenge reset because a day was missed");

    setUserProfile(prev => ({
      ...prev,
      currentStreak: 0,
      totalXp: 0,
      coins: 0,
      currentDayNumber: 1,
      isChallengeFailed: true
    }));

    // Reset Day Progresses
    setDayProgresses(createInitialDayProgresses());

    // Add parent log
    addParentLog(
      "❌ Challenge FAILED - Day Missed!",
      "❌ Challenge FAILED - Day Missed!",
      "Foydalanuvchi bir kungi darslarni o'tkazib yubordi. Barcha erishilgan ko'rsatkichlar va streak nolga tushirildi."
    );
  };

  const simulateMissedDay = () => {
    triggerMissedDayFailure();
  };

  const restartChallenge = () => {
    soundService.playClick();
    archiveCurrentChallenge('reset', "Foydalanuvchi o'zi challenge-ni qayta boshladi", "User manually restarted the challenge");
    
    setUserProfile({
      ...defaultProfile,
      lastActiveDate: new Date().toISOString().split('T')[0]
    });
    setDayProgresses(createInitialDayProgresses());
  };

  const dismissFailedModal = () => {
    restartChallenge();
  };

  const setResetPin = (pin: string): boolean => {
    if (!/^\d{4}$/.test(pin)) return false;
    setUserProfile(prev => ({
      ...prev,
      resetPinHash: hashPin(pin),
      resetPinLastChangedDate: new Date().toISOString(),
      failedPinAttempts: 0,
      pinLockedUntil: undefined
    }));
    return true;
  };

  const updateResetPinFromParent = (newPin: string): boolean => {
    if (!/^\d{4}$/.test(newPin)) return false;
    setUserProfile(prev => ({
      ...prev,
      resetPinHash: hashPin(newPin),
      resetPinLastChangedDate: new Date().toISOString(),
      failedPinAttempts: 0,
      pinLockedUntil: undefined
    }));
    addParentLog(
      "🔒 Reset PIN Changed",
      "🔒 Reset PIN Changed by Parent",
      "Ota-ona Boshqaruv Paneli orqali 4-xonali Reset PIN kodi muvaffaqiyatli o'zgartirildi."
    );
    return true;
  };

  const resetAllProgressWithPin = (pin: string): { success: boolean; errorMsg?: string } => {
    // 1. Lock check
    if (userProfile.pinLockedUntil && Date.now() < userProfile.pinLockedUntil) {
      const remainingSec = Math.ceil((userProfile.pinLockedUntil - Date.now()) / 1000);
      return {
        success: false,
        errorMsg: `Ketma-ket 5 marta noto'g'ri PIN kiritildi. Xavfsizlik uchun ${remainingSec} soniya kuting.`
      };
    }

    // 2. Check if PIN exists
    if (!userProfile.resetPinHash) {
      return { success: false, errorMsg: "4-xonali Reset PIN hali o'rnatilmagan." };
    }

    // 3. Verify PIN hash
    const enteredHash = hashPin(pin);
    if (enteredHash !== userProfile.resetPinHash) {
      const failed = (userProfile.failedPinAttempts || 0) + 1;
      if (failed >= 5) {
        const lockTime = Date.now() + 5 * 60 * 1000; // 5 minutes
        setUserProfile(prev => ({
          ...prev,
          failedPinAttempts: failed,
          pinLockedUntil: lockTime
        }));
        return {
          success: false,
          errorMsg: "Ketma-ket 5 marta xato PIN kiritildi! 5 daqiqaga urinishlar bloklandi."
        };
      } else {
        setUserProfile(prev => ({
          ...prev,
          failedPinAttempts: failed
        }));
        return {
          success: false,
          errorMsg: `Incorrect PIN. Please try again. (${5 - failed} ta urinish qoldi)`
        };
      }
    }

    // 4. Success -> Perform Reset All Progress
    soundService.playClick();
    archiveCurrentChallenge('reset', "4-xonali PIN bilan tasdiqlangan holda barcha progress 0 ga qaytarildi", "Full progress reset authorized via 4-Digit PIN");

    setUserProfile(prev => ({
      ...defaultProfile,
      name: prev.name,
      isNameSet: prev.isNameSet,
      parentPin: prev.parentPin,
      resetPinHash: prev.resetPinHash,
      resetPinLastChangedDate: prev.resetPinLastChangedDate,
      targetCefrBand: prev.targetCefrBand,
      groqApiKey: prev.groqApiKey,
      lastActiveDate: new Date().toISOString().split('T')[0],
      failedPinAttempts: 0,
      pinLockedUntil: undefined
    }));

    setDayProgresses(createInitialDayProgresses());
    setSkillPartBreakdown(createInitialSkillBreakdown());
    setFocusMusicStats(createInitialFocusMusicStats());

    addParentLog(
      "🔄 Progress Reset",
      "🔄 Progress Reset Executed",
      "Foydalanuvchi 4-xonali xavfsizlik PIN kodi yordamida joriy challenge va ko'rsatkichlarini 0 ga qaytardi."
    );

    return { success: true };
  };

  const completeMission = (dayNum: number, missionType: MissionType, proof: MissionProof) => {
    const currentDay = dayProgresses[dayNum];
    if (!currentDay) return;

    if (currentDay.completedMissions[missionType]) return; // Already completed

    // XP and Coin Map
    const xpRewards: Record<MissionType, number> = {
      vocabulary: 100,
      translation: 150,
      reading: 200,
      listening: 200,
      writing: 300,
      speaking: 300,
      grammar: 150
    };

    const coinRewards: Record<MissionType, number> = {
      vocabulary: 20,
      translation: 25,
      reading: 30,
      listening: 30,
      writing: 40,
      speaking: 40,
      grammar: 25
    };

    const earnedXp = xpRewards[missionType];
    const earnedCoins = coinRewards[missionType];

    soundService.playCoin();
    triggerConfetti();

    // Check if this completes all 7 missions for the day
    const updatedCompletedMissions = {
      ...currentDay.completedMissions,
      [missionType]: true
    };

    const allCompleted = Object.values(updatedCompletedMissions).every(v => v === true);

    let bonusXp = 0;
    let bonusCoins = 0;
    if (allCompleted) {
      bonusXp = 300; // Perfect Day Bonus
      bonusCoins = 50;
      soundService.playFanfare();
    }

    setDayProgresses(prev => {
      const targetDay = prev[dayNum];
      const updatedDay: DayProgress = {
        ...targetDay,
        isCompleted: allCompleted,
        completedMissions: updatedCompletedMissions,
        missionProofs: {
          ...targetDay.missionProofs,
          [missionType]: proof
        },
        xpEarned: targetDay.xpEarned + earnedXp + bonusXp,
        coinsEarned: targetDay.coinsEarned + earnedCoins + bonusCoins
      };

      const nextState = { ...prev, [dayNum]: updatedDay };

      // Unlock next day if all completed
      if (allCompleted && dayNum < 30) {
        nextState[dayNum + 1] = {
          ...nextState[dayNum + 1],
          isUnlocked: true
        };
      }

      return nextState;
    });

    // Update User Profile
    setUserProfile(prev => {
      const nextDayNum = allCompleted && dayNum < 30 ? dayNum + 1 : prev.currentDayNumber;
      const nextStreak = allCompleted ? prev.currentStreak + 1 : prev.currentStreak;
      const nextBestStreak = Math.max(prev.bestStreak, nextStreak);
      const isCompleted30 = allCompleted && dayNum === 30;

      return {
        ...prev,
        totalXp: prev.totalXp + earnedXp + bonusXp,
        coins: prev.coins + earnedCoins + bonusCoins,
        currentDayNumber: nextDayNum,
        currentStreak: nextStreak,
        bestStreak: nextBestStreak,
        lastActiveDate: new Date().toISOString().split('T')[0],
        isChallengeCompleted: isCompleted30
      };
    });

    // Parent Log
    addParentLog(
      `✅ Topshiriq bajarildi: ${missionType.toUpperCase()} (Day ${dayNum})`,
      `✅ Completed Mission: ${missionType.toUpperCase()} (Day ${dayNum})`,
      `Topshirilgan vaqt: ${new Date().toLocaleTimeString()}. Ishlab topildi: +${earnedXp} XP, +${earnedCoins} Coin.`
    );
  };

  const finishDayMissions = (dayNum: number, summaryData?: any) => {
    const targetDay = dayProgresses[dayNum];
    if (!targetDay) return { success: false, alreadyRewarded: false };

    // Idempotency guard: Prevent double-rewarding on refresh or repeated clicks
    if (targetDay.dailyCompletionRewarded) {
      return { success: true, alreadyRewarded: true };
    }

    const nowIso = new Date().toISOString();
    const todayStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    // Mark today's progress as completed, locked, and rewarded
    setDayProgresses(prev => {
      const cur = prev[dayNum];
      if (!cur) return prev;
      return {
        ...prev,
        [dayNum]: {
          ...cur,
          isCompleted: true,
          isFinishedAndLocked: true,
          dailyCompletionRewarded: true,
          completedAtIso: nowIso,
          completedDate: todayStr,
          analysisSummary: summaryData
        }
      };
    });

    // Perfect Day Bonus Rewards: +300 XP, +50 Coins
    const bonusXp = 300;
    const bonusCoins = 50;

    setUserProfile(prev => ({
      ...prev,
      totalXp: prev.totalXp + bonusXp,
      coins: prev.coins + bonusCoins,
      currentStreak: prev.currentStreak + 1,
      bestStreak: Math.max(prev.bestStreak, prev.currentStreak + 1),
      lastActiveDate: new Date().toISOString().split('T')[0]
    }));

    soundService.playFanfare();
    triggerConfetti();

    // Add parent audit log
    addParentLog(
      `🎉 Day ${dayNum} Rejasi Yakunlandi & Qulflandi!`,
      `🎉 Day ${dayNum} Daily Missions Finished & Locked!`,
      `Kunlik barcha vazifalar muvaffaqiyatli topshirildi va qulflandi. Mukofot: +${bonusXp} XP, +${bonusCoins} Coins.`
    );

    return { success: true, alreadyRewarded: false };
  };

  const checkIsDayUnlocked = (dayNum: number): boolean => {
    if (dayNum <= 1) return true;
    const prevDay = dayProgresses[dayNum - 1];
    if (!prevDay || !prevDay.isCompleted) return false;

    if (!prevDay.completedAtIso) return true;

    const completedDate = new Date(prevDay.completedAtIso);
    const unlockTarget = new Date(completedDate);
    unlockTarget.setDate(unlockTarget.getDate() + 1);
    unlockTarget.setHours(1, 0, 0, 0); // 01:00 AM unlock requirement

    const now = currentTime.getTime();
    return now >= unlockTarget.getTime();
  };

  const getUnlockTimeRemaining = (dayNum: number) => {
    if (dayNum <= 1) return { isUnlocked: true, textUz: "Ochiq", textEn: "Unlocked", secondsRemaining: 0 };
    const prevDay = dayProgresses[dayNum - 1];
    if (!prevDay || !prevDay.isCompleted) {
      return { 
        isUnlocked: false, 
        textUz: `Day ${dayNum - 1} hali yakunlanmagan`, 
        textEn: `Day ${dayNum - 1} not completed yet`, 
        secondsRemaining: -1 
      };
    }

    if (!prevDay.completedAtIso) {
      return { isUnlocked: true, textUz: "Ochiq", textEn: "Unlocked", secondsRemaining: 0 };
    }

    const completedDate = new Date(prevDay.completedAtIso);
    const unlockTarget = new Date(completedDate);
    unlockTarget.setDate(unlockTarget.getDate() + 1);
    unlockTarget.setHours(1, 0, 0, 0); // 01:00 AM unlock target

    const now = currentTime.getTime();
    const diffMs = unlockTarget.getTime() - now;

    if (diffMs <= 0) {
      return { isUnlocked: true, textUz: "Ochiq", textEn: "Unlocked", secondsRemaining: 0 };
    }

    const totalSeconds = Math.ceil(diffMs / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const timeStr = `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    return {
      isUnlocked: false,
      textUz: `Ertaga soat 01:00 da ochiladi (${timeStr} qoldi)`,
      textEn: `Unlocks tomorrow at 01:00 AM (${timeStr} remaining)`,
      secondsRemaining: totalSeconds
    };
  };

  const completeBonusMission = (type: 'grammar' | 'speaking', proofText?: string, proofImage?: string) => {
    soundService.playSuccess();
    const xpBonus = type === 'grammar' ? 120 : 150;
    const coinsBonus = type === 'grammar' ? 20 : 25;

    const newEntry: BonusMissionEntry = {
      id: 'bonus_' + Date.now(),
      type,
      title: type === 'grammar' ? 'Grammar Sodiqjon Challenge' : 'IELTS GG Speaking Practice',
      externalUrl: type === 'grammar' ? 'https://sodiqjon-cefr-app.vercel.app/' : 'https://ielts-gg.vercel.app/',
      completedAt: new Date().toISOString(),
      xpEarned: xpBonus,
      coinsEarned: coinsBonus,
      proofText,
      proofImage
    };

    setUserProfile(prev => {
      const curStats = prev.bonusStats || {
        grammarBonusCompleted: 0,
        speakingBonusCompleted: 0,
        bonusXpEarned: 0,
        bonusCoinsEarned: 0,
        weeklyBonusProgress: 0,
        monthlyBonusProgress: 0
      };

      const grammarDone = type === 'grammar' ? curStats.grammarBonusCompleted + 1 : curStats.grammarBonusCompleted;
      const speakingDone = type === 'speaking' ? curStats.speakingBonusCompleted + 1 : curStats.speakingBonusCompleted;
      const totalBonusXp = curStats.bonusXpEarned + xpBonus;
      const totalBonusCoins = curStats.bonusCoinsEarned + coinsBonus;
      const totalDone = grammarDone + speakingDone;

      const updatedStats: BonusStats = {
        grammarBonusCompleted: grammarDone,
        speakingBonusCompleted: speakingDone,
        bonusXpEarned: totalBonusXp,
        bonusCoinsEarned: totalBonusCoins,
        weeklyBonusProgress: Math.min(100, Math.round((totalDone / 7) * 100)),
        monthlyBonusProgress: Math.min(100, Math.round((totalDone / 30) * 100))
      };

      return {
        ...prev,
        totalXp: prev.totalXp + xpBonus,
        coins: prev.coins + coinsBonus,
        bonusStats: updatedStats,
        bonusMissionsHistory: [newEntry, ...(prev.bonusMissionsHistory || [])]
      };
    });

    addParentLog(
      `🎁 Bonus Topshiriq Bajarildi: ${type === 'grammar' ? 'Grammar Sodiqjon' : 'IELTS GG Speaking'}`,
      `🎁 Bonus Mission Completed: ${type === 'grammar' ? 'Grammar Sodiqjon' : 'IELTS GG Speaking'}`,
      `Isbot taqdim etildi. Ishlab topildi: +${xpBonus} Bonus XP, +${coinsBonus} Bonus Coins.`
    );

    triggerConfetti();
  };

  const addParentLog = (actionUz: string, actionEn: string, details: string) => {
    const newLog: ParentLog = {
      id: 'log_' + Date.now(),
      timestamp: new Date().toLocaleString(),
      actionUz,
      actionEn,
      details
    };
    setParentLogs(prev => [newLog, ...prev]);
  };

  const updateRewardPrice = (rewardId: string, newPrice: number) => {
    const validPrice = Math.max(0, newPrice);
    setCustomRewardPrices(prev => ({ ...prev, [rewardId]: validPrice }));
    addParentLog(
      `⚙️ Mukofot narxi o'zgartirildi`,
      `⚙️ Reward price updated`,
      `Reward ID: ${rewardId}, Yangi narx: ${validPrice} Coins`
    );
  };

  const redeemReward = (reward: RewardItem): boolean => {
    const actualCost = customRewardPrices[reward.id] !== undefined ? customRewardPrices[reward.id] : reward.coinCost;
    
    if (userProfile.coins < actualCost) {
      soundService.playFail();
      return false;
    }

    soundService.playCoin();
    setUserProfile(prev => ({ ...prev, coins: prev.coins - actualCost }));

    const todayStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    const redeemed: RedeemedReward = {
      id: 'red_' + Date.now(),
      rewardId: reward.id,
      titleUz: reward.titleUz,
      titleEn: reward.titleEn,
      coinCost: actualCost,
      redeemedAt: todayStr,
      status: reward.parentApprovalRequired ? 'pending_approval' : 'claimed'
    };

    setRedeemedRewards(prev => [redeemed, ...prev]);

    addParentLog(
      `🛍️ Mukofot sotib olindi: ${reward.titleUz}`,
      `🛍️ Reward Redeemed: ${reward.titleEn}`,
      `Sarflangan tanga: ${actualCost}. Tasdiqlash holati: ${redeemed.status}`
    );

    return true;
  };

  const approveReward = (redeemedId: string) => {
    soundService.playSuccess();
    setRedeemedRewards(prev =>
      prev.map(r => (r.id === redeemedId ? { ...r, status: 'approved' } : r))
    );
    addParentLog(
      `👍 Ota-ona mukofotni tasdiqladi`,
      `👍 Parent approved reward`,
      `Mukofot ID: ${redeemedId}`
    );
  };

  const addMistakeEntry = (entry: Partial<MistakeEntry>): MistakeEntry => {
    const todayStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const newMistake: MistakeEntry = {
      id: entry.id || 'mistake_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
      userId: entry.userId || userProfile.name || 'Student',
      date: entry.date || todayStr,
      day: entry.day || userProfile.currentDayNumber || 1,
      skill: entry.skill || 'Reading',
      part: entry.part || 'Part 1',
      topic: entry.topic || 'General Topic',
      mistakeCount: typeof entry.mistakeCount === 'number' ? entry.mistakeCount : 1,
      reason: entry.reason || 'Difficulty understanding question context',
      errorCategory: entry.errorCategory || 'Vocabulary',
      difficulty: entry.difficulty || 'Medium',
      correctAnswer: entry.correctAnswer || '',
      userAnswer: entry.userAnswer || '',
      questionNumber: entry.questionNumber || '',
      source: entry.source || 'Wrong Answer Journal',
      createdAt: new Date().toISOString(),
      questionOrItem: entry.questionOrItem || '',
      aiExplanationUz: entry.aiExplanationUz || '',
      aiExplanationEn: entry.aiExplanationEn || '',
      isResolved: false,
      status: 'Open 🔴',
      aiAnalysis: entry.aiAnalysis,
      practiceHistory: entry.practiceHistory || []
    };

    setMistakeJournal(prev => {
      const updated = [newMistake, ...prev.filter(m => m.id !== newMistake.id)];
      fetch('/api/mistakes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMistake)
      }).catch(() => {});
      return updated;
    });

    addParentLog(
      `❌ Yangi Xato Qayd Etildi: ${newMistake.skill} (${newMistake.topic})`,
      `❌ New Mistake Recorded: ${newMistake.skill} (${newMistake.topic})`,
      `Xatolar soni: ${newMistake.mistakeCount}, Sababi: ${newMistake.errorCategory}`
    );

    return newMistake;
  };

  const addPracticeAttempt = (mistakeId: string, attempt: PracticeAttempt) => {
    soundService.playSuccess();
    setMistakeJournal(prev => {
      const updated = prev.map(item => {
        if (item.id === mistakeId) {
          const newHistory = [attempt, ...(item.practiceHistory || [])];
          const newStatus = attempt.mistakesRemaining === 0 ? 'Fixed ✅' : 'Needs Practice 🟡';
          const updatedItem: MistakeEntry = {
            ...item,
            status: newStatus,
            isResolved: attempt.mistakesRemaining === 0,
            practiceHistory: newHistory
          };
          fetch(`/api/mistakes/${mistakeId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedItem)
          }).catch(() => {});
          return updatedItem;
        }
        return item;
      });
      return updated;
    });

    addParentLog(
      `🔁 Xatoni Qayta Ishlash Bajarildi: ID ${mistakeId}`,
      `🔁 Practice Attempt Completed for Mistake ID ${mistakeId}`,
      `Natija: ${attempt.status}, Qolgan xatolar: ${attempt.mistakesRemaining}`
    );
  };

  const resolveMistakeEntry = (id: string) => {
    soundService.playSuccess();
    setMistakeJournal(prev =>
      prev.map(item => {
        if (item.id === id) {
          const updatedItem: MistakeEntry = { ...item, isResolved: true, status: 'Fixed ✅' };
          fetch(`/api/mistakes/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedItem)
          }).catch(() => {});
          return updatedItem;
        }
        return item;
      })
    );
  };

  const recordPartRating = (
    section: 'reading' | 'listening' | 'writing' | 'speaking',
    partId: string,
    rating: DifficultyRating,
    scorePct?: number
  ) => {
    setSkillPartBreakdown(prev => {
      const sectionKey = (section + 'Parts') as keyof SkillPartBreakdown;
      const currentSection = { ...prev[sectionKey] } as Record<string, PartRatingStats>;
      const currentPart = currentSection[partId] || {
        easyCount: 0,
        mediumCount: 0,
        hardCount: 0,
        consecutiveHard: 0,
        accuracyPct: scorePct ?? 75,
        attemptsHistory: []
      };

      const newEasy = rating === 'easy' ? currentPart.easyCount + 1 : currentPart.easyCount;
      const newMed = rating === 'medium' ? currentPart.mediumCount + 1 : currentPart.mediumCount;
      const newHard = rating === 'hard' ? currentPart.hardCount + 1 : currentPart.hardCount;
      const newConsecutiveHard = rating === 'hard' ? currentPart.consecutiveHard + 1 : 0;

      const newHistory = [
        { rating, scorePct: scorePct ?? currentPart.accuracyPct ?? 80, timestamp: new Date().toISOString() },
        ...currentPart.attemptsHistory
      ].slice(0, 10);

      currentSection[partId] = {
        ...currentPart,
        easyCount: newEasy,
        mediumCount: newMed,
        hardCount: newHard,
        consecutiveHard: newConsecutiveHard,
        lastRating: rating,
        accuracyPct: scorePct !== undefined ? scorePct : currentPart.accuracyPct,
        attemptsHistory: newHistory
      };

      return {
        ...prev,
        [sectionKey]: currentSection
      };
    });

    // Automatically log HARD rated parts to Mistake Journal
    if (rating === 'hard') {
      const formattedSkill = section.charAt(0).toUpperCase() + section.slice(1);
      const todayStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      addMistakeEntry({
        skill: formattedSkill,
        part: partId.toUpperCase(),
        topic: `${formattedSkill} ${partId.toUpperCase()} High Difficulty Area`,
        reason: `Marked as HARD during daily practice (Score: ${scorePct ?? 'N/A'}%)`,
        errorCategory: 'High Difficulty Part',
        difficulty: 'Hard',
        date: todayStr,
        day: userProfile.currentDayNumber
      });
    }
  };

  const recordFocusMusicTime = (track: FocusMusicType, minutes: number, section?: string) => {
    setFocusMusicStats(prev => {
      const current = prev[track] || {
        track,
        totalTimeMinutes: 0,
        readingAccuracyPct: 80,
        listeningErrorRatePct: 10,
        writingWordsPerMin: 25,
        speakingEfficiencyPct: 80
      };

      let rAcc = current.readingAccuracyPct;
      let wWpm = current.writingWordsPerMin;

      if (section === 'reading') rAcc = Math.min(100, rAcc + 2);
      if (section === 'writing') wWpm = Math.min(45, wWpm + 1);

      return {
        ...prev,
        [track]: {
          ...current,
          totalTimeMinutes: current.totalTimeMinutes + minutes,
          readingAccuracyPct: rAcc,
          writingWordsPerMin: wWpm
        }
      };
    });
  };


  return (
    <AppContext.Provider
      value={{
        userProfile,
        dayProgresses,
        language,
        soundMuted,
        focusMode,
        isParentMode,
        mistakeJournal,
        redeemedRewards,
        parentLogs,
        achievements,
        skillPartBreakdown,
        focusMusicStats,
        challengeHistory,
        customRewardPrices,
        currentTime,
        currentSessionSeconds,
        isUserOnline,
        setLanguage,
        toggleSound,
        toggleFocusMode,
        setIsParentMode,
        setGroqApiKey,
        verifyParentPin,
        updateUserName,
        updateParentPin,
        setResetPin,
        resetAllProgressWithPin,
        updateResetPinFromParent,
        recordPartRating,
        recordFocusMusicTime,
        updateRewardPrice,
        startChallenge,
        completeMission,
        finishDayMissions,
        checkIsDayUnlocked,
        getUnlockTimeRemaining,
        completeBonusMission,
        simulateMissedDay,
        restartChallenge,
        dismissFailedModal,
        redeemReward,
        approveReward,
        addMistakeEntry,
        addPracticeAttempt,
        resolveMistakeEntry,
        triggerConfetti
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
