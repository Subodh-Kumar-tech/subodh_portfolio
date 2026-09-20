import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRight, FileDown } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="py-28 border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-8 text-center sm:text-left">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Have an opportunity? <br />
          <span className="text-slate-400 font-normal">Let's build together.</span>
        </h2>

        <p className="text-base text-slate-400 max-w-xl leading-relaxed">
          Open to full-time software engineering roles, full-stack development, and backend systems positions.
        </p>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white text-dark-950 hover:bg-slate-200 transition-all group"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>

          <a
            href={PERSONAL_INFO.resumePath}
            download="Subodh_Kumar_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-dark-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/60 transition-all"
          >
            <FileDown className="w-4 h-4 text-cyan-400" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
