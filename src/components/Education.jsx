import React from 'react';
import { EDUCATION } from '../data/portfolioData';
import { GraduationCap, Calendar, Award, BookOpen, Sparkles } from 'lucide-react';

export default function Education() {
  const btech = EDUCATION.find(e => e.isPrimary);
  const secondaryEdu = EDUCATION.filter(e => !e.isPrimary);

  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            Rigorous undergraduate training in computer engineering principles and mathematical problem solving.
          </p>
        </div>

        <div className="space-y-6">
          {/* Primary Degree Card: B.Tech */}
          {btech && (
            <div className="p-7 sm:p-9 rounded-2xl bg-dark-900/90 border border-cyan-500/40 shadow-xl shadow-cyan-950/20">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-800">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-medium bg-cyan-950/60 text-cyan-400 border border-cyan-800/60">
                      Undergraduate Degree
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {btech.period}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    {btech.degree}
                  </h3>

                  <div className="text-base text-slate-300 font-medium">
                    {btech.institution}
                  </div>
                  
                  <div className="text-xs text-slate-400 font-mono">
                    {btech.affiliation}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-dark-950 border border-cyan-500/30 text-right self-start">
                  <div className="text-xs font-mono text-slate-400">Cumulative Grade</div>
                  <div className="text-2xl font-extrabold text-cyan-400 mt-0.5">
                    {btech.grade}
                  </div>
                </div>
              </div>

              {/* Coursework Tags */}
              <div className="pt-6 space-y-3">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  Key Coursework & Theoretical Foundations:
                </div>
                <div className="flex flex-wrap gap-2">
                  {btech.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 text-xs font-mono rounded-md bg-dark-950 text-slate-300 border border-slate-800"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Secondary Education Grid (12th and 10th) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {secondaryEdu.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-dark-900/50 border border-slate-800/80 hover:border-slate-700 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                    <span>{item.period}</span>
                    <span className="text-cyan-400 font-semibold">{item.grade}</span>
                  </div>

                  <h4 className="text-base font-bold text-white">
                    {item.degree}
                  </h4>
                  
                  <div className="text-xs text-slate-400 mt-1">
                    {item.institution}
                  </div>
                </div>

                <div className="mt-4 pt-2 border-t border-slate-800/60 text-[11px] font-mono text-slate-400">
                  {item.affiliation}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
