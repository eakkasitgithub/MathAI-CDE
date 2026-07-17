import React, { useState, useEffect } from 'react';
import { PracticeQuestion, QuestionDifficulty, QuestionType, QuestionAttempt } from '../types';
import { MathRenderer } from './MathRenderer';
import { CURRICULUM } from '../curriculum';
import {
  Trophy,
  Brain,
  Sliders,
  Sparkles,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  XCircle,
  Activity,
  ArrowRight,
  RefreshCw,
  Award
} from 'lucide-react';

interface PracticeProps {
  onAddXP: (amount: number) => void;
  onUpdateProgress: () => void;
  initialTopicId?: string;
  initialTopicTitle?: string;
  language: 'en' | 'th';
}

export function Practice({ onAddXP, onUpdateProgress, initialTopicId, initialTopicTitle, language }: PracticeProps) {
  // Config selection state
  const [difficulty, setDifficulty] = useState<QuestionDifficulty>('medium');
  const [type, setType] = useState<QuestionType>('multiple_choice');
  const [topicId, setTopicId] = useState(initialTopicId || 'g9-linear-equations');
  const [topicTitle, setTopicTitle] = useState(initialTopicTitle || 'Linear Equations & Graphs');

  const [question, setQuestion] = useState<PracticeQuestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [answerInput, setAnswerInput] = useState('');
  const [activeHintIndex, setActiveHintIndex] = useState<number>(-1);
  const [attempt, setAttempt] = useState<QuestionAttempt | null>(null);
  const [xpEarned, setXpEarned] = useState(0);

  // Stats timers
  const [startTime, setStartTime] = useState<number>(0);

  const fetchQuestion = async (overrideTopicId?: string, overrideTopicTitle?: string) => {
    setLoading(true);
    setQuestion(null);
    setAttempt(null);
    setAnswerInput('');
    setActiveHintIndex(-1);
    setXpEarned(0);

    const activeTopicId = overrideTopicId || topicId;
    const activeTopicTitle = overrideTopicTitle || topicTitle;

    try {
      const response = await fetch('/api/practice/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId: activeTopicId, topicTitle: activeTopicTitle, difficulty, type }),
      });
      const data = await response.json();
      if (data.success) {
        setQuestion(data.question);
        setStartTime(Date.now());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialTopicId && initialTopicTitle) {
      setTopicId(initialTopicId);
      setTopicTitle(initialTopicTitle);
      fetchQuestion(initialTopicId, initialTopicTitle);
    }
  }, [initialTopicId, initialTopicTitle]);

  const submitAnswer = async () => {
    if (!question || attempt) return;

    const timeSpentSeconds = Math.floor((Date.now() - startTime) / 1000);
    const hintCountUsed = activeHintIndex + 1;

    try {
      const response = await fetch('/api/practice/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          studentAnswer: answerInput,
          timeSpentSeconds,
          hintCountUsed,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setAttempt(data.attempt);
        setXpEarned(data.xpEarned);
        onAddXP(data.xpEarned);
        onUpdateProgress();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 text-left" id="practice-arena-root">
      
      {/* Side Settings Menu */}
      <div className="lg:col-span-1 bg-slate-900/60 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-sky-400">
          <Sliders size={16} />
          <h3 className="font-semibold text-white tracking-tight text-sm">Arena Parameters</h3>
        </div>

        <p className="text-xxs text-slate-400 leading-normal">
          Toggle options below to generate tailored AI mathematics problems mapping to Grade 9–12 State Standards.
        </p>

        {/* Topic Selector */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest pl-1">Target Subject</label>
          <select
            value={topicId}
            onChange={(e) => {
              const selectedId = e.target.value;
              setTopicId(selectedId);
              let foundTitle = 'Linear Equations & Graphs';
              for (const course of CURRICULUM) {
                const found = course.topics.find(t => t.id === selectedId);
                if (found) {
                  foundTitle = found.title;
                  break;
                }
              }
              setTopicTitle(foundTitle);
            }}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl outline-none text-xs text-slate-200"
            id="topic-selector"
          >
            {CURRICULUM.map((course) => (
              <optgroup key={course.grade} label={course.grade.replace('-', ' ').toUpperCase()}>
                {course.topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        {/* Difficulty */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest pl-1">{language === 'en' ? 'Difficulty' : 'ระดับความยาก'}</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as QuestionDifficulty)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl outline-none text-xs text-slate-200"
            id="difficulty-selector"
          >
            <option value="very_easy">{language === 'en' ? 'Very Easy (Basics)' : 'ง่ายมาก (พื้นฐาน)'}</option>
            <option value="easy">{language === 'en' ? 'Easy (Formulas)' : 'ง่าย (การใช้สูตร)'}</option>
            <option value="medium">{language === 'en' ? 'Medium (Applications)' : 'ปานกลาง (โจทย์ประยุกต์)'}</option>
            <option value="hard">{language === 'en' ? 'Hard (Synthesis)' : 'ยาก (การสังเคราะห์)'}</option>
            <option value="olympiad">{language === 'en' ? 'Olympiad (Deep Proofs)' : 'โอลิมปิก (การพิสูจน์เชิงลึก)'}</option>
          </select>
        </div>

        {/* Question Type */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest pl-1">{language === 'en' ? 'Problem Model' : 'ประเภทโจทย์ปัญหา'}</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as QuestionType)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl outline-none text-xs text-slate-200"
            id="type-selector"
          >
            <option value="multiple_choice">{language === 'en' ? 'Multiple Choice Questions' : 'ปรนัย (ตัวเลือก)'}</option>
            <option value="fill_blank">{language === 'en' ? 'Fill in the Blanks' : 'เติมคำในช่องว่าง'}</option>
            <option value="word_problem">{language === 'en' ? 'Real Word Scenario Problems' : 'สถานการณ์ในชีวิตจริง'}</option>
            <option value="step_by_step">{language === 'en' ? 'Step-by-Step Socratic Guides' : 'แนวทางโสเครตีสเป็นขั้นตอน'}</option>
            <option value="proof">{language === 'en' ? 'Rigorous Mathematical Proofs' : 'การพิสูจน์คณิตศาสตร์เชิงลึก'}</option>
          </select>
        </div>

        <button
          onClick={fetchQuestion}
          disabled={loading}
          className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10 transition-all disabled:opacity-50"
          id="btn-generate-problem"
        >
          {loading ? <RefreshCw className="animate-spin" size={14} /> : <Brain size={14} />}
          <span>{loading ? (language === 'en' ? 'Generating...' : 'กำลังสร้างโจทย์...') : (language === 'en' ? 'Generate New Problem' : 'สร้างโจทย์ปัญหาใหม่')}</span>
        </button>
      </div>

      {/* Main Challenge Board */}
      <div className="lg:col-span-3 space-y-6">
        {question ? (
          <div className="space-y-6">
            
            {/* Problem card */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-950 border border-slate-850 text-slate-400 rounded-lg">
                  {question.topicTitle}
                </span>
                <span className="text-xxs font-mono text-emerald-400 uppercase font-bold">
                  {question.difficulty.replace('_', ' ')}
                </span>
              </div>

              <h2 className="text-lg font-bold text-white tracking-tight leading-tight mb-4">{question.title}</h2>
              
              {/* Question text formatted */}
              <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-850/60 text-xs md:text-sm text-slate-200 leading-relaxed">
                <MathRenderer text={question.question} />
              </div>
            </div>

            {/* Answer Board */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
              <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                <Trophy size={16} className="text-sky-400" />
                <span>Submit Your Solution</span>
              </h3>

              {/* Options selection if multiple choice */}
              {question.type === 'multiple_choice' && question.options ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {question.options.map((opt, idx) => {
                    let optStyle = 'bg-slate-950/50 border-slate-850 hover:border-slate-800 text-slate-300';
                    if (answerInput === opt) {
                      optStyle = 'bg-sky-500/10 border-sky-500/40 text-sky-400';
                    }
                    if (attempt) {
                      if (opt === question.correctAnswer) {
                        optStyle = 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400';
                      } else if (answerInput === opt) {
                        optStyle = 'bg-red-500/10 border-red-500/40 text-red-400';
                      } else {
                        optStyle = 'bg-slate-950 border-slate-900 text-slate-600';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => !attempt && setAnswerInput(opt)}
                        disabled={!!attempt}
                        className={`w-full text-left p-3.5 rounded-2xl text-xs transition-all flex items-center justify-between border font-medium ${optStyle}`}
                      >
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Free text or value input if not multiple choice */
                <div className="space-y-1.5">
                  <input
                    type="text"
                    value={answerInput}
                    onChange={(e) => !attempt && setAnswerInput(e.target.value)}
                    disabled={!!attempt}
                    placeholder="Provide scalar value or analytical proof..."
                    className="w-full px-4 py-3 bg-slate-950 border border-slate-850 rounded-xl focus:border-emerald-500/50 outline-none text-sm text-slate-200"
                    id="free-form-answer-input"
                  />
                  <span className="text-[10px] text-slate-500 font-mono tracking-wide mt-1 block pl-1">
                    Tip: Match correct spelling/numbers. (Expected: {question.correctAnswer})
                  </span>
                </div>
              )}

              {/* Submit triggers */}
              {!attempt && (
                <button
                  onClick={submitAnswer}
                  disabled={!answerInput.trim()}
                  className="py-3 px-6 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-sky-500/10 transition-all disabled:opacity-40 cursor-pointer"
                  id="btn-lock-challenge-answer"
                >
                  <Sparkles size={14} />
                  <span>Evaluate Concept</span>
                </button>
              )}
            </div>

            {/* Socratic Hint Scaffolds */}
            {!attempt && question.steps && question.steps.length > 0 && (
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white text-sm tracking-tight flex items-center gap-2">
                    <Lightbulb size={16} className="text-purple-400" />
                    <span>Socratic Guided Scaffolds</span>
                  </h3>
                  <button
                    onClick={() => setActiveHintIndex(prev => Math.min(question.steps!.length - 1, prev + 1))}
                    disabled={activeHintIndex >= question.steps.length - 1}
                    className="text-xxs font-mono text-purple-400 border border-purple-800/40 bg-purple-950/20 py-1 px-2.5 rounded-lg hover:border-purple-500/40 transition-colors disabled:opacity-40"
                    id="btn-request-socratic-hint"
                  >
                    Reveal Next Scaffold
                  </button>
                </div>

                <div className="space-y-2">
                  {question.steps.map((step, idx) => {
                    const isRevealed = idx <= activeHintIndex;
                    return (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border text-xs transition-all ${
                          isRevealed
                            ? 'bg-slate-950/60 border-slate-850 text-slate-300'
                            : 'bg-slate-950/10 border-slate-900 text-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-purple-400">Scaffold {idx + 1}:</span>
                          <span>{isRevealed ? step : 'Blocked. Request scaffold above to reveal guiding hint.'}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Evaluation Results Card */}
            {attempt && (
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
                <div className="flex items-center gap-3">
                  {attempt.isCorrect ? (
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400">
                      <CheckCircle2 size={24} />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-red-500/10 border-2 border-red-500/40 flex items-center justify-center text-red-400">
                      <XCircle size={24} />
                    </div>
                  )}

                  <div>
                    <h3 className="font-bold text-white text-base">
                      {attempt.isCorrect ? 'Conceptual Understanding Verified!' : 'Misconception Identified'}
                    </h3>
                    <p className="text-xxs text-slate-400">
                      {attempt.isCorrect ? `Earned +${xpEarned} XP • Daily target updated.` : 'Try resolving with alternative steps below.'}
                    </p>
                  </div>
                </div>

                {/* Socratic feedback & detailed answers */}
                <div className="space-y-4 text-xs leading-relaxed">
                  
                  {/* Detailed explanation */}
                  <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-850/60 space-y-2">
                    <span className="block font-semibold text-slate-300">Pedagogical Derivation</span>
                    <p className="text-slate-400">{question.explanation}</p>
                  </div>

                  {/* Alternative solutions / visual options */}
                  {question.alternativeSolution && (
                    <div className="bg-slate-950/30 p-4 rounded-2xl border border-slate-850/40 space-y-2">
                      <span className="block font-semibold text-slate-300">Alternative Visualization Strategy</span>
                      <p className="text-slate-400">{question.alternativeSolution}</p>
                    </div>
                  )}

                  {/* Common mistakes */}
                  {question.commonMistakes && question.commonMistakes.length > 0 && (
                    <div className="bg-slate-950/20 p-4 rounded-2xl border border-slate-850/30 space-y-2 text-red-300">
                      <span className="block font-semibold">Typical Cognitive Pitfalls</span>
                      <ul className="list-disc pl-4 space-y-1">
                        {question.commonMistakes.map((cm, idx) => (
                          <li key={idx}>{cm}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Recommendations */}
                  <div className="bg-slate-950/40 p-4 rounded-2xl border border-purple-950/30 flex items-center justify-between text-xxs font-mono">
                    <span className="text-slate-400">Recommended Lesson Path:</span>
                    <span className="text-purple-300 font-bold uppercase">y = mx + b Slope Formulas</span>
                  </div>

                </div>

                {/* Return trigger */}
                <button
                  onClick={fetchQuestion}
                  className="py-3 px-6 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow shadow-emerald-500/10 w-full"
                >
                  <RefreshCw size={14} />
                  <span>Study Another Challenge</span>
                </button>
              </div>
            )}

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500 bg-slate-900/20 rounded-3xl border border-slate-900/50">
            <Award size={48} className="stroke-1 mb-2 text-sky-400 animate-bounce" />
            <p className="text-sm font-semibold text-white">Interactive Practice Arena</p>
            <p className="text-xxs text-slate-400 mt-1 max-w-xs text-center leading-normal">
              Click &apos;Generate New Problem&apos; on the sidebar control panel to trigger our AI Mathematics generator.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
