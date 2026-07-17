import React from 'react';

interface MathRendererProps {
  text: string;
}

export function MathRenderer({ text }: MathRendererProps) {
  if (!text) return null;

  // Split text by $$ blocks to identify math sections
  const parts = text.split(/(\$\$[\s\S]*?\$\$)/g);

  return (
    <div className="leading-relaxed whitespace-pre-wrap font-sans text-sm md:text-base text-gray-300">
      {parts.map((part, index) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          // Clean the formula content
          const formula = part.slice(2, -2).trim();
          return (
            <div
              key={index}
              className="my-4 p-4 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-center overflow-x-auto shadow-inner text-emerald-400 font-mono tracking-wide scrollbar-thin"
              id={`formula-${index}`}
            >
              <div className="text-center min-w-[200px] py-1 text-base md:text-lg">
                {formula}
              </div>
            </div>
          );
        }

        // Handle simple inline equations like `$$x = y$$` or similar fallback checks
        const inlineParts = part.split(/(\$[^\$]+\$)/g);
        return (
          <span key={index}>
            {inlineParts.map((subPart, subIndex) => {
              if (subPart.startsWith('$') && subPart.endsWith('$')) {
                const subFormula = subPart.slice(1, -1);
                return (
                  <code
                    key={subIndex}
                    className="mx-1 px-2 py-0.5 bg-slate-800/80 text-emerald-400 rounded-md font-mono text-sm border border-slate-700/50"
                  >
                    {subFormula}
                  </code>
                );
              }
              return subPart;
            })}
          </span>
        );
      })}
    </div>
  );
}
