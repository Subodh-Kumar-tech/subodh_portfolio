import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';
import { Github } from './SocialIcons';

export default function Work() {
  return (
    <section id="work" className="py-24 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-xl space-y-3">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured Projects
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            A collection of software systems and applications engineered with clean code and reliable persistence.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="p-8 rounded-2xl bg-dark-900/50 border border-slate-800/80 hover:border-slate-700 hover:bg-dark-900/80 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono text-cyan-400">
                    {proj.tag}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {proj.period}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-xs font-medium text-slate-400 mb-4">
                  {proj.subtitle}
                </p>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {proj.description}
                </p>
              </div>

              <div className="space-y-6 pt-4 border-t border-slate-800/60">
                <div className="flex flex-wrap gap-1.5">
                  {proj.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[11px] font-mono rounded bg-dark-950 text-slate-300 border border-slate-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <a
                    href={proj.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-cyan-400 transition-colors"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  {proj.links.live && (
                    <a
                      href={proj.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
