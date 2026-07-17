import React, { useState, useEffect } from 'react';
import { CURRICULUM } from '../curriculum';
import { GradeLevel, Lesson, Topic } from '../types';
import { MathRenderer } from './MathRenderer';
import {
  BookOpen,
  ChevronRight,
  Compass,
  Lightbulb,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  Sparkles,
  Award,
  Sliders
} from 'lucide-react';

interface LearnProps {
  onAddXP: (amount: number) => void;
  language: 'en' | 'th';
  initialLessonId?: string | null;
  initialGrade?: GradeLevel | null;
}

const GRADE_NAMES: Record<'en' | 'th', Record<GradeLevel, string>> = {
  en: {
    'grade-9': 'Grade 9',
    'grade-10': 'Grade 10',
    'grade-11': 'Grade 11',
    'grade-12': 'Grade 12',
  },
  th: {
    'grade-9': 'มัธยม 3 (ม.3)',
    'grade-10': 'มัธยม 4 (ม.4)',
    'grade-11': 'มัธยม 5 (ม.5)',
    'grade-12': 'มัธยม 6 (ม.6)',
  }
};

export function Learn({ onAddXP, language, initialLessonId, initialGrade }: LearnProps) {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>('grade-9');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(CURRICULUM[0].topics[0].lessons[0]);
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    if (initialLessonId && initialGrade) {
      setSelectedGrade(initialGrade);
      const foundCourse = CURRICULUM.find(c => c.grade === initialGrade);
      if (foundCourse) {
        for (const topic of foundCourse.topics) {
          const foundLesson = topic.lessons.find(l => l.id === initialLessonId);
          if (foundLesson) {
            setActiveLesson(foundLesson);
            setActiveStep(0);
            setQuizAnswers({});
            setQuizSubmitted({});
          }
        }
      }
    }
  }, [initialLessonId, initialGrade]);
  
  // Real-life context selector state
  const [favoriteContext, setFavoriteContext] = useState<'sports' | 'business' | 'engineering' | 'programming' | 'finance' | 'dailyLife'>('dailyLife');

  // Interactive slider values for visualization
  const [mValue, setMValue] = useState<number>(2);
  const [bValue, setBValue] = useState<number>(-1);
  const [sideA, setSideA] = useState<number>(3);
  const [sideB, setSideB] = useState<number>(4);

  // Inline Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<number, boolean>>({});

  const activeCourse = CURRICULUM.find((c) => c.grade === selectedGrade) || CURRICULUM[0];

  const handleQuizAnswer = (questionIndex: number, optionIndex: number) => {
    if (quizSubmitted[questionIndex]) return;
    setQuizAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const submitQuizQuestion = (questionIndex: number, correctIndex: number) => {
    setQuizSubmitted((prev) => ({ ...prev, [questionIndex]: true }));
    if (quizAnswers[questionIndex] === correctIndex) {
      onAddXP(30); // Award XP
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 text-left" id="learn-module-root">
      
      {/* Sidebar: Curriculum Outline */}
      <div className="lg:col-span-1 space-y-4">
        {/* Grade Selectors */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-2">
          <span className="text-xxs font-mono text-slate-400 uppercase tracking-widest pl-1">{language === 'en' ? 'Grade Level' : 'ระดับชั้นเรียน'}</span>
          <div className="grid grid-cols-2 gap-2">
            {(['grade-9', 'grade-10', 'grade-11', 'grade-12'] as GradeLevel[]).map((grade) => (
              <button
                key={grade}
                onClick={() => {
                  setSelectedGrade(grade);
                  const course = CURRICULUM.find((c) => c.grade === grade);
                  if (course && course.topics[0] && course.topics[0].lessons[0]) {
                    setActiveLesson(course.topics[0].lessons[0]);
                    setActiveStep(0);
                    setQuizAnswers({});
                    setQuizSubmitted({});
                  } else {
                    setActiveLesson(null);
                  }
                }}
                className={`py-2 px-3 rounded-xl text-xxs font-semibold uppercase tracking-wider border transition-all ${
                  selectedGrade === grade
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400'
                    : 'bg-slate-950/40 border-slate-850 hover:border-slate-800 text-slate-400'
                }`}
                id={`btn-grade-select-${grade}`}
              >
                {GRADE_NAMES[language][grade]}
              </button>
            ))}
          </div>
        </div>

        {/* Course Topics List */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-4 max-h-[400px] overflow-y-auto scrollbar-thin">
          <span className="text-xxs font-mono text-slate-400 uppercase tracking-widest pl-1">{language === 'en' ? 'Topic Index' : 'ดัชนีหัวข้อบทเรียน'}</span>
          {activeCourse.topics.length === 0 ? (
            <p className="text-xs text-slate-500 italic pl-1">No topics available.</p>
          ) : (
            activeCourse.topics.map((topic) => (
              <div key={topic.id} className="space-y-1.5">
                <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                  {topic.title}
                </span>
                <div className="space-y-1">
                  {topic.lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => {
                        setActiveLesson(lesson);
                        setActiveStep(0);
                        setQuizAnswers({});
                        setQuizSubmitted({});
                      }}
                      className={`w-full py-2.5 px-3 rounded-xl text-xs font-medium flex items-center justify-between border transition-all ${
                        activeLesson?.id === lesson.id
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-semibold shadow shadow-emerald-500/20'
                          : 'bg-slate-950/40 border-slate-850 hover:bg-slate-950 text-slate-300 hover:text-white'
                      }`}
                      id={`lesson-selector-${lesson.id}`}
                    >
                      <span className="truncate">{lesson.title}</span>
                      <ChevronRight size={14} className="shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Content Area: Lesson Viewer */}
      <div className="lg:col-span-3 space-y-6">
        {activeLesson ? (
          <div className="space-y-6">
            
            {/* Title Block */}
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 relative overflow-hidden">
              <div className="space-y-2">
                <span className="text-xxs font-mono text-emerald-400 uppercase tracking-widest block">Active lesson</span>
                <h2 className="text-2xl font-bold text-white tracking-tight leading-tight">{activeLesson.title}</h2>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-w-2xl">{activeLesson.description}</p>
              </div>
            </div>

            {/* Core Concept */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-3">
              <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                <BookOpen size={16} className="text-emerald-400" />
                <span>Core Mathematical Concept</span>
              </h3>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed bg-slate-950/50 p-4 rounded-2xl border border-slate-850/60">
                {activeLesson.concept}
              </p>
            </div>

            {/* Visualization Stage */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                  <Sliders size={16} className="text-sky-400" />
                  <span>Interactive Visualization Model</span>
                </h3>
                <span className="text-xxs font-mono text-sky-400 uppercase">Live rendering</span>
              </div>

              {/* Graphical simulation container */}
              <div className="bg-slate-950 rounded-2xl border border-slate-850 p-5 flex flex-col md:flex-row items-center gap-6 min-h-[220px]">
                
                {/* Simulation controls */}
                <div className="flex-1 space-y-4 w-full">
                  {activeLesson.id === 'g9-linear-1' ? (
                    <div className="space-y-4 text-xs text-left">
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-slate-400">
                          <span>Slope (m): {mValue}</span>
                        </div>
                        <input
                          type="range"
                          min="-4"
                          max="4"
                          step="1"
                          value={mValue}
                          onChange={(e) => setMValue(Number(e.target.value))}
                          className="w-full h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-sky-400"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-slate-400">
                          <span>Intercept (b): {bValue}</span>
                        </div>
                        <input
                          type="range"
                          min="-4"
                          max="4"
                          step="1"
                          value={bValue}
                          onChange={(e) => setBValue(Number(e.target.value))}
                          className="w-full h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-sky-400"
                        />
                      </div>
                      <div className="p-3 bg-slate-900/60 rounded-xl font-mono text-[10px] text-sky-300">
                        {"Equation of State: $$y = " + mValue + "x + (" + bValue + ")$$"}
                      </div>
                    </div>
                  ) : activeLesson.id === 'g9-linear-2' ? (
                    <div className="space-y-4 text-xs text-left">
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-slate-400">
                          <span>Leg a: {sideA} cm</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          step="1"
                          value={sideA}
                          onChange={(e) => setSideA(Number(e.target.value))}
                          className="w-full h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-slate-400">
                          <span>Leg b: {sideB} cm</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          step="1"
                          value={sideB}
                          onChange={(e) => setSideB(Number(e.target.value))}
                          className="w-full h-1 bg-slate-850 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                        />
                      </div>
                      <div className="p-3 bg-slate-900/60 rounded-xl font-mono text-[10px] text-emerald-300">
                        {"$$c = \\sqrt{" + sideA + "^2 + " + sideB + "^2} = \\sqrt{" + (sideA * sideA) + " + " + (sideB * sideB) + "} \\approx " + (Math.sqrt(sideA * sideA + sideB * sideB)).toFixed(2) + "$$"}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 italic">This lesson features an analytical visualization. Review the formula model below.</p>
                  )}
                </div>

                {/* Animated graphic SVG frame */}
                <div className="w-48 h-48 rounded-xl bg-slate-900 border border-slate-850 flex items-center justify-center relative overflow-hidden">
                  {activeLesson.id === 'g9-linear-1' ? (
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      {/* Grid Axis */}
                      <line x1="10" y1="50" x2="90" y2="50" stroke="#1e293b" strokeWidth="0.5" />
                      <line x1="50" y1="10" x2="50" y2="90" stroke="#1e293b" strokeWidth="0.5" />
                      {/* Plotting Line based on parameters */}
                      {/* y = mx + b. Map coordinate (0,0) to center (50,50) */}
                      {/* Scale units by 8 pixels */}
                      {(() => {
                        const x1 = -5;
                        const y1 = mValue * x1 + bValue;
                        const x2 = 5;
                        const y2 = mValue * x2 + bValue;

                        const sx1 = 50 + x1 * 8;
                        const sy1 = 50 - y1 * 8;
                        const sx2 = 50 + x2 * 8;
                        const sy2 = 50 - y2 * 8;

                        return (
                          <line
                            x1={sx1}
                            y1={sy1}
                            x2={sx2}
                            y2={sy2}
                            stroke="#38bdf8"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        );
                      })()}
                    </svg>
                  ) : activeLesson.id === 'g9-linear-2' ? (
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      {/* Right Triangle */}
                      <polygon
                        points={`20,80 20,${80 - sideA * 5} ${20 + sideB * 5},80`}
                        fill="rgba(16, 185, 129, 0.1)"
                        stroke="#10b981"
                        strokeWidth="1.5"
                      />
                      <text x="12" y="82" fill="#94a3b8" className="text-[6px] font-mono">90°</text>
                      <text x="10" y={80 - (sideA * 5) / 2} fill="#10b981" className="text-[7px] font-semibold">a</text>
                      <text x={20 + (sideB * 5) / 2} y="90" fill="#10b981" className="text-[7px] font-semibold text-center">b</text>
                    </svg>
                  ) : (
                    <div className="text-center font-mono text-[10px] text-slate-500">
                      Standard Curve Model
                    </div>
                  )}
                </div>

              </div>
            </div>

            {/* Socratic Step-by-Step explanation */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                  <Compass size={16} className="text-purple-400" />
                  <span>Socratic Conceptual Explanations</span>
                </h3>
                <span className="text-xxs font-mono text-purple-400">Step {activeStep + 1} of {activeLesson.interactiveExplanation.steps.length}</span>
              </div>

              <div className="bg-slate-950/50 p-5 rounded-2xl border border-slate-850/60 space-y-3">
                <span className="text-xxs font-mono text-purple-400 uppercase tracking-widest block font-bold">
                  {activeLesson.interactiveExplanation.steps[activeStep].label}
                </span>
                
                {/* Math Latex format of formulas */}
                <MathRenderer text={`$$${activeLesson.interactiveExplanation.steps[activeStep].formula}$$`} />

                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeLesson.interactiveExplanation.steps[activeStep].description}
                </p>
              </div>

              {/* Navigation buttons for steps */}
              <div className="flex gap-2">
                {activeLesson.interactiveExplanation.steps.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`flex-1 py-2 rounded-xl text-xxs font-semibold tracking-wider transition-all border ${
                      activeStep === idx
                        ? 'bg-purple-500/10 border-purple-500/40 text-purple-400'
                        : 'bg-slate-950/40 border-slate-850 hover:border-slate-800 text-slate-400'
                    }`}
                  >
                    Step {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Real Life Examples with Category Selector */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                  <Lightbulb size={16} className="text-amber-400" />
                  <span>Aesthetic Real-World Parallels</span>
                </h3>
                <span className="text-xxs font-mono text-amber-400">Concept anchoring</span>
              </div>

              {/* Select Category */}
              <div className="flex flex-wrap gap-2">
                {Object.keys(activeLesson.realLifeExamples).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFavoriteContext(cat as any)}
                    className={`py-1.5 px-3 rounded-lg text-xxs font-mono transition-all border ${
                      favoriteContext === cat
                        ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                        : 'bg-slate-950/40 border-slate-850 hover:border-slate-800 text-slate-400'
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-850/60 text-xs text-slate-300 leading-relaxed">
                {(activeLesson.realLifeExamples as any)[favoriteContext] || 'Review mathematical foundations to context map.'}
              </div>
            </div>

            {/* Knowledge Check Quiz */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                  <HelpCircle size={16} className="text-sky-400" />
                  <span>Inline Conceptual Checks</span>
                </h3>
                <span className="text-xxs font-mono text-sky-400">Self evaluation</span>
              </div>

              <div className="space-y-6">
                {activeLesson.knowledgeCheck.map((kc, index) => {
                  const selectedOpt = quizAnswers[index];
                  const submitted = quizSubmitted[index];
                  const isCorrect = selectedOpt === kc.answerIndex;

                  return (
                    <div key={index} className="bg-slate-950/40 p-5 rounded-2xl border border-slate-850 space-y-4">
                      <h4 className="text-xs font-semibold text-white leading-relaxed">{kc.question}</h4>

                      <div className="space-y-2">
                        {kc.options.map((opt, optIdx) => {
                          let optionStyle = 'bg-slate-950/50 border-slate-850 hover:border-slate-800 text-slate-300';
                          if (selectedOpt === optIdx) {
                            optionStyle = 'bg-sky-500/10 border-sky-500/40 text-sky-400';
                          }
                          if (submitted) {
                            if (optIdx === kc.answerIndex) {
                              optionStyle = 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400';
                            } else if (selectedOpt === optIdx) {
                              optionStyle = 'bg-red-500/10 border-red-500/40 text-red-400';
                            } else {
                              optionStyle = 'bg-slate-950 border-slate-900 text-slate-600';
                            }
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleQuizAnswer(index, optIdx)}
                              disabled={submitted}
                              className={`w-full text-left p-3 rounded-xl text-xs transition-all flex items-center justify-between border ${optionStyle}`}
                            >
                              <span>{opt}</span>
                              {submitted && optIdx === kc.answerIndex && <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />}
                              {submitted && selectedOpt === optIdx && optIdx !== kc.answerIndex && <XCircle size={14} className="text-red-400 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {/* Submit action */}
                      {!submitted && (
                        <button
                          onClick={() => submitQuizQuestion(index, kc.answerIndex)}
                          disabled={selectedOpt === undefined}
                          className="py-2.5 px-4 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold rounded-xl text-xxs active:scale-98 transition-all disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
                        >
                          <span>Lock Answer</span>
                          <ArrowRight size={12} />
                        </button>
                      )}

                      {/* Explanation Feedback */}
                      {submitted && (
                        <div className={`p-4 rounded-xl border text-xxs leading-relaxed ${
                          isCorrect ? 'bg-emerald-950/20 border-emerald-900/40 text-emerald-300' : 'bg-red-950/20 border-red-900/40 text-red-300'
                        }`}>
                          <strong className="block mb-1">{isCorrect ? 'Excellent logic!' : 'Misconception identified.'}</strong>
                          {kc.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Lesson Summary */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-3">
              <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                <Award size={16} className="text-emerald-400" />
                <span>Concept Synopsis</span>
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/30 p-4 rounded-2xl border border-slate-850/40">
                {activeLesson.summary}
              </p>
            </div>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <BookOpen size={48} className="stroke-1 mb-2" />
            <p className="text-xs">Select a curriculum topic to begin tutoring.</p>
          </div>
        )}
      </div>

    </div>
  );
}
