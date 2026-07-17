import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, StudentModel, TeachingMode, RealLifeCategory } from '../types';
import { MathRenderer } from './MathRenderer';
import {
  Send,
  Sparkles,
  Pin,
  Bookmark,
  ChevronDown,
  Activity,
  Award,
  Zap,
  Info,
  Layers,
  ArrowRight
} from 'lucide-react';

interface TutorChatProps {
  studentModel: StudentModel;
  onUpdateModel: (newModel: StudentModel) => void;
  onUpdateProgress: () => void;
}

export function TutorChat({ studentModel, onUpdateModel, onUpdateProgress }: TutorChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [mode, setMode] = useState<TeachingMode>('socratic');
  const [category, setCategory] = useState<RealLifeCategory>('dailyLife');
  const [sending, setSending] = useState(false);
  const [activeTab, setActiveTab] = useState<'chat' | 'pins' | 'bookmarks'>('chat');

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load chat history
  const loadHistory = () => {
    fetch('/api/chat/history')
      .then((res) => res.json())
      .then((res) => {
        setMessages(res.chatHistory);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || sending) return;

    const userText = inputText;
    setInputText('');
    setSending(true);

    // Optimized optimistic render
    const optimisticUserMsg: ChatMessage = {
      id: `optimistic-${Date.now()}`,
      role: 'user',
      text: userText,
      timestamp: new Date().toISOString(),
      mode,
      contextCategory: category,
    };
    setMessages((prev) => [...prev, optimisticUserMsg]);

    try {
      const response = await fetch('/api/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText, mode, category }),
      });
      const data = await response.json();
      if (data.success) {
        // Update model parameters on state
        onUpdateModel(data.studentModel);
        onUpdateProgress();
        loadHistory();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const handlePin = async (messageId: string) => {
    try {
      const response = await fetch('/api/chat/pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageId }),
      });
      const data = await response.json();
      if (data.success) {
        setMessages((prev) =>
          prev.map((m) => (m.id === messageId ? { ...m, isPinned: data.isPinned } : m))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBookmark = async (messageId: string) => {
    try {
      const response = await fetch('/api/chat/bookmark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageId }),
      });
      const data = await response.json();
      if (data.success) {
        setMessages((prev) =>
          prev.map((m) => (m.id === messageId ? { ...m, isBookmarked: data.isBookmarked } : m))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const pinnedMessages = messages.filter((m) => m.isPinned);
  const bookmarkedMessages = messages.filter((m) => m.isBookmarked);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 text-left h-[calc(100vh-140px)]" id="tutor-chat-container">
      
      {/* Side Control and Model Dashboard */}
      <div className="lg:col-span-1 flex flex-col justify-between h-full bg-slate-900/40 border border-slate-800 rounded-3xl p-5 overflow-y-auto scrollbar-thin">
        <div className="space-y-5">
          
          {/* Active Model Stats */}
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-850 space-y-4">
            <div className="flex items-center gap-1.5 text-sky-400 font-semibold text-xs uppercase tracking-wider">
              <Activity size={14} />
              <span>Student Cognitive State</span>
            </div>

            <div className="space-y-3 font-mono text-[11px] text-slate-300">
              <div className="flex justify-between">
                <span>UNDERSTANDING:</span>
                <span className="text-emerald-400 font-bold">{studentModel.understandingScore}%</span>
              </div>
              <div className="flex justify-between">
                <span>CONFIDENCE:</span>
                <span className="text-sky-400 font-bold">{studentModel.confidenceScore}%</span>
              </div>
              <div className="flex justify-between">
                <span>MASTERY SCORE:</span>
                <span className="text-purple-400 font-bold">{studentModel.masteryScore}%</span>
              </div>
              <div className="flex justify-between">
                <span>RETENTION CHANCE:</span>
                <span className="text-amber-400 font-bold">{studentModel.retentionProbability}%</span>
              </div>
            </div>
          </div>

          {/* Socratic Teaching Modes Selector */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest pl-1">AI Teacher mode</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as TeachingMode)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl outline-none text-xs text-slate-200"
              id="chat-mode-selector"
            >
              <option value="socratic">Socratic Tutor (Ask Questions)</option>
              <option value="eli10">Explain Like I am 10 (ELI10)</option>
              <option value="normal">Normal Classroom Teacher</option>
              <option value="visual">Visual Analyst (Geometry focused)</option>
              <option value="engineering">Engineering Example</option>
              <option value="finance">Finance Specialist</option>
              <option value="gaming">Gaming Application</option>
              <option value="exam_coach">Rigorous Exam Coach</option>
              <option value="olympiad">Elite Olympiad Coach</option>
            </select>
          </div>

          {/* Real Life Category Selector */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest pl-1">Primary Real World Context</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as RealLifeCategory)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl outline-none text-xs text-slate-200"
              id="chat-category-selector"
            >
              <option value="dailyLife">Daily Life Applications</option>
              <option value="sports">Sports Stat Analysis</option>
              <option value="business">Business Operations</option>
              <option value="engineering">Civil/Structural Engineering</option>
              <option value="programming">Software Algorithms</option>
              <option value="physics">Theoretical Physics</option>
              <option value="finance">Compound Markets</option>
            </select>
          </div>

        </div>

        {/* Tip section */}
        <div className="mt-6 pt-4 border-t border-slate-850 text-[10px] text-slate-400 leading-normal bg-slate-950/20 p-3 rounded-xl flex gap-2">
          <Info size={14} className="text-sky-400 shrink-0" />
          <span>The tutor is programmatically locked to prevent directly writing the answer. Frame questions to request guidance checkpoints.</span>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="lg:col-span-3 bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-5 flex flex-col justify-between h-full overflow-hidden relative shadow-2xl">
        
        {/* Chat Tabs */}
        <div className="flex items-center gap-3 border-b border-slate-850 pb-3 mb-4">
          <button
            onClick={() => setActiveTab('chat')}
            className={`text-xs font-semibold py-1 px-3 rounded-lg transition-all ${
              activeTab === 'chat' ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            Socratic Conversation
          </button>
          <button
            onClick={() => setActiveTab('pins')}
            className={`text-xs font-semibold py-1 px-3 rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'pins' ? 'bg-blue-500/10 text-blue-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Pin size={11} />
            <span>Pinned ({pinnedMessages.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('bookmarks')}
            className={`text-xs font-semibold py-1 px-3 rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'bookmarks' ? 'bg-amber-500/10 text-amber-400' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Bookmark size={11} />
            <span>Bookmarks ({bookmarkedMessages.length})</span>
          </button>
        </div>

        {/* Render Chat History */}
        {activeTab === 'chat' && (
          <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin scroll-smooth" id="chat-scroller-stage">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] md:max-w-[75%] rounded-3xl p-4 border relative ${
                  msg.role === 'user'
                    ? 'ml-auto bg-slate-800/80 border-slate-700/60 text-slate-100 rounded-tr-none'
                    : 'mr-auto bg-slate-950/80 border-slate-850/80 text-slate-200 rounded-tl-none'
                }`}
              >
                {/* Text render or math render */}
                <div className="flex-1 space-y-2 text-left">
                  <MathRenderer text={msg.text} />
                  
                  {/* Model state update feedback if available */}
                  {msg.modelUpdate && (
                    <div className="p-2 bg-emerald-950/20 border border-emerald-900/30 rounded-xl text-[10px] text-emerald-400 font-mono mt-2.5">
                      Understanding Score Synced (+3%)
                    </div>
                  )}

                  {/* Actions (Pin / Bookmark) for model messages */}
                  {msg.role === 'model' && (
                    <div className="flex items-center gap-2 mt-2.5 pt-2 border-t border-slate-900/80 text-slate-500">
                      <button
                        onClick={() => handlePin(msg.id)}
                        className={`hover:text-sky-400 transition-colors cursor-pointer ${msg.isPinned ? 'text-sky-400' : ''}`}
                      >
                        <Pin size={12} />
                      </button>
                      <button
                        onClick={() => handleBookmark(msg.id)}
                        className={`hover:text-amber-400 transition-colors cursor-pointer ${msg.isBookmarked ? 'text-amber-400' : ''}`}
                      >
                        <Bookmark size={12} />
                      </button>
                      <span className="text-[9px] font-mono ml-auto">
                        Mode: {msg.mode?.toUpperCase()} • {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {sending && (
              <div className="mr-auto bg-slate-950/80 border border-slate-850/80 rounded-3xl p-4 flex items-center gap-2 text-slate-400 text-xs italic">
                <Activity size={12} className="animate-spin text-emerald-400" />
                <span>MathMentor AI is calculating pedagogical steps...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        )}

        {/* Pins Tab */}
        {activeTab === 'pins' && (
          <div className="flex-1 overflow-y-auto space-y-4 scrollbar-thin">
            {pinnedMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <Pin size={32} className="mb-2 stroke-1" />
                <p className="text-xs">No pinned formulas or guidance messages.</p>
              </div>
            ) : (
              pinnedMessages.map((msg) => (
                <div key={msg.id} className="bg-slate-950/40 p-4 rounded-2xl border border-slate-850/80 text-left relative">
                  <MathRenderer text={msg.text} />
                  <button
                    onClick={() => handlePin(msg.id)}
                    className="absolute top-3 right-3 text-sky-400 hover:text-slate-500 transition-colors"
                  >
                    <Pin size={12} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Bookmarks Tab */}
        {activeTab === 'bookmarks' && (
          <div className="flex-1 overflow-y-auto space-y-4 scrollbar-thin">
            {bookmarkedMessages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <Bookmark size={32} className="mb-2 stroke-1" />
                <p className="text-xs">No bookmarked conceptual threads yet.</p>
              </div>
            ) : (
              bookmarkedMessages.map((msg) => (
                <div key={msg.id} className="bg-slate-950/40 p-4 rounded-2xl border border-slate-850/80 text-left relative">
                  <MathRenderer text={msg.text} />
                  <button
                    onClick={() => handleBookmark(msg.id)}
                    className="absolute top-3 right-3 text-amber-400 hover:text-slate-500 transition-colors"
                  >
                    <Bookmark size={12} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Floating Input Box */}
        {activeTab === 'chat' && (
          <form onSubmit={handleSend} className="mt-4 flex items-center gap-2 relative z-10" id="chat-input-form">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask a mathematical or conceptual question..."
              disabled={sending}
              className="flex-1 px-4 py-3 bg-slate-950 hover:bg-slate-950/80 border border-slate-850 rounded-2xl text-slate-200 outline-none text-xs md:text-sm focus:border-emerald-500/40 transition-all pr-12 shadow-inner"
              id="chat-user-message-input"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || sending}
              className="p-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl transition-all disabled:opacity-40 cursor-pointer shadow-lg shadow-emerald-500/10 shrink-0"
              id="chat-send-submit-btn"
            >
              <Send size={15} />
            </button>
          </form>
        )}

      </div>

    </div>
  );
}
