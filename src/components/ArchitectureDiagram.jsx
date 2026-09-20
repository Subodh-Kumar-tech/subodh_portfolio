import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function ArchitectureDiagram({ flow }) {
  if (!flow || flow.length === 0) return null;

  return (
    <div className="p-3.5 rounded-xl bg-dark-950/80 border border-slate-800/90 space-y-2">
      <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
        Architecture Pipeline
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {flow.map((node, i) => (
          <React.Fragment key={i}>
            <div className="px-3 py-1.5 rounded-lg bg-dark-900 border border-slate-700/80 text-left">
              <div className="text-xs font-semibold text-white">
                {node.name}
              </div>
              <div className="text-[10px] font-mono text-cyan-400">
                {node.tech}
              </div>
            </div>
            {i < flow.length - 1 && (
              <ArrowRight className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
