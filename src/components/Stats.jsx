import React from 'react';
import { QUICK_STATS } from '../data/portfolioData';
import { GraduationCap, Code2, FolderGit2, Building2, Layers } from 'lucide-react';

const iconMap = {
  GraduationCap: GraduationCap,
  Code2: Code2,
  FolderGit2: FolderGit2,
  Building2: Building2,
  Layers: Layers
};

export default function Stats() {
  return (
    <section className="py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {QUICK_STATS.map((item, index) => {
            const Icon = iconMap[item.icon] || Code2;
            return (
              <div
                key={index}
                className="group relative p-5 rounded-xl bg-dark-900/80 border border-slate-800/90 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 shadow-card-subtle flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-cyan-950/40 text-cyan-400 border border-cyan-800/40 group-hover:border-cyan-400/50 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 tracking-wider">
                    0{index + 1}
                  </span>
                </div>

                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                    {item.value}
                  </div>
                  <div className="text-xs font-semibold text-slate-200 mt-1">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 font-normal">
                    {item.sublabel}
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-b-xl" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
