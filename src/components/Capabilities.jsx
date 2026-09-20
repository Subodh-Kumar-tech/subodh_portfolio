import React from 'react';
import { CAPABILITIES } from '../data/portfolioData';

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-24 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-xl space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
            Capabilities & Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What I Bring to the Table
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Practical competencies backed by academic rigor, verified projects, and production government systems.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.number}
              className="p-8 rounded-2xl bg-dark-900/50 border border-slate-800/80 hover:border-slate-700 hover:bg-dark-900/80 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
                    {cap.number}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-cyan-400 transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {cap.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {cap.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/60">
                <ul className="grid grid-cols-2 gap-2 text-xs text-slate-300 font-mono">
                  {cap.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-1.5">
                      <span className="text-cyan-400/80">−</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
