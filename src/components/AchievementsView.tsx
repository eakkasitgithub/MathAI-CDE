import React from 'react';
import { UserProgress } from '../types';
import { Award, Zap, Flame, Trophy, CheckCircle2, Shield, Calendar, Sparkles } from 'lucide-react';

interface AchievementsViewProps {
  progress: UserProgress;
}

export function AchievementsView({ progress }: AchievementsViewProps) {
  return (
    <div className="space-y-6 text-left" id="achievements-view-root">
      
      {/* Banner / Level Card */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-xxs font-mono text-emerald-400 uppercase tracking-widest">Student Credentials</span>
          <h2 className="text-2xl font-semibold text-white tracking-tight">Gamified Milestones</h2>
          <p className="text-xs text-slate-400">
            Earn experience points (XP) to level up by chatting with the tutor and resolving practice problems.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-950/60 p-4 rounded-2xl border border-slate-800/50">
          <div className="text-right">
            <span className="block text-xxs font-mono text-slate-400 uppercase">Current Tier</span>
            <span className="text-lg font-bold text-emerald-400 font-mono">LEVEL {progress.level}</span>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border-2 border-emerald-500/30 flex items-center justify-center font-mono font-bold text-emerald-400 text-lg">
            {progress.level}
          </div>
        </div>
      </div>

      {/* Grid: Daily Missions & Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Daily Missions */}
        <div className="lg:col-span-1 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-sky-400">
            <Zap size={16} />
            <h3 className="font-semibold text-white tracking-tight text-sm">Daily Learning Objectives</h3>
          </div>

          <p className="text-xxs text-slate-400">
            Resets every 24 hours. Boosts your streak and awards bonus XP.
          </p>

          <div className="space-y-3.5">
            {progress.dailyMissions.map((m) => (
              <div
                key={m.id}
                className={`p-3.5 rounded-2xl border flex flex-col justify-between gap-3 ${
                  m.completed ? 'bg-emerald-950/25 border-emerald-900/40' : 'bg-slate-950/40 border-slate-850'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className={`mt-0.5 shrink-0 ${m.completed ? 'text-emerald-400' : 'text-slate-600'}`}
                    size={16}
                  />
                  <div>
                    <span className={`text-xs font-medium block leading-tight ${m.completed ? 'text-emerald-300' : 'text-slate-200'}`}>
                      {m.description}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 mt-1 block">Reward: +{m.xpReward} XP</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Progress</span>
                    <span>
                      {m.progress} / {m.target}
                    </span>
                  </div>
                  <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-800/40">
                    <div
                      className={`h-full rounded-full ${m.completed ? 'bg-emerald-500' : 'bg-sky-400'}`}
                      style={{ width: `${Math.min(100, (m.progress / m.target) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges / Permanent Milestones */}
        <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-emerald-400">
            <Trophy size={16} />
            <h3 className="font-semibold text-white tracking-tight text-sm">Unlocked Badges &amp; Trophies</h3>
          </div>

          <p className="text-xxs text-slate-400">
            Permanent accolades highlighting long-term conceptual excellence and dedication.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {progress.achievements.map((a) => (
              <div
                key={a.id}
                className={`p-4 rounded-2xl border flex gap-4 ${
                  a.unlocked
                    ? 'bg-gradient-to-br from-emerald-950/10 to-slate-900/60 border-emerald-900/50 shadow shadow-emerald-950/20'
                    : 'bg-slate-950/40 border-slate-850 opacity-60'
                }`}
              >
                {/* Icon circle */}
                <div className={`w-10 h-10 shrink-0 rounded-xl border flex items-center justify-center ${
                  a.unlocked ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-slate-850 border-slate-800 text-slate-500'
                }`}>
                  <Award size={20} />
                </div>

                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-xs font-semibold ${a.unlocked ? 'text-white' : 'text-slate-400'}`}>{a.name}</h4>
                    {a.unlocked && (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 bg-emerald-950 text-emerald-400 rounded-md border border-emerald-900/40 font-bold uppercase">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xxs text-slate-400 leading-normal">{a.description}</p>
                  
                  {/* Milestones slider if not unlocked */}
                  {!a.unlocked && (
                    <div className="mt-2.5 space-y-1">
                      <div className="flex justify-between text-[9px] font-mono text-slate-500">
                        <span>Milestone:</span>
                        <span>{a.currentValue} / {a.targetValue}</span>
                      </div>
                      <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-slate-700"
                          style={{ width: `${Math.min(100, (a.currentValue / a.targetValue) * 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
