import React, { useState, useEffect } from 'react';
import { UserProgress, StudentModel, GradeLevel } from './types';
import { LandingPage } from './components/LandingPage';
import { Learn } from './components/Learn';
import { TutorChat } from './components/TutorChat';
import { Practice } from './components/Practice';
import { KnowledgeGraph } from './components/KnowledgeGraph';
import { Progress } from './components/Progress';
import { AchievementsView } from './components/AchievementsView';
import { ParentPortal } from './components/ParentPortal';
import { TeacherPortal } from './components/TeacherPortal';
import { Settings } from './components/Settings';
import { CURRICULUM } from './curriculum';
import { Language, TRANSLATIONS } from './lib/translations';
import {
  BrainCircuit,
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  Trophy,
  Activity,
  Award,
  Zap,
  Settings as SettingsIcon,
  Compass,
  Users,
  Eye,
  LogOut,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  Play,
  Flame,
  Lock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('mathmentor_language');
    return (saved === 'th' || saved === 'en') ? saved : 'en';
  });
  const t = TRANSLATIONS[language];

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('mathmentor_language', lang);
  };

  const [userRole, setUserRole] = useState<'student' | 'parent' | 'teacher' | 'landing'>('landing');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [studentModel, setStudentModel] = useState<StudentModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPracticeTopic, setSelectedPracticeTopic] = useState<{ id: string; title: string } | null>(null);
  const [selectedLearnLessonId, setSelectedLearnLessonId] = useState<string | null>(null);
  const [selectedLearnGrade, setSelectedLearnGrade] = useState<GradeLevel | null>(null);

  // Helper to map dynamic weak topic strings to standard Curriculum Topics
  const mapWeakTopicToCurriculum = (weakTopic: string) => {
    const normalized = weakTopic.toLowerCase();
    
    // Direct match in topics or lessons
    for (const course of CURRICULUM) {
      for (const topic of course.topics) {
        if (topic.title.toLowerCase().includes(normalized) || normalized.includes(topic.title.toLowerCase())) {
          return { id: topic.id, title: topic.title };
        }
        for (const lesson of topic.lessons) {
          if (lesson.title.toLowerCase().includes(normalized) || normalized.includes(lesson.title.toLowerCase())) {
            return { id: topic.id, title: topic.title };
          }
        }
      }
    }
    
    // Keyword fallbacks
    if (normalized.includes('quadratic') || normalized.includes('parabola') || normalized.includes('roots')) {
      return { id: 'g10-quadratic', title: 'Quadratic Equations & parabolas' };
    }
    if (normalized.includes('slope') || normalized.includes('intercept') || normalized.includes('linear') || normalized.includes('pythagorean') || normalized.includes('triangle')) {
      return { id: 'g9-linear-equations', title: 'Linear Equations & Graphs' };
    }
    if (normalized.includes('logarithm') || normalized.includes('exponential') || normalized.includes('growth')) {
      return { id: 'g11-logarithms', title: 'Exponential & Logarithmic Functions' };
    }
    if (normalized.includes('calculus') || normalized.includes('derivative') || normalized.includes('limit') || normalized.includes('tangent')) {
      return { id: 'g12-calculus', title: 'Differential Calculus' };
    }
    
    return { id: 'g9-linear-equations', title: 'Linear Equations & Graphs' };
  };

  // Sync state with server
  const syncState = () => {
    fetch('/api/student/progress')
      .then((res) => res.json())
      .then((res) => {
        setProgress(res.progress);
        setStudentModel(res.studentModel);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error syncing backend progress:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    syncState();
    
    // Register PWA Service Worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then((reg) => console.log('Service Worker registered successfully:', reg.scope))
          .catch((err) => console.error('Service Worker registration failed:', err));
      });
    }
  }, []);

  const handleStartOnboarding = (role: 'student' | 'parent' | 'teacher') => {
    setUserRole(role);
    if (role === 'student') {
      setActiveTab('dashboard');
    } else if (role === 'parent') {
      setActiveTab('parent');
    } else if (role === 'teacher') {
      setActiveTab('teacher');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400 font-mono">
        <Activity size={36} className="animate-spin text-emerald-400 mb-2" />
        <span>{language === 'en' ? 'Synchronizing Educational Models...' : 'กำลังประมวลผลโมเดลการศึกษา...'}</span>
      </div>
    );
  }

  // If user has not onboarded yet, show Landing Page
  if (userRole === 'landing') {
    return <LandingPage onStart={handleStartOnboarding} language={language} onLanguageChange={handleLanguageChange} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row relative" id="applet-viewport">
      
      {/* Floating Language Switcher (Top Right Section of Screen) */}
      <div className="fixed top-4 right-4 lg:top-6 lg:right-10 z-50 flex items-center gap-1 bg-slate-900 border border-slate-800 p-0.5 rounded-full shadow-2xl backdrop-blur-md">
        <button
          onClick={() => handleLanguageChange('en')}
          className={`px-3 py-1 text-[10px] font-mono font-bold rounded-full transition-all cursor-pointer ${
            language === 'en'
              ? 'bg-emerald-500 text-slate-950 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850/40'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => handleLanguageChange('th')}
          className={`px-3 py-1 text-[10px] font-mono font-bold rounded-full transition-all cursor-pointer ${
            language === 'th'
              ? 'bg-emerald-500 text-slate-950 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850/40'
          }`}
        >
          TH
        </button>
      </div>

      {/* Decorative ambient lighting */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none"></div>

      {/* Sidebar Navigation (Apple Inspired Minimal) */}
      <aside className="w-full lg:w-72 bg-slate-900/60 lg:min-h-screen border-b lg:border-b-0 lg:border-r border-slate-850 backdrop-blur-xl flex flex-col justify-between p-6 shrink-0 relative z-10">
        <div className="space-y-6">
          
          {/* Logo & Platform Info */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center shadow">
              <BrainCircuit className="text-emerald-400" size={22} />
            </div>
            <div className="text-left">
              <h1 className="font-sans font-bold text-base text-white leading-none tracking-tight">
                MathMentor <span className="text-emerald-400 font-extrabold">AI</span>
              </h1>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mt-1">{t.socraticTutor}</span>
            </div>
          </div>

          {/* User Brief profile banner */}
          {progress && (
            <div className="bg-slate-950/40 p-3.5 rounded-2xl border border-slate-850 space-y-2.5 text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold font-mono border border-slate-750 text-slate-200">
                  {progress.name.charAt(0)}
                </div>
                <div>
                  <span className="text-xs font-semibold block text-slate-200">{progress.name}</span>
                  <span className="text-[10px] text-slate-500 font-mono">{language === 'en' ? 'Streak:' : 'เรียนต่อเนื่อง:'} 🔥 {progress.streak} {language === 'en' ? 'days' : 'วัน'}</span>
                </div>
              </div>

              {/* XP Progression Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-[9px] font-mono text-slate-400">
                  <span>Level {progress.level}</span>
                  <span>{progress.xp % 1000} / 1000 XP</span>
                </div>
                <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-800/40">
                  <div
                    className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: `${(progress.xp % 1000) / 10}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          {/* Tabs Menu List */}
          <nav className="space-y-1" id="sidebar-navigation">
            {/* Student Tabs */}
            {userRole === 'student' && (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                    activeTab === 'dashboard'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
                  }`}
                >
                  <LayoutDashboard size={16} />
                  <span>{t.dashboard}</span>
                </button>

                <button
                  onClick={() => setActiveTab('learn')}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                    activeTab === 'learn'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
                  }`}
                >
                  <BookOpen size={16} />
                  <span>{t.learnCurriculum}</span>
                </button>

                <button
                  onClick={() => setActiveTab('tutor_chat')}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                    activeTab === 'tutor_chat'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
                  }`}
                >
                  <MessageSquare size={16} />
                  <span>{t.socraticAiTutor}</span>
                </button>

                <button
                  onClick={() => setActiveTab('practice')}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                    activeTab === 'practice'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
                  }`}
                >
                  <Award size={16} />
                  <span>{t.practiceArena}</span>
                </button>

                <button
                  onClick={() => setActiveTab('knowledge_graph')}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                    activeTab === 'knowledge_graph'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
                  }`}
                >
                  <Compass size={16} />
                  <span>{t.conceptMap}</span>
                </button>

                <button
                  onClick={() => setActiveTab('progress')}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                    activeTab === 'progress'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
                  }`}
                >
                  <Activity size={16} />
                  <span>{t.myProgress}</span>
                </button>

                <button
                  onClick={() => setActiveTab('achievements')}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                    activeTab === 'achievements'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
                  }`}
                >
                  <Trophy size={16} />
                  <span>{t.milestonesBadges}</span>
                </button>
              </>
            )}

            {/* Parent Tabs */}
            {userRole === 'parent' && (
              <button
                onClick={() => setActiveTab('parent')}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                  activeTab === 'parent'
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
                }`}
              >
                <Compass size={16} />
                <span>{t.parentDashboard}</span>
              </button>
            )}

            {/* Teacher Tabs */}
            {userRole === 'teacher' && (
              <button
                onClick={() => setActiveTab('teacher')}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                  activeTab === 'teacher'
                    ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
                }`}
              >
                <Users size={16} />
                <span>{t.teacherDashboard}</span>
              </button>
            )}

            {/* Shared settings button */}
            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center gap-3 transition-all ${
                activeTab === 'settings'
                  ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/20'
              }`}
            >
              <SettingsIcon size={16} />
              <span>{t.systemPreferences}</span>
            </button>
          </nav>

        </div>

        {/* Observer Switching & Logout */}
        <div className="space-y-2 mt-6 border-t border-slate-850 pt-4">
          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 pl-1">
            <Eye size={12} strokeWidth={1.5} />
            <span>{t.rolePresets}</span>
          </div>

          <div className="grid grid-cols-3 gap-1">
            <button
              onClick={() => { setUserRole('student'); setActiveTab('dashboard'); }}
              className={`py-1 rounded text-[9px] font-mono uppercase tracking-wider ${userRole === 'student' ? 'bg-emerald-950 border border-emerald-900/50 text-emerald-400 font-bold' : 'bg-slate-950 text-slate-400 border border-transparent'}`}
            >
              {language === 'en' ? 'Std' : 'นร.'}
            </button>
            <button
              onClick={() => { setUserRole('parent'); setActiveTab('parent'); }}
              className={`py-1 rounded text-[9px] font-mono uppercase tracking-wider ${userRole === 'parent' ? 'bg-sky-950 border border-sky-900/50 text-sky-400 font-bold' : 'bg-slate-950 text-slate-400 border border-transparent'}`}
            >
              {language === 'en' ? 'Prnt' : 'ปค.'}
            </button>
            <button
              onClick={() => { setUserRole('teacher'); setActiveTab('teacher'); }}
              className={`py-1 rounded text-[9px] font-mono uppercase tracking-wider ${userRole === 'teacher' ? 'bg-purple-950 border border-purple-900/50 text-purple-400 font-bold' : 'bg-slate-950 text-slate-400 border border-transparent'}`}
            >
              {language === 'en' ? 'Tchr' : 'ครู'}
            </button>
          </div>

          <button
            onClick={() => setUserRole('landing')}
            className="w-full py-2 text-[11px] font-semibold text-red-400 hover:text-red-300 flex items-center justify-center gap-2 mt-2 transition-colors cursor-pointer"
          >
            <LogOut size={13} />
            <span>{t.exitDashboard}</span>
          </button>
        </div>

      </aside>

      {/* Main Panel Content Stage */}
      <main className="flex-1 p-6 md:p-8 lg:p-10 max-h-screen overflow-y-auto relative z-10">
        
        {/* Render active tabs */}
        {activeTab === 'dashboard' && progress && studentModel && (
          <div className="space-y-6" id="dashboard-tab-content">
            
            {/* Header / Intro Card */}
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6 text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
              <div className="space-y-1">
                <span className="text-xxs font-mono text-emerald-400 uppercase tracking-widest block font-semibold">{t.homeDashboard}</span>
                <h2 className="text-2xl font-bold text-white tracking-tight leading-tight">{language === 'en' ? 'Welcome back,' : 'ยินดีต้อนรับกลับมา,'} {progress.name}!</h2>
                <p className="text-xs text-slate-300">
                  {t.readyToLevelUp}
                </p>
              </div>

              {/* Learning Streak */}
              <div className="flex items-center gap-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/60 shadow-sm shrink-0">
                <div className="text-right">
                  <span className="block text-xxs font-mono text-slate-500 uppercase">{t.learningStreak}</span>
                  <span className="text-sm font-bold text-slate-100 font-mono">🔥 {progress.streak} {t.daysActive}</span>
                </div>
              </div>
            </div>

            {/* Daily stats bento cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              
              {/* Daily Target Progress */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-md flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{t.todayGoal}</span>
                  <span className="text-emerald-400 font-bold">{progress.todayMinutes} / {progress.dailyGoalMinutes} {language === 'en' ? 'mins' : 'นาที'}</span>
                </div>
                <div className="space-y-2">
                  <span className="text-2xl font-bold text-white font-mono">
                    {Math.round((progress.todayMinutes / progress.dailyGoalMinutes) * 100)}%
                  </span>
                  <p className="text-xxs text-slate-400 leading-normal">
                    {t.completeToReachTarget}
                  </p>
                </div>
                {/* Progress bar slider */}
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                  <div
                    className="h-full bg-emerald-400 rounded-full"
                    style={{ width: `${Math.min(100, (progress.todayMinutes / progress.dailyGoalMinutes) * 100)}%` }}
                  ></div>
                </div>
              </div>

              {/* Cognitive Mastery Index */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-md flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{t.masteryRating}</span>
                  <span className="text-sky-400 font-bold">{t.stable}</span>
                </div>
                <div className="space-y-1.5">
                  <span className="text-3xl font-bold text-white font-mono">{studentModel.masteryScore}%</span>
                  <p className="text-xxs text-slate-400 leading-normal">
                    {t.calculatedRealtime}
                  </p>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                  <div
                    className="h-full bg-sky-400 rounded-full"
                    style={{ width: `${studentModel.masteryScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Estimate Exam Score */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-md flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{t.estExamScore}</span>
                  <span className="text-purple-400 font-bold">{t.excellent}</span>
                </div>
                <div className="space-y-1.5">
                  <span className="text-3xl font-bold text-white font-mono">
                    {Math.min(100, Math.max(50, studentModel.masteryScore + 25))}%
                  </span>
                  <p className="text-xxs text-slate-400 leading-normal">
                    {t.predictiveScore}
                  </p>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                  <div
                    className="h-full bg-purple-400 rounded-full"
                    style={{ width: `${Math.min(100, Math.max(50, studentModel.masteryScore + 25))}%` }}
                  ></div>
                </div>
              </div>

            </div>

            {/* Recommended Lesson Box */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-purple-950 border border-purple-800 rounded-lg text-[10px] text-purple-300 font-mono uppercase tracking-wider font-semibold">
                  <Sparkles size={11} />
                  <span>{t.nextAiDirective}</span>
                </div>
                <h3 className="font-semibold text-white tracking-tight leading-none">{language === 'en' ? 'Slope-Intercept Form (y = mx + b)' : 'รูปสมการความชันจุดตัด (y = mx + b)'}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {language === 'en' 
                    ? 'You are currently showing strong aptitude in algebraic manipulations. Dive into Linear Graphs to strengthen your coordinate geometry benchmarks.' 
                    : 'คุณมีทักษะในการดัดแปลงพืชคณิตที่โดดเด่น ลองข้ามไปวิเคราะห์รูปกราฟเส้นตรงเพื่อยึดโยงพื้นฐานเรขาคณิตวิเคราะห์ให้แข็งแกร่งยิ่งขึ้น'}
                </p>
              </div>

              <button
                onClick={() => setActiveTab('learn')}
                className="py-3 px-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 shrink-0 cursor-pointer active:scale-98 transition-all"
                id="dashboard-continue-study-btn"
              >
                <BookOpen size={14} />
                <span>{t.studyConceptNow}</span>
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Study Roadmap Section */}
            {(() => {
              const roadmapItems = [
                {
                  id: 'g9-linear-1',
                  title: language === 'en' ? 'Slope-Intercept Form (y = mx + b)' : 'รูปสมการความชันจุดตัด (y = mx + b)',
                  description: language === 'en' ? 'Graphing linear relations and rates of change.' : 'การวาดกราฟความสัมพันธ์เชิงเส้นและอัตราการเปลี่ยนแปลง',
                  grade: 'grade-9' as const,
                  gradeLabel: language === 'en' ? 'Grade 9' : 'ม.3',
                  topicId: 'g9-linear-equations',
                  topicTitle: 'Linear Equations & Graphs',
                },
                {
                  id: 'g9-linear-2',
                  title: language === 'en' ? 'Pythagorean Theorem' : 'ทฤษฎีบทพีทาโกรัส',
                  description: language === 'en' ? 'Geometric relationship of right-angled triangles.' : 'ความสัมพันธ์ทางเรขาคณิตของรูปสามเหลี่ยมมุมฉาก',
                  grade: 'grade-9' as const,
                  gradeLabel: language === 'en' ? 'Grade 9' : 'ม.3',
                  topicId: 'g9-linear-equations',
                  topicTitle: 'Linear Equations & Graphs',
                },
                {
                  id: 'g10-quad-1',
                  title: language === 'en' ? 'The Quadratic Formula' : 'สูตรกำลังสอง (Quadratic Formula)',
                  description: language === 'en' ? 'Solving second-degree curves and parabolas.' : 'การแก้สมการกำลังสองและการแสดงผลพาราโบลา',
                  grade: 'grade-10' as const,
                  gradeLabel: language === 'en' ? 'Grade 10' : 'ม.4',
                  topicId: 'g10-quadratic',
                  topicTitle: 'Quadratic Equations & parabolas',
                },
                {
                  id: 'g11-log-1',
                  title: language === 'en' ? 'Introduction to Logarithms' : 'บทนำเรื่องลอการิทึม',
                  description: language === 'en' ? 'Exponential scaling and logarithmic growth.' : 'มาตราส่วนเลขชี้กำลังและการเติบโตแบบลอการิทึม',
                  grade: 'grade-11' as const,
                  gradeLabel: language === 'en' ? 'Grade 11' : 'ม.5',
                  topicId: 'g11-logarithms',
                  topicTitle: 'Exponential & Logarithmic Functions',
                },
                {
                  id: 'g12-calc-1',
                  title: language === 'en' ? 'Concept of the Derivative' : 'แนวคิดพื้นฐานของอนุพันธ์',
                  description: language === 'en' ? 'Rates of change and geometric tangent limits.' : 'อัตราการเปลี่ยนแปลงและลิมิตของเส้นสัมผัสทางเรขาคณิต',
                  grade: 'grade-12' as const,
                  gradeLabel: language === 'en' ? 'Grade 12' : 'ม.6',
                  topicId: 'g12-calculus',
                  topicTitle: 'Differential Calculus',
                },
              ];

              // 1. Determine raw isWeak / isStrong tags
              const roadmapWithRaw = roadmapItems.map((item) => {
                const isWeak = studentModel.weakTopics.some((wt) => {
                  const normalizedWt = wt.toLowerCase();
                  const normalizedTopicTitle = item.topicTitle.toLowerCase();
                  const normalizedItemTitle = item.title.toLowerCase();
                  return (
                    normalizedWt.includes(normalizedTopicTitle) ||
                    normalizedTopicTitle.includes(normalizedWt) ||
                    normalizedWt.includes(normalizedItemTitle) ||
                    normalizedItemTitle.includes(normalizedWt)
                  );
                });

                const isStrong = studentModel.strongTopics.some((st) => {
                  const normalizedSt = st.toLowerCase();
                  const normalizedTopicTitle = item.topicTitle.toLowerCase();
                  const normalizedItemTitle = item.title.toLowerCase();
                  return (
                    normalizedSt.includes(normalizedTopicTitle) ||
                    normalizedTopicTitle.includes(normalizedSt) ||
                    normalizedSt.includes(normalizedItemTitle) ||
                    normalizedItemTitle.includes(normalizedSt)
                  );
                });

                return { ...item, isWeak, isStrong };
              });

              // 2. Chronological prerequisite locks
              let hasEncounteredWeak = false;
              const roadmapItemsFinal = roadmapWithRaw.map((item) => {
                let status: 'gap_detected' | 'locked' | 'ready' | 'mastered' = 'ready';

                if (item.isWeak) {
                  status = 'gap_detected';
                  hasEncounteredWeak = true;
                } else if (hasEncounteredWeak) {
                  status = 'locked';
                } else if (item.isStrong) {
                  status = 'mastered';
                } else {
                  status = 'ready';
                }

                return { ...item, status };
              });

              const handleRouteToLesson = (lessonId: string, grade: GradeLevel) => {
                setSelectedLearnLessonId(lessonId);
                setSelectedLearnGrade(grade);
                setActiveTab('learn');
              };

              const handleRouteToPractice = (topicId: string, topicTitle: string) => {
                setSelectedPracticeTopic({ id: topicId, title: topicTitle });
                setActiveTab('practice');
              };

              return (
                <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6 shadow-xl space-y-4 text-left" id="dashboard-roadmap-section">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-850 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Compass className="text-emerald-400 animate-pulse" size={18} />
                        <h3 className="font-semibold text-white tracking-tight text-sm">
                          {t.studyRoadmap}
                        </h3>
                      </div>
                      <p className="text-xxs text-slate-400 leading-normal">
                        {t.roadmapSubtitle}
                      </p>
                    </div>

                    {/* Status Legends */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-mono text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                        <span className="font-bold text-amber-400">{t.masteryGapDetected}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                        <span className="font-bold text-emerald-400">{t.readyToLearn}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-slate-600"></span>
                        <span>{t.lockedPrerequisite}</span>
                      </div>
                    </div>
                  </div>

                  {/* Timeline Cards Container */}
                  <div className="relative flex items-stretch gap-4 overflow-x-auto pb-4 pt-2 snap-x scrollbar-thin">
                    
                    {/* Visual Connection line */}
                    <div className="absolute top-12 left-10 right-10 h-0.5 bg-slate-800/60 hidden md:block z-0"></div>

                    {roadmapItemsFinal.map((item, index) => {
                      const isGap = item.status === 'gap_detected';
                      const isLocked = item.status === 'locked';
                      const isMastered = item.status === 'mastered';
                      const isReady = item.status === 'ready';

                      // Decide coloring card theme
                      let cardBorderColor = 'border-slate-800/60';
                      let cardBg = 'bg-slate-950/40';
                      let dotColor = 'bg-slate-700';
                      let badgeBg = 'bg-slate-900 border-slate-800 text-slate-400';
                      let badgeText = t.lockedPrerequisite;

                      if (isGap) {
                        cardBorderColor = 'border-amber-500/40 shadow-lg shadow-amber-500/5';
                        cardBg = 'bg-amber-950/10';
                        dotColor = 'bg-amber-500 ring-4 ring-amber-500/20';
                        badgeBg = 'bg-amber-950/50 border-amber-500/30 text-amber-400';
                        badgeText = t.masteryGapDetected;
                      } else if (isMastered || isReady) {
                        cardBorderColor = 'border-emerald-500/30';
                        cardBg = 'bg-slate-950/30';
                        dotColor = 'bg-emerald-500 ring-4 ring-emerald-500/20';
                        badgeBg = 'bg-emerald-950/50 border-emerald-500/30 text-emerald-400';
                        badgeText = isMastered ? (language === 'en' ? 'Mastered' : 'เชี่ยวชาญแล้ว') : t.readyToLearn;
                      }

                      return (
                        <div
                          key={item.id}
                          className={`w-72 shrink-0 snap-align-start border rounded-2xl p-4 flex flex-col justify-between space-y-4 relative z-10 transition-all duration-300 ${cardBg} ${cardBorderColor} ${
                            isLocked ? 'opacity-40 select-none' : 'hover:scale-[1.01] hover:border-slate-700'
                          }`}
                        >
                          {/* Top row with sequence node dot & grade badge */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              {/* Sequence node dot */}
                              <span className={`w-3 h-3 rounded-full flex items-center justify-center ${dotColor}`}>
                                {isLocked && <Lock size={6} className="text-slate-950" />}
                              </span>
                              <span className="text-[10px] font-mono text-slate-500">#{index + 1}</span>
                            </div>
                            
                            <span className="text-[9px] font-mono font-bold px-2 py-0.5 bg-slate-900 border border-slate-800 rounded-md text-slate-300">
                              {item.gradeLabel}
                            </span>
                          </div>

                          {/* Lesson content */}
                          <div className="space-y-1">
                            <h4 className="font-bold text-white text-xs tracking-tight line-clamp-1">
                              {item.title}
                            </h4>
                            <p className="text-[10px] text-slate-400 leading-normal line-clamp-2">
                              {item.description}
                            </p>
                          </div>

                          {/* Status Badge */}
                          <div className="flex items-center justify-between pt-2 border-t border-slate-900/50">
                            <div className={`inline-flex items-center gap-1 px-2 py-0.5 border rounded-md text-[9px] font-mono font-bold ${badgeBg}`}>
                              {isGap && <AlertCircle size={9} />}
                              {isLocked && <Lock size={9} />}
                              {(isMastered || isReady) && <CheckCircle size={9} />}
                              <span>{badgeText}</span>
                            </div>

                            {/* Actions block */}
                            {!isLocked && (
                              <div className="flex items-center gap-1.5">
                                {isGap ? (
                                  <>
                                    <button
                                      onClick={() => handleRouteToPractice(item.topicId, item.topicTitle)}
                                      className="py-1 px-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-lg text-[9px] font-mono font-bold transition-all cursor-pointer"
                                      title={t.practiceBtn}
                                    >
                                      {t.practiceBtn}
                                    </button>
                                    <button
                                      onClick={() => handleRouteToLesson(item.id, item.grade)}
                                      className="py-1 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[9px] font-mono font-bold transition-all cursor-pointer"
                                      title={t.reviewTopic}
                                    >
                                      {t.reviewTopic}
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    onClick={() => handleRouteToLesson(item.id, item.grade)}
                                    className="py-1 px-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-[9px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1"
                                    title={t.startLesson}
                                  >
                                    <span>{t.startLesson}</span>
                                    <ArrowRight size={9} />
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* Grid: Weak Topics Checklist & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
              
              {/* Weak topics */}
              <div className="lg:col-span-1 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
                <h3 className="font-semibold text-white tracking-tight text-sm">{t.focusRequiredTopics}</h3>
                <p className="text-xxs text-slate-400">{t.evaluationEngineRecommends}</p>
                
                <div className="space-y-2">
                  {studentModel.weakTopics.map((topic, index) => {
                    const mapped = mapWeakTopicToCurriculum(topic);
                    return (
                      <div key={index} className="flex items-center justify-between gap-3 bg-slate-950/40 p-3.5 rounded-2xl border border-slate-850 text-xs text-slate-300 group hover:border-amber-500/30 transition-all duration-300">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 animate-pulse"></span>
                          <span className="truncate font-medium">{topic}</span>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedPracticeTopic(mapped);
                            setActiveTab('practice');
                          }}
                          className="flex items-center gap-1.5 py-1.5 px-3 bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-slate-950 rounded-xl font-bold text-[10px] transition-all cursor-pointer active:scale-95 shrink-0 border border-amber-500/20 hover:border-transparent"
                          title={`Start Practice for ${mapped.title}`}
                          id={`start-practice-btn-${index}`}
                        >
                          <Play size={10} fill="currentColor" />
                          <span>{t.practiceBtn}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Activity Progress curve */}
              <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
                <h3 className="font-semibold text-white tracking-tight text-sm">{t.historicalAccuracyLog}</h3>
                
                {/* SVG Graph representation */}
                <div className="w-full h-44 bg-slate-950/50 rounded-2xl border border-slate-850 p-4 flex flex-col justify-between">
                  <svg className="w-full h-full" viewBox="0 0 500 120" preserveAspectRatio="none">
                    <line x1="0" y1="30" x2="500" y2="30" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
                    <line x1="0" y1="60" x2="500" y2="60" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
                    <line x1="0" y1="90" x2="500" y2="90" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
                    <path
                      d="M 0 110 L 100 80 L 200 85 L 300 45 L 400 30 L 500 25"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                    />
                  </svg>
                  <div className="flex justify-between text-[10px] font-mono text-slate-500 px-1 mt-1">
                    <span>{t.mon}</span>
                    <span>{t.wed}</span>
                    <span>{t.fri}</span>
                    <span>{t.today}</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Dynamic page routes */}
        {activeTab === 'learn' && (
          <Learn
            onAddXP={(amt) => progress && setProgress({ ...progress, xp: progress.xp + amt })}
            language={language}
            initialLessonId={selectedLearnLessonId}
            initialGrade={selectedLearnGrade}
          />
        )}

        {activeTab === 'tutor_chat' && studentModel && (
          <TutorChat
            studentModel={studentModel}
            onUpdateModel={(newModel) => setStudentModel(newModel)}
            onUpdateProgress={syncState}
          />
        )}

        {activeTab === 'practice' && (
          <Practice
            onAddXP={(amt) => progress && setProgress({ ...progress, xp: progress.xp + amt })}
            onUpdateProgress={syncState}
            initialTopicId={selectedPracticeTopic?.id}
            initialTopicTitle={selectedPracticeTopic?.title}
            language={language}
          />
        )}

        {activeTab === 'knowledge_graph' && (
          <KnowledgeGraph onSelectLesson={(lessonId) => setActiveTab('learn')} />
        )}

        {activeTab === 'progress' && studentModel && (
          <Progress studentModel={studentModel} />
        )}

        {activeTab === 'achievements' && progress && (
          <AchievementsView progress={progress} />
        )}

        {activeTab === 'parent' && userRole === 'parent' && (
          <ParentPortal />
        )}

        {activeTab === 'teacher' && userRole === 'teacher' && (
          <TeacherPortal />
        )}

        {activeTab === 'settings' && (
          <Settings onUpdateProgress={syncState} />
        )}

      </main>

    </div>
  );
}
