import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 space-y-16">
        
        {/* Short Punchy Intro with Portrait */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center sm:justify-start">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-lg group-hover:opacity-100 transition duration-300 opacity-60" />
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-dark-900/90 p-2 shadow-xl">
                <img
                  src="/profile.jpg"
                  alt="Subodh Kumar"
                  className="w-44 h-52 sm:w-48 sm:h-56 object-cover rounded-xl"
                />
                <div className="pt-2 text-center">
                  <div className="text-xs font-bold text-white">Subodh Kumar</div>
                  <div className="text-[10px] font-mono text-cyan-400">B.Tech CSE • 8.41 CGPA</div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
              About Me
            </span>
            <p className="text-xl sm:text-2xl font-medium text-slate-200 leading-relaxed">
              I'm <strong className="text-white font-bold">Subodh Kumar</strong>, a Computer Science & Engineering graduate focused on building dependable, high-performing software that solves real problems.
            </p>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              I enjoy working across the complete software cycle — from designing clean relational schemas and RESTful API boundaries to developing responsive web interfaces and optimizing SQL queries.
            </p>
          </div>
        </div>

        {/* Dual Pillar Cards (Modeled after Anujith's Design × Development) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Backend & Systems */}
          <div className="p-8 rounded-2xl bg-dark-900/60 border border-slate-800/80 hover:border-slate-700 transition-all space-y-6">
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">
                Core Systems
              </span>
              <h3 className="text-xl font-bold text-white">
                Engineering × Backend
              </h3>
            </div>

            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Object-Oriented Programming (Java)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>RESTful API Design (Node.js & Express)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>JDBC & Defensive Exception Handling</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Data Structures & Algorithms (200+ Solved)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Operating Systems & Computer Networks</span>
              </li>
            </ul>

            <div className="pt-2 border-t border-slate-800/60 text-xs font-mono text-slate-500">
              From foundational logic to robust servers.
            </div>
          </div>

          {/* Card 2: Frontend & Databases */}
          <div className="p-8 rounded-2xl bg-dark-900/60 border border-slate-800/80 hover:border-slate-700 transition-all space-y-6">
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">
                User & Data
              </span>
              <h3 className="text-xl font-bold text-white">
                Frontend × Databases
              </h3>
            </div>

            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>React.js Component Architecture</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Tailwind CSS & Responsive Layouts</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>PostgreSQL & MySQL Relational Models</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>MongoDB Atlas Cloud Document Store</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>SQL Query Tuning & PreparedStatements</span>
              </li>
            </ul>

            <div className="pt-2 border-t border-slate-800/60 text-xs font-mono text-slate-500">
              From clean interfaces to persistent data.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
