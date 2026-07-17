import React, { useEffect, useState } from 'react';
import { ParentDashboardData } from '../types';
import { Calendar, Award, AlertTriangle, Lightbulb, Compass, Activity, ArrowRight } from 'lucide-react';

export function ParentPortal() {
  const [data, setData] = useState<ParentDashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/parent/dashboard')
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setData(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching parent dashboard data', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400" id="parent-loading">
        <Activity size={32} className="animate-spin text-emerald-400 mb-2" />
        <span className="text-sm font-mono">Synthesizing Diagnostic Dashboard...</span>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-6" id="parent-portal-root">
      
      {/* Banner / Profile Summary */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 text-left">
          <span className="text-xxs font-mono text-emerald-400 uppercase tracking-widest">Observer Console</span>
          <h2 className="text-2xl font-semibold text-white tracking-tight">Parent Guard Dashboard</h2>
          <p className="text-xs text-slate-400">
            Monitoring profile for <strong className="text-slate-200">{data.childName}</strong> ({data.childEmail})
          </p>
        </div>

        <div className="bg-slate-950/60 border border-slate-800/60 p-4 rounded-2xl flex items-center gap-4">
          <div className="text-right">
            <span className="block text-xxs font-mono text-slate-400 uppercase">Child mastery rating</span>
            <span className="text-lg font-bold text-white font-mono">{data.mastery}%</span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center">
            <Award className="text-emerald-400" size={18} />
          </div>
        </div>
      </div>

      {/* Grid: Charts & Weak Points */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Weekly active hours bar chart */}
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 shadow-xl text-left">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-white tracking-tight text-sm">Study Engagement Index</h3>
              <p className="text-xxs text-slate-400 mt-0.5">Active hours spent in tutoring dialogue over the past week.</p>
            </div>
            <Calendar size={16} className="text-slate-400" />
          </div>

          {/* SVG representation of Bar Chart */}
          <div className="w-full h-48 flex items-end justify-between gap-2.5 px-2 bg-slate-950/50 rounded-2xl border border-slate-850 p-4">
            {data.learningHours.map((lh, index) => {
              // max scale is 1.5 hours
              const percentage = Math.min(100, (lh.hours / 1.5) * 100);
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div className="w-full text-center text-xxs font-mono text-slate-400 font-semibold mb-1">
                    {lh.hours}h
                  </div>
                  <div className="w-full rounded-t-lg bg-slate-800 overflow-hidden h-3/4 relative">
                    <div
                      className="absolute bottom-0 left-0 w-full rounded-t-lg bg-gradient-to-t from-emerald-600 to-emerald-400 transition-all duration-500"
                      style={{ height: `${percentage}%` }}
                    ></div>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 mt-1">{lh.date}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Diagnostic Weak Areas */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 shadow-xl text-left">
          <div className="flex items-center gap-2 mb-4 text-amber-400">
            <AlertTriangle size={16} />
            <h3 className="font-semibold tracking-tight text-sm text-white">Focus Requirements</h3>
          </div>

          <p className="text-xxs text-slate-400 mb-4">
            Our adaptive engine flagged these areas where student concept model scores are currently struggling.
          </p>

          <div className="space-y-4">
            {data.weakTopics.map((topic, idx) => (
              <div key={idx} className="bg-slate-950/50 p-4 rounded-2xl border border-slate-850 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-300 tracking-tight">{topic.name}</span>
                  <span className="text-xs font-mono text-amber-400 font-semibold">{topic.score}%</span>
                </div>
                {/* Progress track */}
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/50">
                  <div
                    className="h-full bg-amber-500 rounded-full"
                    style={{ width: `${topic.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Grid: Actions Log & AI Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Dynamic Activity Log */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 shadow-xl text-left">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="text-sky-400" size={16} />
            <h3 className="font-semibold tracking-tight text-sm text-white">Recent Activity History</h3>
          </div>

          <div className="relative border-l border-slate-800 ml-3.5 pl-5 space-y-6 py-2">
            {data.dailyActivity.map((act, idx) => (
              <div key={idx} className="relative">
                {/* Timeline dot */}
                <span className="absolute left-[-26px] top-1.5 w-3 h-3 rounded-full bg-slate-900 border-2 border-sky-400 shadow shadow-sky-400/20"></span>
                <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">{act.date}</span>
                <span className="block text-xs font-semibold text-slate-200 mt-0.5">{act.action}</span>
                <span className="block text-xxs text-slate-400 mt-0.5">{act.description}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 shadow-xl text-left flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="text-emerald-400" size={16} />
              <h3 className="font-semibold tracking-tight text-sm text-white">Observer AI Directives</h3>
            </div>

            <p className="text-xxs text-slate-400 mb-4">
              Generated in real-time by the teacher evaluation module to reinforce off-screen mastery.
            </p>

            <div className="space-y-3">
              {data.recommendations.map((rec, idx) => (
                <div key={idx} className="bg-slate-950/40 p-3.5 rounded-2xl border border-slate-850/50 flex items-start gap-3">
                  <Compass className="text-emerald-400 shrink-0 mt-0.5 animate-pulse" size={14} />
                  <span className="text-xs text-slate-300 leading-relaxed">{rec}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-850 flex items-center justify-between text-xxs font-mono text-slate-400">
            <span>Next schedule update in 24h</span>
            <div className="flex items-center gap-1 cursor-pointer hover:text-emerald-400">
              <span>Send progress PDF</span>
              <ArrowRight size={12} />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
