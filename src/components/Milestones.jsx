import React from 'react';
import { MILESTONES } from '../data/portfolioData';

export default function Milestones() {
  return (
    <section className="py-16 border-t border-slate-900 bg-dark-900/20">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {MILESTONES.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                {item.value}
              </div>
              <div className="text-xs font-semibold text-slate-300">
                {item.label}
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                {item.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
