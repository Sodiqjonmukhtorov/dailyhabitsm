import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ParticleBackground } from './components/ParticleBackground';
import { Navbar } from './components/Navbar';
import { OnboardingModal } from './components/OnboardingModal';
import { StudentDashboardView } from './components/StudentDashboardView';
import { ParentDashboardView } from './components/ParentDashboardView';
import { Day30Roadmap } from './components/Day30Roadmap';
import { DailyMissionsView } from './components/DailyMissionsView';
import { RewardStoreView } from './components/RewardStoreView';
import { MistakeJournalView } from './components/MistakeJournalView';
import { AchievementGalleryView } from './components/AchievementGalleryView';
import { SynonymVocabView } from './components/SynonymVocabView';
import { SundayStagePrepView } from './components/SundayStagePrepView';
import { WorkoutTrackerView } from './components/WorkoutTrackerView';
import { MissedDayModal } from './components/MissedDayModal';
import { AdaptiveAiLearningView } from './components/AdaptiveAiLearningView';
import { MockExamAnalyticsView } from './components/MockExamAnalyticsView';
import { SmartTimerView } from './components/SmartTimerView';
import { StudyCalendarView } from './components/StudyCalendarView';
import { ChallengeHistoryView } from './components/ChallengeHistoryView';
import { 
  LayoutGrid, ShoppingBag, BookOpen, Trophy, Sparkles, 
  BookMarked, Mic, Dumbbell, UserCheck, LayoutDashboard,
  Brain, BarChart3, Clock, Calendar as CalendarIcon, History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type TabType = 
  | 'student_dashboard' 
  | 'parent_dashboard' 
  | 'adaptive_ai'
  | 'mock_analytics'
  | 'smart_timer'
  | 'study_calendar'
  | 'challenge_history'
  | 'roadmap' 
  | 'missions' 
  | 'synonyms' 
  | 'speaking_prep' 
  | 'workout' 
  | 'store' 
  | 'notebook' 
  | 'achievements';


const AppContent: React.FC = () => {
  const { userProfile, language, isParentMode } = useApp();
  const currentDay = userProfile.currentDayNumber;
  const [activeTab, setActiveTab] = useState<TabType>('student_dashboard');
  const [selectedDayNum, setSelectedDayNum] = useState<number>(currentDay);

  const handleSelectDay = (dayNum: number) => {
    setSelectedDayNum(dayNum);
    setActiveTab('missions');
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-20">
      
      {/* Onboarding Name Modal on First Visit */}
      <OnboardingModal />

      {/* Dynamic Animated Particle Background */}
      <ParticleBackground />

      {/* Global Header & Nav Bar */}
      <Navbar 
        onOpenParentDashboard={() => setActiveTab('parent_dashboard')}
        onOpenStudentDashboard={() => setActiveTab('student_dashboard')}
      />

      {/* Strict Failure Modal Trigger */}
      <MissedDayModal />

      {/* Primary Sub-Navigation Bar */}
      <div className="sticky top-16 z-30 bg-slate-950/90 backdrop-blur-lg border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto gap-2">
          
          <div className="flex items-center gap-2">
            
            {/* Student Panel Tab */}
            <button
              onClick={() => setActiveTab('student_dashboard')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'student_dashboard'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-indigo-400" />
              <span>{language === 'uz' ? "STUDENT PANEL" : "STUDENT DASHBOARD"}</span>
            </button>

            {/* Parent Panel Tab */}
            <button
              onClick={() => setActiveTab('parent_dashboard')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'parent_dashboard'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4 text-amber-400" />
              <span>{language === 'uz' ? "PARENT PANEL" : "PARENT DASHBOARD"}</span>
            </button>

            {/* Adaptive AI Tab */}
            <button
              onClick={() => setActiveTab('adaptive_ai')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'adaptive_ai'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Brain className="w-4 h-4 text-amber-400" />
              <span>{language === 'uz' ? "ADAPTIVE AI" : "ADAPTIVE AI"}</span>
            </button>

            {/* Mock Exam Analytics Tab */}
            <button
              onClick={() => setActiveTab('mock_analytics')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'mock_analytics'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4 text-indigo-400" />
              <span>{language === 'uz' ? "MOCK ANALYTICS" : "MOCK ANALYTICS"}</span>
            </button>

            {/* Smart Timer Tab */}
            <button
              onClick={() => setActiveTab('smart_timer')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'smart_timer'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>{language === 'uz' ? "SMART TIMER" : "SMART TIMER"}</span>
            </button>

            {/* Study Calendar Tab */}
            <button
              onClick={() => setActiveTab('study_calendar')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'study_calendar'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <CalendarIcon className="w-4 h-4 text-indigo-400" />
              <span>{language === 'uz' ? "TAQVIM" : "CALENDAR"}</span>
            </button>

            {/* Challenge History Tab */}
            <button
              onClick={() => setActiveTab('challenge_history')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'challenge_history'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <History className="w-4 h-4 text-purple-400" />
              <span>{language === 'uz' ? "TARIX" : "HISTORY"}</span>
            </button>

            {/* Roadmap Tab */}

            <button
              onClick={() => setActiveTab('roadmap')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'roadmap'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>{language === 'uz' ? "MARAFON MAP" : "30-DAY MAP"}</span>
            </button>

            {/* Daily Mission Plan */}
            <button
              onClick={() => {
                setSelectedDayNum(currentDay);
                setActiveTab('missions');
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'missions'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{language === 'uz' ? `DAY ${selectedDayNum} REJA` : `DAY ${selectedDayNum} PLAN`}</span>
            </button>

            {/* Synonyms */}
            <button
              onClick={() => setActiveTab('synonyms')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'synonyms'
                  ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <BookMarked className="w-4 h-4 text-purple-400" />
              <span>{language === 'uz' ? "SYNONYMS" : "SYNONYMS"}</span>
            </button>

            {/* Stage Prep */}
            <button
              onClick={() => setActiveTab('speaking_prep')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'speaking_prep'
                  ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg shadow-rose-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Mic className="w-4 h-4 text-rose-400" />
              <span>{language === 'uz' ? "STAGE PREP" : "STAGE PREP"}</span>
            </button>

            {/* Workout Tracker */}
            <button
              onClick={() => setActiveTab('workout')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'workout'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Dumbbell className="w-4 h-4 text-emerald-400" />
              <span>{language === 'uz' ? "WORKOUT" : "WORKOUT"}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('store')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'store'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{language === 'uz' ? "REWARDS" : "REWARDS"}</span>
            </button>

            <button
              onClick={() => setActiveTab('notebook')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'notebook'
                  ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{language === 'uz' ? "XATOLAR" : "JOURNAL"}</span>
            </button>

            <button
              onClick={() => setActiveTab('achievements')}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center gap-2 transition-all shrink-0 ${
                activeTab === 'achievements'
                  ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>{language === 'uz' ? "BADGES" : "BADGES"}</span>
            </button>
          </div>

        </div>
      </div>

      {/* Main Screen View Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-24 md:pb-12">
        <AnimatePresence mode="wait">
          
          {activeTab === 'student_dashboard' && (
            <motion.div
              key="student_dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <StudentDashboardView />
            </motion.div>
          )}

          {activeTab === 'parent_dashboard' && (
            <motion.div
              key="parent_dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ParentDashboardView />
            </motion.div>
          )}

          {activeTab === 'adaptive_ai' && (
            <motion.div
              key="adaptive_ai"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <AdaptiveAiLearningView />
            </motion.div>
          )}

          {activeTab === 'mock_analytics' && (
            <motion.div
              key="mock_analytics"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <MockExamAnalyticsView />
            </motion.div>
          )}

          {activeTab === 'smart_timer' && (
            <motion.div
              key="smart_timer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <SmartTimerView />
            </motion.div>
          )}

          {activeTab === 'study_calendar' && (
            <motion.div
              key="study_calendar"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <StudyCalendarView />
            </motion.div>
          )}

          {activeTab === 'challenge_history' && (
            <motion.div
              key="challenge_history"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <ChallengeHistoryView />
            </motion.div>
          )}


          {activeTab === 'roadmap' && (
            <motion.div
              key="roadmap"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <Day30Roadmap onSelectDay={handleSelectDay} />
            </motion.div>
          )}

          {activeTab === 'missions' && (
            <motion.div
              key="missions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <DailyMissionsView
                dayNum={selectedDayNum}
                onBackToRoadmap={() => setActiveTab('roadmap')}
              />
            </motion.div>
          )}

          {activeTab === 'synonyms' && (
            <motion.div
              key="synonyms"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <SynonymVocabView />
            </motion.div>
          )}

          {activeTab === 'speaking_prep' && (
            <motion.div
              key="speaking_prep"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <SundayStagePrepView />
            </motion.div>
          )}

          {activeTab === 'workout' && (
            <motion.div
              key="workout"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <WorkoutTrackerView />
            </motion.div>
          )}

          {activeTab === 'store' && (
            <motion.div
              key="store"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <RewardStoreView />
            </motion.div>
          )}

          {activeTab === 'notebook' && (
            <motion.div
              key="notebook"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <MistakeJournalView />
            </motion.div>
          )}

          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <AchievementGalleryView />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Mobile Bottom Navigation Bar (Visible on md:hidden) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/80 px-2 py-2 flex items-center justify-around shadow-2xl">
        <button
          onClick={() => setActiveTab('student_dashboard')}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition ${
            activeTab === 'student_dashboard' ? 'text-indigo-400 font-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] uppercase font-bold tracking-tight">Dashboard</span>
        </button>

        <button
          onClick={() => {
            setSelectedDayNum(currentDay);
            setActiveTab('missions');
          }}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition ${
            activeTab === 'missions' ? 'text-indigo-400 font-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span className="text-[10px] uppercase font-bold tracking-tight">Missions</span>
        </button>

        <button
          onClick={() => setActiveTab('adaptive_ai')}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition ${
            activeTab === 'adaptive_ai' ? 'text-indigo-400 font-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Brain className="w-5 h-5 text-purple-400" />
          <span className="text-[10px] uppercase font-bold tracking-tight">Adaptive AI</span>
        </button>

        <button
          onClick={() => setActiveTab('smart_timer')}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition ${
            activeTab === 'smart_timer' ? 'text-emerald-400 font-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Clock className="w-5 h-5 text-emerald-400" />
          <span className="text-[10px] uppercase font-bold tracking-tight">Timer</span>
        </button>

        <button
          onClick={() => setActiveTab('store')}
          className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition ${
            activeTab === 'store' ? 'text-amber-400 font-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="w-5 h-5 text-amber-400" />
          <span className="text-[10px] uppercase font-bold tracking-tight">Store</span>
        </button>
      </nav>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
