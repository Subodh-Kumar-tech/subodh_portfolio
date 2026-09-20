import React from 'react';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  const exp = EXPERIENCE[0];

  return (
    <section id="experience" className="py-24 border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
            Work Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Production & Public Sector Experience
          </h2>
        </div>

        {/* Experience Card */}
        <div className="p-8 rounded-2xl bg-dark-900/50 border border-slate-800/80 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-slate-800/60">
            <div>
              <span className="text-xs font-mono text-cyan-400 block mb-1">
                {exp.tag}
              </span>
              <h3 className="text-xl font-bold text-white">
                {exp.role}
              </h3>
              <p className="text-sm text-slate-300 font-medium">
                {exp.organization} — {exp.location}
              </p>
            </div>

            <div className="text-xs font-mono text-slate-400 bg-dark-950 px-3 py-1.5 rounded-lg border border-slate-800 self-start sm:self-auto">
              {exp.period}
            </div>
          </div>

          <ul className="space-y-3.5 text-sm text-slate-300">
            {exp.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3 leading-relaxed">
                <span className="text-cyan-400 font-mono mt-0.5">−</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
