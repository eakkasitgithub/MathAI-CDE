import React from 'react';
import { StudentModel } from '../types';
import { Calendar, Flame, TrendingUp, ShieldCheck, PieChart, Activity, RefreshCw } from 'lucide-react';

interface ProgressProps {
  studentModel: StudentModel;
}

export function Progress({ studentModel }: ProgressProps) {
  // Let's draw a beautiful progress reporting interface with interactive charts
  return (
    <div className="space-y-6 text-left" id="progress-page-root">
      
      {/* Banner / Header */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6 text-left space-y-1">
        <span className="text-xxs font-mono text-emerald-400 uppercase tracking-widest">Cognitive State Model</span>
        <h2 className="text-2xl font-semibold text-white tracking-tight">Conceptual Mastery Analytics</h2>
        <p className="text-xs text-slate-400">
          This dashboard breaks down your real-time academic retention, confidence indexes, and performance trends over the curriculum.
        </p>
      </div>

      {/* Aggregate Score Rings */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Mastery */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xxs font-mono text-slate-400 uppercase">Mastery Index</span>
            <span className="text-emerald-400 text-xs font-bold">Excellent</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">{studentModel.masteryScore}%</span>
            <span className="text-xs text-slate-400">of curriculum</span>
          </div>
          <div className="w-full h-1.5 bg-slate-950 rounded-full mt-3 overflow-hidden border border-slate-850">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${studentModel.masteryScore}%` }}></div>
          </div>
        </div>

        {/* Confidence */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xxs font-mono text-slate-400 uppercase">Confidence rating</span>
            <span className="text-sky-400 text-xs font-bold">Stable</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">{studentModel.confidenceScore}%</span>
            <span className="text-xs text-slate-400">self-assurance</span>
          </div>
          <div className="w-full h-1.5 bg-slate-950 rounded-full mt-3 overflow-hidden border border-slate-850">
            <div className="h-full bg-sky-500 rounded-full" style={{ width: `${studentModel.confidenceScore}%` }}></div>
          </div>
        </div>

        {/* Understanding */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xxs font-mono text-slate-400 uppercase">Understanding Score</span>
            <span className="text-purple-400 text-xs font-bold">Growth</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">{studentModel.understandingScore}%</span>
            <span className="text-xs text-slate-400">retention accuracy</span>
          </div>
          <div className="w-full h-1.5 bg-slate-950 rounded-full mt-3 overflow-hidden border border-slate-850">
            <div className="h-full bg-purple-500 rounded-full" style={{ width: `${studentModel.understandingScore}%` }}></div>
          </div>
        </div>

        {/* Retention */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xxs font-mono text-slate-400 uppercase">Retention Probability</span>
            <span className="text-amber-400 text-xs font-bold">8-Day half-life</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white font-mono">{studentModel.retentionProbability}%</span>
            <span className="text-xs text-slate-400">long-term recall</span>
          </div>
          <div className="w-full h-1.5 bg-slate-950 rounded-full mt-3 overflow-hidden border border-slate-850">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${studentModel.retentionProbability}%` }}></div>
          </div>
        </div>

      </div>

      {/* Grid: Charts & Mastery History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Performance Line Chart */}
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white tracking-tight text-sm">Conceptual Accuracy Curves</h3>
              <p className="text-xxs text-slate-400 mt-0.5">Quiz precision vs. dialog interaction counts over time.</p>
            </div>
            <Activity size={16} className="text-slate-400" />
          </div>

          {/* SVG Line Graph */}
          <div className="w-full h-48 bg-slate-950/50 rounded-2xl border border-slate-850 p-4 flex flex-col justify-between relative overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 500 120" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="0" y1="60" x2="500" y2="60" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="3 3" />
              
              {/* Emerald Line (Accuracy) */}
              <path
                d="M 0 100 L 80 85 L 160 80 L 240 50 L 320 60 L 400 35 L 500 20"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Blue Line (Dialogue interaction speed) */}
              <path
                d="M 0 110 L 80 95 L 160 70 L 240 65 L 320 40 L 400 45 L 500 30"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="4 4"
              />
            </svg>
            <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1 px-1">
              <span>Session 1</span>
              <span>Session 3</span>
              <span>Session 5</span>
              <span>Today</span>
            </div>
          </div>
        </div>

        {/* Strength & Weakness Matrix */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="font-semibold text-white tracking-tight text-sm">Adaptive Topic Mapping</h3>

          <div className="space-y-4">
            {/* Strong Topics */}
            <div>
              <span className="block text-xxs font-mono text-emerald-400 uppercase mb-2">Verified Strong Topics</span>
              <div className="space-y-1.5">
                {studentModel.strongTopics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-2 bg-slate-950/40 px-3 py-2 border border-slate-850 rounded-xl text-xs text-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Weak Topics */}
            <div>
              <span className="block text-xxs font-mono text-amber-400 uppercase mb-2">Flagged Blindspots</span>
              <div className="space-y-1.5">
                {studentModel.weakTopics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-2 bg-slate-950/40 px-3 py-2 border border-slate-850 rounded-xl text-xs text-slate-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
