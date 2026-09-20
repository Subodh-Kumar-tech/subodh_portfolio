import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRight, Copy, Check, FileDown } from 'lucide-react';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const codeString = 'const engineer = { name: "Subodh Kumar", builds: "systems × fullstack" };';

  const copySnippet = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" className="pt-40 pb-24 md:pt-48 md:pb-32 relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center sm:text-left space-y-8">
        
        {/* Profile Avatar & Availability Badge */}
        <div className="flex items-center justify-center sm:justify-start gap-3.5">
          <div className="relative flex-shrink-0">
            <img
              src={PERSONAL_INFO.profileImage}
              alt={PERSONAL_INFO.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-cyan-400/80 shadow-glow-cyan"
            />
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-dark-950" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Available for Software Engineering Roles</span>
          </div>
        </div>

        {/* Big Clean Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
          {PERSONAL_INFO.tagline}
        </h1>

        {/* Sub-headline */}
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
          {PERSONAL_INFO.location}
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2">
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white text-dark-950 hover:bg-slate-200 transition-all duration-200 group"
          >
            <span>View My Work</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-dark-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/60 transition-all duration-200"
          >
            <span>Let's Work Together</span>
          </a>

          <a
            href={PERSONAL_INFO.resumePath}
            download="Subodh_Kumar_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            <FileDown className="w-4 h-4 text-cyan-400" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Floating Minimalist Interactive Code Widget (Modeled after Anujith's site) */}
        <div className="pt-8">
          <div className="inline-flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl bg-dark-900/90 border border-slate-800/90 font-mono text-xs text-slate-300 shadow-xl max-w-full overflow-x-auto">
            <span className="text-cyan-400 select-all whitespace-nowrap">
              {codeString}
            </span>
            <button
              onClick={copySnippet}
              className="p-1.5 text-slate-500 hover:text-slate-200 rounded hover:bg-slate-800 transition-colors flex-shrink-0"
              title="Copy code snippet"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
