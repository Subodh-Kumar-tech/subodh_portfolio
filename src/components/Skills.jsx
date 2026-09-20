import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Code2, Layout, Server, Database, Cpu, Wrench, Sparkles } from 'lucide-react';

const categoryIcons = {
  Languages: Code2,
  Frontend: Layout,
  Backend: Server,
  Databases: Database,
  "Core Computer Science": Cpu,
  "Tools & Platforms": Wrench
};

export default function Skills() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const filters = ['All', ...SKILL_CATEGORIES.map(c => c.category)];

  const displayedCategories = selectedFilter === 'All' 
    ? SKILL_CATEGORIES 
    : SKILL_CATEGORIES.filter(c => c.category === selectedFilter);

  return (
    <section id="skills" className="py-24 relative bg-dark-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Technical Arsenal</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Technical Skills
            </h2>
            <p className="text-slate-400 text-base max-w-2xl">
              Grounded in core engineering principles, full-stack web technologies, and database architectures.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-dark-950/80 border border-slate-800/80 self-start md:self-auto">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                  selectedFilter === filter
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCategories.map((cat, idx) => {
            const Icon = categoryIcons[cat.category] || Code2;
            return (
              <div
                key={cat.category}
                className="p-6 rounded-2xl bg-dark-900/70 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-cyan-950/40 text-cyan-400 border border-cyan-900/50 group-hover:border-cyan-400/50 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors">
                        {cat.category}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400">
                        {cat.skills.length} competencies
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/60">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-dark-950/80 text-slate-300 border border-slate-800 group-hover:border-slate-700/80 hover:!border-cyan-400 hover:!text-cyan-300 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Recruiter Clarification Note */}
        <div className="mt-8 p-4 rounded-xl bg-dark-900/40 border border-slate-800/60 flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>* Skill proficiencies are derived directly from verified coursework, real projects, and production internship experience.</span>
          <span className="text-cyan-400 hidden sm:inline-block">No fabricated arbitrary percentage bars.</span>
        </div>

      </div>
    </section>
  );
}
