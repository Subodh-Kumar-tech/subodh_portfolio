import React from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';

export default function Process() {
  return (
    <section id="process" className="py-24 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-xl space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
            Engineering Lifecycle
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How I Approach Engineering
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            A methodical software engineering methodology built around clarity, scalability, and performance.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((s) => (
            <div
              key={s.step}
              className="p-6 rounded-2xl bg-dark-900/40 border border-slate-800/80 hover:border-slate-700 transition-all space-y-4"
            >
              <div className="text-xs font-mono text-cyan-400">
                {s.step}
              </div>
              <h3 className="text-lg font-bold text-white">
                {s.name}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {s.summary}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
