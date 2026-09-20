import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import ArchitectureDiagram from './ArchitectureDiagram';
import { ExternalLink, Sparkles, CheckCircle2, Layers, Calendar } from 'lucide-react';
import { Github } from './SocialIcons';

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-dark-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Flagship Projects
          </h2>
          <p className="text-slate-400 text-base max-w-2xl">
            Real software systems built to solve tangible problems, with clean architectural boundaries and secure database persistence.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="space-y-12">
          {PROJECTS.map((proj, idx) => (
            <div
              key={proj.id}
              className="p-6 sm:p-9 rounded-2xl bg-dark-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 shadow-xl group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left side: Project Info & Features */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-medium bg-cyan-950/60 text-cyan-400 border border-cyan-800/60">
                        {proj.badge}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-mono text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        {proj.period}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-sm font-medium text-slate-400 mt-1">
                      {proj.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {proj.description}
                  </p>

                  {/* Architecture Diagram */}
                  <ArchitectureDiagram flow={proj.architectureFlow} />

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={proj.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg text-white bg-dark-950 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 transition-colors"
                    >
                      <Github className="w-4 h-4 text-cyan-400" />
                      <span>View on GitHub</span>
                    </a>

                    {proj.links.live ? (
                      <a
                        href={proj.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors font-semibold"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-slate-400 bg-dark-950/60 rounded-lg border border-slate-800/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
                        Demo URL config in portfolioData.js
                      </span>
                    )}
                  </div>
                </div>

                {/* Right side: Key Features & Technologies */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Tech Stack Badges */}
                  <div className="p-4 rounded-xl bg-dark-950/60 border border-slate-800/80 space-y-2.5">
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-cyan-400" />
                      Technologies & Libraries
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 text-xs font-mono rounded bg-dark-900 text-slate-300 border border-slate-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Implementation Highlights */}
                  <div className="p-5 rounded-xl bg-dark-950/60 border border-slate-800/80 space-y-3">
                    <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                      Technical Highlights & Capabilities
                    </div>
                    <ul className="space-y-2.5">
                      {proj.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
