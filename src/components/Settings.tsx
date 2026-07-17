import React, { useState, useEffect } from 'react';
import { UserProgress } from '../types';
import { Settings as SettingsIcon, BrainCircuit, Shield, Database, Sparkles, RefreshCw } from 'lucide-react';

interface SettingsProps {
  onUpdateProgress: () => void;
}

export function Settings({ onUpdateProgress }: SettingsProps) {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(30);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/student/progress')
      .then((res) => res.json())
      .then((res) => {
        setProgress(res.progress);
        setName(res.progress.name);
        setGoal(res.progress.dailyGoalMinutes);
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      const response = await fetch('/api/student/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, dailyGoalMinutes: goal }),
      });
      const data = await response.json();
      if (data.success) {
        setMessage('Settings synchronized successfully.');
        onUpdateProgress();
      }
    } catch (err) {
      console.error(err);
      setMessage('Failed to synchronize configurations.');
    } finally {
      setSaving(false);
    }
  };

  if (!progress) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-6 text-left" id="settings-root">
      
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6 space-y-1">
        <span className="text-xxs font-mono text-emerald-400 uppercase tracking-widest">Configurations</span>
        <h2 className="text-2xl font-semibold text-white tracking-tight">System Preferences</h2>
        <p className="text-xs text-slate-400">
          Modify study targets, control offline-sync configurations, and manage active system metadata.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Settings Form */}
        <div className="md:col-span-2 bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
          <form onSubmit={handleSave} className="space-y-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-400 uppercase">Student full name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-850 rounded-xl focus:border-emerald-500/50 outline-none text-sm text-slate-200"
                required
                id="settings-name-input"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-400 uppercase">Daily Study Goal (Minutes)</label>
              <select
                value={goal}
                onChange={(e) => setGoal(Number(e.target.value))}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-850 rounded-xl focus:border-emerald-500/50 outline-none text-sm text-slate-200"
                id="settings-goal-select"
              >
                <option value="15">15 Minutes (Casual)</option>
                <option value="30">30 Minutes (Recommended)</option>
                <option value="45">45 Minutes (Dedicated)</option>
                <option value="60">60 Minutes (Elite Olympiad)</option>
              </select>
            </div>

            {message && (
              <div className={`p-3 rounded-xl border text-xs ${
                message.includes('successfully') ? 'bg-emerald-950/40 text-emerald-300 border-emerald-900/50' : 'bg-red-950/40 text-red-300 border-red-900/50'
              }`}>
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-xl text-xs active:scale-98 transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-emerald-500/5"
              id="settings-save-btn"
            >
              {saving ? 'Synchronizing...' : 'Save Settings'}
            </button>

          </form>
        </div>

        {/* Connections Status Card */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
          <h3 className="font-semibold text-white text-sm tracking-tight">Active Engine Matrix</h3>

          <div className="space-y-4 text-xs">
            {/* API Proxy Status */}
            <div className="bg-slate-950/50 p-3.5 rounded-2xl border border-slate-850/60 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold font-mono">
                <BrainCircuit size={14} />
                <span>GEMINI LINK</span>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-slate-400">Endpoint:</span>
                <span className="text-slate-300">gemini-3.5-flash</span>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-slate-400">Status:</span>
                <span className="text-emerald-400 font-bold">ONLINE</span>
              </div>
            </div>

            {/* Offline sync */}
            <div className="bg-slate-950/50 p-3.5 rounded-2xl border border-slate-850/60 space-y-2">
              <div className="flex items-center gap-2 text-sky-400 font-semibold font-mono">
                <Database size={14} />
                <span>OFFLINE STORAGE</span>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-slate-400">Engine:</span>
                <span className="text-slate-300">PWA IndexedDB</span>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-slate-400">Sync:</span>
                <span className="text-sky-400 font-bold">STABLE</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
