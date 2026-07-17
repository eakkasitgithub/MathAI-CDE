export type GradeLevel = 'grade-9' | 'grade-10' | 'grade-11' | 'grade-12';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  concept: string;
  visualizationType: 'interactive' | 'graph' | 'equation' | 'geometry' | 'real-life';
  visualizationData: any;
  realLifeExamples: {
    sports?: string;
    business?: string;
    engineering?: string;
    programming?: string;
    physics?: string;
    finance?: string;
    dailyLife?: string;
  };
  interactiveExplanation: {
    prompt: string;
    steps: {
      label: string;
      formula: string;
      description: string;
    }[];
  };
  knowledgeCheck: {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  }[];
  summary: string;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface Course {
  grade: GradeLevel;
  topics: Topic[];
}

export interface StudentModel {
  understandingScore: number; // 0 - 100
  confidenceScore: number;     // 0 - 100
  masteryScore: number;        // 0 - 100
  learningSpeed: number;       // 1 - 5 (average speed rating)
  hintCount: number;
  retentionProbability: number;// 0 - 100
  weakTopics: string[];
  strongTopics: string[];
  commonMistakes: string[];
  lastReviewDate: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  mode?: TeachingMode;
  contextCategory?: RealLifeCategory;
  isPinned?: boolean;
  isBookmarked?: boolean;
  modelUpdate?: Partial<StudentModel>;
}

export type TeachingMode =
  | 'eli10'          // Explain Like I'm 10
  | 'normal'         // Normal Teacher
  | 'visual'         // Visual Explanation
  | 'engineering'    // Engineering Example
  | 'finance'        // Finance Example
  | 'gaming'         // Gaming Example
  | 'exam_coach'     // Exam Coach
  | 'socratic'       // Socratic Tutor
  | 'olympiad';      // Olympiad Coach

export type RealLifeCategory =
  | 'sports'
  | 'business'
  | 'engineering'
  | 'programming'
  | 'physics'
  | 'finance'
  | 'dailyLife';

export type QuestionDifficulty = 'very_easy' | 'easy' | 'medium' | 'hard' | 'olympiad';

export type QuestionType = 'multiple_choice' | 'fill_blank' | 'step_by_step' | 'proof' | 'word_problem' | 'graph';

export interface PracticeQuestion {
  id: string;
  topicId: string;
  topicTitle: string;
  lessonId?: string;
  title: string;
  question: string;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  options?: string[]; // for multiple choice
  correctAnswer: string; // or final output value
  steps?: string[]; // Socratic steps
  explanation: string;
  alternativeSolution?: string;
  commonMistakes?: string[];
  relatedConcepts?: string[];
  recommendedLessonId?: string;
}

export interface QuestionAttempt {
  id: string;
  questionId: string;
  studentAnswer: string;
  isCorrect: boolean;
  timestamp: string;
  timeSpentSeconds: number;
  hintCountUsed: number;
  feedback: {
    isCorrect: boolean;
    explanation: string;
    socraticHint?: string;
    commonMistakeDetected?: string;
  };
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'topic' | 'lesson';
  mastery: number; // 0 - 100
  prerequisites: string[];
  x?: number;
  y?: number;
}

export interface GraphLink {
  source: string;
  target: string;
  type: 'dependency' | 'subtopic';
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  currentValue: number;
  targetValue: number;
  xpReward: number;
}

export interface DailyMission {
  id: string;
  description: string;
  completed: boolean;
  progress: number;
  target: number;
  xpReward: number;
}

export interface UserProgress {
  userId: string;
  name: string;
  role: 'student' | 'parent' | 'teacher';
  email: string;
  level: number;
  xp: number;
  streak: number;
  lastActive: string;
  dailyGoalMinutes: number;
  todayMinutes: number;
  achievements: Achievement[];
  dailyMissions: DailyMission[];
}

export interface ParentDashboardData {
  childName: string;
  childEmail: string;
  learningHours: { date: string; hours: number }[];
  mastery: number;
  weakTopics: { name: string; score: number }[];
  dailyActivity: { date: string; action: string; description: string }[];
  recommendations: string[];
}

export interface ClassroomStudent {
  id: string;
  name: string;
  email: string;
  level: number;
  xp: number;
  streak: number;
  masteryScore: number;
  recentActivity: string;
  weakConcepts: string[];
}

export interface TeacherDashboardData {
  students: ClassroomStudent[];
  weakConceptsHeatmap: { concept: string; studentCount: number; severity: 'high' | 'medium' | 'low' }[];
  classAnalytics: {
    averageMastery: number;
    averageTimeSpent: number; // minutes per week
    averageAccuracy: number;  // 0 - 100
    totalAssignmentsSubmitted: number;
  };
}
