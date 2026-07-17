import React, { useEffect, useState } from 'react';
import { TeacherDashboardData } from '../types';
import { Users, Award, Layers, BarChart3, Clock, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

export function TeacherPortal() {
  const [data, setData] = useState<TeacherDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeStudentId, setActiveStudentId] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/teacher/dashboard')
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          setData(res.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching teacher data:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400" id="teacher-loading">
        <Users size={32} className="animate-pulse text-purple-400 mb-2" />
        <span className="text-sm font-mono">Assembling Classroom Metrics...</span>
      </div>
    );
  }

  if (!data) return null;

  const selectedStudent = data.students.find(s => s.id === activeStudentId);

  return (
    <div className="space-y-6" id="teacher-portal-root">
      
      {/* Banner Card */}
      <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/80 rounded-3xl p-6 text-left space-y-1">
        <span className="text-xxs font-mono text-purple-400 uppercase tracking-widest">Classroom Orchestrator</span>
        <h2 className="text-2xl font-semibold text-white tracking-tight">Classroom Analytics &amp; Diagnostic Heat Maps</h2>
        <p className="text-xs text-slate-400">
          Track understanding thresholds, assign targeted review lessons, and diagnose systemic cohort hurdles.
        </p>
      </div>

      {/* Aggregate Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-slate-900/60 border border-slate-800/60 p-4 rounded-2xl text-left flex items-center justify-between shadow-md">
          <div>
            <span className="block text-xxs font-mono text-slate-400 uppercase">Average Mastery</span>
            <span className="text-lg font-bold text-white font-mono mt-0.5 block">{data.classAnalytics.averageMastery}%</span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <Award size={16} className="text-purple-400" />
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800/60 p-4 rounded-2xl text-left flex items-center justify-between shadow-md">
          <div>
            <span className="block text-xxs font-mono text-slate-400 uppercase">Weekly Active Mins</span>
            <span className="text-lg font-bold text-white font-mono mt-0.5 block">{data.classAnalytics.averageTimeSpent}m</span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
            <Clock size={16} className="text-sky-400" />
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800/60 p-4 rounded-2xl text-left flex items-center justify-between shadow-md">
          <div>
            <span className="block text-xxs font-mono text-slate-400 uppercase">cohort Accuracy</span>
            <span className="text-lg font-bold text-white font-mono mt-0.5 block">{data.classAnalytics.averageAccuracy}%</span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <CheckCircle2 size={16} className="text-emerald-400" />
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800/60 p-4 rounded-2xl text-left flex items-center justify-between shadow-md">
          <div>
            <span className="block text-xxs font-mono text-slate-400 uppercase">Assignments Submitted</span>
            <span className="text-lg font-bold text-white font-mono mt-0.5 block">{data.classAnalytics.totalAssignmentsSubmitted}</span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Layers size={16} className="text-amber-400" />
          </div>
        </div>

      </div>

      {/* Main Grid: Student Directory vs Cohort Misconceptions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Student Directory */}
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 shadow-xl text-left">
          <div className="mb-4">
            <h3 className="font-semibold text-white tracking-tight text-sm">Active Cohort Directory</h3>
            <p className="text-xxs text-slate-400 mt-0.5">Click a student to view active conceptual blindspots.</p>
          </div>

          <div className="divide-y divide-slate-800/50">
            {data.students.map((student) => (
              <div
                key={student.id}
                onClick={() => setActiveStudentId(student.id === activeStudentId ? null : student.id)}
                className={`py-3.5 px-3 flex items-center justify-between cursor-pointer rounded-xl transition-all ${
                  activeStudentId === student.id ? 'bg-slate-950/80 border border-slate-800' : 'hover:bg-slate-950/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-850 flex items-center justify-center font-bold text-xs text-white border border-slate-800 shadow">
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-white">{student.name}</span>
                    <span className="block text-[10px] text-slate-400">{student.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-mono">Streak / Level</span>
                    <span className="text-xs text-slate-200 font-medium">
                      🔥 {student.streak} days • Lvl {student.level}
                    </span>
                  </div>

                  <div>
                    <span className="block text-[10px] text-slate-400 uppercase font-mono">Mastery</span>
                    <span className={`text-xs font-bold font-mono ${
                      student.masteryScore >= 80 ? 'text-emerald-400' : student.masteryScore >= 60 ? 'text-sky-400' : 'text-amber-400'
                    }`}>
                      {student.masteryScore}%
                    </span>
                  </div>
                  <ChevronRight size={14} className="text-slate-500" />
                </div>
              </div>
            ))}
          </div>

          {/* Expanded Selected Student Diagnostic details */}
          {selectedStudent && (
            <div className="mt-6 p-4 bg-slate-950/60 rounded-2xl border border-purple-950/40 relative">
              <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-0.5 bg-purple-950 text-purple-300 border border-purple-800 rounded-md text-[10px] font-mono">
                <Sparkles size={11} />
                <span>AI Diagnostics</span>
              </div>

              <h4 className="text-xs font-semibold text-white mb-2">Student Focus Card: {selectedStudent.name}</h4>
              
              <div className="grid grid-cols-2 gap-4 text-xs mt-3">
                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-mono mb-1">Active Weak concepts</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedStudent.weakConcepts.map((wc, idx) => (
                      <span key={idx} className="px-2 py-1 bg-red-950/50 text-red-300 border border-red-900/30 rounded-md text-[10px]">
                        {wc}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] text-slate-400 uppercase font-mono mb-1">Class recommendations</span>
                  <p className="text-xxs text-slate-300 leading-relaxed">
                    Assign quadratic roots interactive homework. Student performs sign flips on intermediate multiplications.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Misconceptions Heat Map */}
        <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-3xl p-6 shadow-xl text-left">
          <div className="mb-4">
            <h3 className="font-semibold text-white tracking-tight text-sm">Misconceptions Cohort Heatmap</h3>
            <p className="text-xxs text-slate-400 mt-0.5">Identified conceptual barriers affecting multiples of students.</p>
          </div>

          <div className="space-y-3.5">
            {data.weakConceptsHeatmap.map((hc, idx) => {
              let tagStyle = 'bg-red-950/80 text-red-300 border border-red-900';
              if (hc.severity === 'medium') tagStyle = 'bg-amber-950/80 text-amber-300 border border-amber-900';
              if (hc.severity === 'low') tagStyle = 'bg-blue-950/80 text-blue-300 border border-blue-900';

              return (
                <div key={idx} className="bg-slate-950/50 p-4 rounded-2xl border border-slate-850 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-200 tracking-tight leading-tight block truncate max-w-[150px] md:max-w-xs">
                      {hc.concept}
                    </span>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono uppercase ${tagStyle}`}>
                      {hc.severity}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-1 border-t border-slate-900">
                    <span>Impacted Cohort Size:</span>
                    <strong className="text-slate-200">{hc.studentCount} students</strong>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
