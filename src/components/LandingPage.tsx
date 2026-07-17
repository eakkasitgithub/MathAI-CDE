import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, BrainCircuit, ShieldAlert, Award, ArrowRight, TrendingUp, Compass, HeartHandshake } from 'lucide-react';
import { Language, TRANSLATIONS } from '../lib/translations';

interface LandingPageProps {
  onStart: (role: 'student' | 'parent' | 'teacher') => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function LandingPage({ onStart, language, onLanguageChange }: LandingPageProps) {
  const t = TRANSLATIONS[language];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden flex flex-col justify-between" id="landing-page-root">
      
      {/* Decorative Cybernetic Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-emerald-500/10 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[130px]"></div>
      </div>

      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/30 flex items-center justify-center">
            <BrainCircuit className="text-emerald-400" size={24} />
          </div>
          <span className="font-sans font-bold text-lg md:text-xl text-white tracking-tight">
            MathMentor <span className="text-emerald-400">AI</span>
          </span>
        </div>
        
        {/* Language Switcher and Platform Info */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 p-0.5 rounded-full shadow-md">
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-2.5 py-0.5 text-[9px] font-mono font-bold rounded-full transition-all ${
                language === 'en'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onLanguageChange('th')}
              className={`px-2.5 py-0.5 text-[9px] font-mono font-bold rounded-full transition-all ${
                language === 'th'
                  ? 'bg-emerald-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              TH
            </button>
          </div>
          <span className="hidden md:inline text-xs font-mono text-slate-400 tracking-wider">
            {language === 'en' ? 'GRADE 9-12 SOCRATIC SYSTEMS' : 'ระบบโสเครตีส ม.4 - ม.6'}
          </span>
        </div>
      </header>

      {/* Main Hero & CTA Panels */}
      <main className="w-full max-w-7xl mx-auto px-6 py-12 flex-1 flex flex-col justify-center relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Slogan & Pitch */}
          <div className="space-y-6 max-w-xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-xs text-emerald-400 font-medium">
              <Sparkles size={14} />
              <span>{language === 'en' ? 'Personalized Socratic Tutoring Engine' : 'ระบบวิเคราะห์การสอนแบบชี้นำส่วนบุคคล'}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-white tracking-tight leading-[1.1]">
              {language === 'en' ? (
                <>
                  Not an AI Solver.<br />
                  <span className="text-emerald-400">An AI Teacher.</span>
                </>
              ) : (
                <>
                  ไม่ใช่แค่ตัวช่วยแก้โจทย์.<br />
                  <span className="text-emerald-400">แต่คือคุณครู AI ประจำตัว.</span>
                </>
              )}
            </h1>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              {language === 'en' ? (
                "Most tools solve math equations instantly, leaving students dependent and uninspired. MathMentor AI acts as a private, adaptive tutor—asking guided questions, resolving concepts through Socratic dialogue, and matching custom learning speeds."
              ) : (
                "เครื่องมือทั่วไปมักเฉลยคณิตศาสตร์ทันที ทำให้นักเรียนขาดทักษะคิดค้นด้วยตนเอง MathMentor AI ทำหน้าที่เป็นครูผู้สอนส่วนตัว คอยปรับตัวเข้าหาผู้เรียน—โดยการถามคำถามปลายเปิด อธิบายจุดเชื่อมโยงแนวคิด และปรับระดับเร็วช้าให้ลงตัวตามทักษะ"
              )}
            </p>

            {/* Micro mathematical ticker representation */}
            <div className="bg-slate-900/40 border border-slate-850 p-4 rounded-2xl flex items-center gap-4 text-xs">
              <Compass className="text-sky-400 shrink-0" size={18} />
              <div className="font-mono text-slate-400 text-left">
                <span className="text-sky-300">{language === 'en' ? 'Active State Tracking:' : 'การติดตามทักษะเชิงรุก:'}</span>{' '}
                {language === 'en' ? 'Cognitive Knowledge Graphs mapped dynamically via student feedback loop.' : 'ปรับแต่งแผนผังแนวคิดแบบไดนามิกอิงตามระดับความเข้าใจของนักเรียนโดยตรง'}
              </div>
            </div>
          </div>

          {/* Core Entrance Portals (Apple Bento Cards) */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono text-slate-400 tracking-widest uppercase text-left mb-2 pl-1">
              {language === 'en' ? 'Select Your Learning Environment' : 'กรุณาเลือกรูปแบบพื้นที่การเรียนรู้'}
            </h2>

            {/* Student card */}
            <div
              onClick={() => onStart('student')}
              className="group cursor-pointer bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-emerald-500/30 rounded-2xl p-6 shadow-xl transition-all duration-300 flex items-center justify-between"
              id="role-student-btn"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="p-3.5 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/20 transition-all">
                  <BrainCircuit size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    {language === 'en' ? 'I am a Student' : 'ฉันคือ นักเรียน'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {language === 'en' ? 'Solve unlimited practice quizzes, chat Socratic style, and grow your mastery map.' : 'ทำแบบทดสอบไม่จำกัด แชทถามชี้นำสไตล์ Socratic และขยายแผนผังทักษะคณิตศาสตร์'}
                  </p>
                </div>
              </div>
              <ArrowRight className="text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" size={18} />
            </div>

            {/* Parent card */}
            <div
              onClick={() => onStart('parent')}
              className="group cursor-pointer bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-sky-500/30 rounded-2xl p-6 shadow-xl transition-all duration-300 flex items-center justify-between"
              id="role-parent-btn"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="p-3.5 bg-sky-500/10 rounded-2xl border border-sky-500/20 text-sky-400 group-hover:bg-sky-500/20 transition-all">
                  <HeartHandshake size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white group-hover:text-sky-400 transition-colors">
                    {language === 'en' ? 'I am a Parent / Guardian' : 'ฉันคือ ผู้ปกครอง'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {language === 'en' ? 'Monitor learning velocity, review diagnostic recommendations, and check weekly active hours.' : 'ติดตามความเร็วการเรียนรู้ ตรวจสอบคำแนะนำเชิงวินิจฉัย และประวัติชั่วโมงเรียน'}
                  </p>
                </div>
              </div>
              <ArrowRight className="text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition-all" size={18} />
            </div>

            {/* Teacher card */}
            <div
              onClick={() => onStart('teacher')}
              className="group cursor-pointer bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-purple-500/30 rounded-2xl p-6 shadow-xl transition-all duration-300 flex items-center justify-between"
              id="role-teacher-btn"
            >
              <div className="flex items-center gap-4 text-left">
                <div className="p-3.5 bg-purple-500/10 rounded-2xl border border-purple-500/20 text-purple-400 group-hover:bg-purple-500/20 transition-all">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-white group-hover:text-purple-400 transition-colors">
                    {language === 'en' ? 'I am a Teacher / School' : 'ฉันคือ คุณครู / โรงเรียน'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {language === 'en' ? 'Access group analytics, diagnose common class misconceptions, and review curriculum plans.' : 'วิเคราะห์ผลภาพรวมรายกลุ่ม ค้นพบจุดบกพร่องยอดฮิตในห้องเรียน และกำหนดโครงสร้างบทเรียน'}
                  </p>
                </div>
              </div>
              <ArrowRight className="text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" size={18} />
            </div>

          </div>
        </div>
      </main>

      {/* Footer Features */}
      <footer className="w-full max-w-7xl mx-auto px-6 py-8 border-t border-slate-900 relative z-10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
        <div className="flex items-center gap-2">
          <Award size={14} className="text-emerald-400" />
          <span>{language === 'en' ? 'Curriculum Alignments: Grade 9–12 State Standards' : 'บทเรียนอ้างอิง: มาตรฐานหลักสูตรคณิตศาสตร์ ม.4 - ม.6'}</span>
        </div>
        <div>
          <span>MathMentor AI © 2026 • {language === 'en' ? 'Offline & Progressive Sync Enabled' : 'พร้อมระบบเซฟออฟไลน์และซิงค์ข้อมูลก้าวหน้า'}</span>
        </div>
      </footer>

    </div>
  );
}

