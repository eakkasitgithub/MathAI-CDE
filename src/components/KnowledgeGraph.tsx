import React, { useState } from 'react';
import { KNOWLEDGE_GRAPH_NODES, KNOWLEDGE_GRAPH_LINKS } from '../curriculum';
import { BookOpen, AlertCircle, CheckCircle2, Award, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface KnowledgeGraphProps {
  onSelectLesson: (lessonId: string) => void;
}

export function KnowledgeGraph({ onSelectLesson }: KnowledgeGraphProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('slope-intercept');

  const nodes = KNOWLEDGE_GRAPH_NODES;
  const links = KNOWLEDGE_GRAPH_LINKS;

  // Let's lay out nodes in a beautiful structured grid with coordinates
  const positions: Record<string, { x: number; y: number }> = {
    // Grade 9 - Foundations (Left column)
    'slope-intercept': { x: 100, y: 150 },
    'pythagorean-theorem': { x: 100, y: 350 },
    'linear-graphs': { x: 280, y: 100 },

    // Grade 10 - Curves (Middle-left)
    'quadratic-formula': { x: 300, y: 250 },
    'curves-and-parabolas': { x: 480, y: 250 },

    // Grade 11 - Exponentials (Middle-right)
    'exponential-growth': { x: 650, y: 180 },
    'logarithms-intro': { x: 820, y: 180 },

    // Grade 12 - Calculus (Right column)
    'limit-definition': { x: 650, y: 360 },
    'derivatives': { x: 820, y: 360 },
    'differential-calculus': { x: 950, y: 360 },
  };

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  // Trace dependency chain
  const getPrerequisites = (nodeId: string): string[] => {
    const node = nodes.find((n) => n.id === nodeId);
    return node ? node.prerequisites : [];
  };

  const isUnlocked = (nodeId: string): boolean => {
    const prereqs = getPrerequisites(nodeId);
    if (prereqs.length === 0) return true;
    return prereqs.every((pId) => {
      const pNode = nodes.find((n) => n.id === pId);
      return pNode ? pNode.mastery >= 40 : false;
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="knowledge-graph-container">
      {/* Visual Canvas Panel */}
      <div className="lg:col-span-3 bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
        <div className="mb-4">
          <h2 className="text-xl font-semibold text-white tracking-tight">Interactive Concept Map</h2>
          <p className="text-xs text-slate-400 mt-1">
            Visualizing dependency pathways. Master prerequisites (score &gt; 40) to unlock advanced topics.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 mb-6 bg-slate-950/40 p-3 rounded-xl border border-slate-800/30 text-xs text-slate-300">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-emerald-500"></div>
            <span>Mastered (&gt; 70)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-blue-500"></div>
            <span>In Progress (40 - 70)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-amber-500"></div>
            <span>Needs Focus (&lt; 40)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-slate-700"></div>
            <span>Locked</span>
          </div>
        </div>

        {/* Interactive SVG Stage */}
        <div className="w-full overflow-x-auto select-none rounded-2xl border border-slate-850 bg-slate-950/50 p-4 relative min-h-[480px]">
          <svg className="min-w-[1050px] h-[500px]" viewBox="0 0 1050 500">
            {/* Draw Relationship Lines */}
            {links.map((link, idx) => {
              const start = positions[link.source];
              const end = positions[link.target];
              if (!start || !end) return null;

              const isSelectedLink = link.source === selectedNodeId || link.target === selectedNodeId;
              const isPrereqUnlocked = isUnlocked(link.target);

              return (
                <g key={`link-${idx}`}>
                  <path
                    d={`M ${start.x} ${start.y} C ${(start.x + end.x) / 2} ${start.y}, ${(start.x + end.x) / 2} ${end.y}, ${end.x} ${end.y}`}
                    fill="none"
                    stroke={
                      isSelectedLink
                        ? 'url(#grad-selected)'
                        : isPrereqUnlocked
                        ? '#334155'
                        : '#1e293b'
                    }
                    strokeWidth={isSelectedLink ? 3 : 1.5}
                    strokeDasharray={link.type === 'dependency' ? '4 4' : undefined}
                    className="transition-all duration-300"
                  />
                  {/* Direction Arrow */}
                  <circle
                    cx={(start.x + end.x) / 2}
                    cy={(start.y + end.y) / 2}
                    r="3"
                    fill={isSelectedLink ? '#10b981' : '#475569'}
                  />
                </g>
              );
            })}

            {/* SVG Gradients */}
            <defs>
              <linearGradient id="grad-selected" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            {/* Draw Nodes */}
            {nodes.map((node) => {
              const pos = positions[node.id];
              if (!pos) return null;

              const unlocked = isUnlocked(node.id);
              const isSelected = node.id === selectedNodeId;

              // Node color strategy
              let strokeColor = '#334155';
              let fillColor = 'rgba(15, 23, 42, 0.95)';
              let glowColor = 'transparent';

              if (!unlocked) {
                strokeColor = '#1e293b';
                fillColor = 'rgba(30, 41, 59, 0.3)';
              } else if (node.mastery >= 70) {
                strokeColor = '#10b981';
                glowColor = 'rgba(16, 185, 129, 0.2)';
              } else if (node.mastery >= 40) {
                strokeColor = '#3b82f6';
                glowColor = 'rgba(59, 130, 246, 0.15)';
              } else if (node.mastery > 0) {
                strokeColor = '#f59e0b';
                glowColor = 'rgba(245, 158, 11, 0.15)';
              }

              if (isSelected) {
                strokeColor = '#38bdf8';
                glowColor = 'rgba(56, 189, 248, 0.35)';
              }

              return (
                <g
                  key={node.id}
                  transform={`translate(${pos.x}, ${pos.y})`}
                  onClick={() => setSelectedNodeId(node.id)}
                  className="cursor-pointer group"
                >
                  {/* Subtle Node Outer Glow */}
                  <circle r="36" fill={glowColor} className="transition-all duration-300" />
                  
                  {/* Node Base Circle */}
                  <circle
                    r="28"
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 3 : 2}
                    className="transition-all duration-300 group-hover:scale-110"
                  />

                  {/* Core Icon/Letter inside Node */}
                  <text
                    textAnchor="middle"
                    dy="5"
                    className="fill-slate-300 font-mono text-xs font-semibold group-hover:fill-white pointer-events-none"
                  >
                    {node.mastery}%
                  </text>

                  {/* Label Text Floating Below Node */}
                  <text
                    textAnchor="middle"
                    y="44"
                    className={`font-sans text-xs font-medium ${
                      isSelected ? 'fill-sky-400 font-semibold' : 'fill-slate-400 group-hover:fill-slate-200'
                    } pointer-events-none`}
                  >
                    {node.label}
                  </text>

                  {/* Tiny Lock Indicator */}
                  {!unlocked && (
                    <circle cx="20" cy="-20" r="8" fill="#ef4444" stroke="#0f172a" strokeWidth="2">
                      {/* lock dot */}
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Side Detail Card */}
      <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
        {selectedNode ? (
          <div className="flex-1 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-2.5 py-1 rounded-full text-xxs font-bold uppercase tracking-wider ${
                  selectedNode.type === 'topic' ? 'bg-purple-950/80 text-purple-300 border border-purple-800' : 'bg-blue-950/80 text-blue-300 border border-blue-800'
                }`}>
                  {selectedNode.type}
                </span>
                <span className="text-xs text-slate-400">Mastery Model</span>
              </div>

              <h3 className="text-lg font-semibold text-white tracking-tight">{selectedNode.label}</h3>

              <div className="mt-4 space-y-4">
                {/* Mastery Bar */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Current Mastery</span>
                    <span className="text-emerald-400 font-mono font-semibold">{selectedNode.mastery}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        selectedNode.mastery >= 70 ? 'bg-emerald-500' : selectedNode.mastery >= 40 ? 'bg-blue-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${selectedNode.mastery}%` }}
                    ></div>
                  </div>
                </div>

                {/* Requirements check */}
                <div className="bg-slate-950/50 rounded-2xl p-4 border border-slate-850 space-y-2.5 text-xs">
                  <span className="font-semibold text-slate-300 block mb-1">Prerequisites Checklist</span>
                  {selectedNode.prerequisites.length === 0 ? (
                    <div className="flex items-center gap-2 text-emerald-400">
                      <CheckCircle2 size={15} />
                      <span>No prerequisites. Open entry!</span>
                    </div>
                  ) : (
                    selectedNode.prerequisites.map((pId) => {
                      const pNode = nodes.find((n) => n.id === pId);
                      const isOk = pNode ? pNode.mastery >= 40 : false;
                      return (
                        <div
                          key={pId}
                          className={`flex items-center gap-2 ${isOk ? 'text-slate-300' : 'text-slate-500'}`}
                        >
                          {isOk ? (
                            <CheckCircle2 size={14} className="text-emerald-500" />
                          ) : (
                            <AlertCircle size={14} className="text-amber-500" />
                          )}
                          <span>
                            {pNode?.label} ({pNode ? pNode.mastery : 0}% / 40%)
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* Socratic call to study action */}
            <div className="mt-6 pt-6 border-t border-slate-800">
              {isUnlocked(selectedNode.id) ? (
                <button
                  onClick={() => onSelectLesson('g9-linear-1')}
                  className="w-full py-3 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-medium text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 active:scale-98 transition-all"
                  id="action-study-map-node"
                >
                  <BookOpen size={15} />
                  <span>Launch Connected Lesson</span>
                  <ArrowRight size={14} />
                </button>
              ) : (
                <div className="flex items-center gap-2 p-3 bg-red-950/40 text-red-300 rounded-xl border border-red-900/50 text-xs">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>Study and pass prerequisites to open this module!</span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-500">
            <Award size={36} className="stroke-1 mb-2" />
            <p className="text-xs">Click any node to explore dependencies.</p>
          </div>
        )}
      </div>
    </div>
  );
}
