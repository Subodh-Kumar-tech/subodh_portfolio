import React from 'react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { Award, CheckCircle2, Sparkles, ShieldCheck, GraduationCap, Code2, Network } from 'lucide-react';

const tagIcons = {
  "Government Program": ShieldCheck,
  "Academic Excellence": GraduationCap,
  "Problem Solving": Code2,
  "Industry Internship": Award,
  "Data Science": Sparkles,
  "Systems & Networks": Network,
  "Technical Certification": CheckCircle2
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative bg-dark-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Milestones & Verifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Achievements & Certifications
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            Recognitions, competitive academic credentials, and specialized engineering training programs.
          </p>
        </div>

        {/* Grid of Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = tagIcons[item.tag] || Award;
            const isTopElite = item.tag === "Academic Excellence" || item.tag === "Government Program";

            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl border transition-all duration-300 group flex flex-col justify-between ${
                  isTopElite
                    ? 'bg-dark-900/90 border-cyan-500/40 shadow-lg shadow-cyan-950/20'
                    : 'bg-dark-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono font-medium bg-cyan-950/50 text-cyan-400 border border-cyan-800/50">
                      <Icon className="w-3.5 h-3.5" />
                      {item.tag}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      Verified
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <div className="text-xs font-medium text-cyan-400/90 mt-1">
                    {item.issuer}
                  </div>

                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Resume Documented Credential</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
