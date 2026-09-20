import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Menu, X, ArrowUpRight, FileDown } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#capabilities' },
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-4 bg-dark-950/90 backdrop-blur-md border-b border-slate-800/60 shadow-lg shadow-black/20'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Name */}
          <a
            href="#home"
            className="text-sm font-bold tracking-wider text-white uppercase hover:text-cyan-400 transition-colors flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>SUBODH KUMAR</span>
          </a>

          {/* Center Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs tracking-wide text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action: Let's Talk CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Subodh_Kumar_Resume.pdf"
              className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-colors flex items-center gap-1.5"
            >
              <FileDown className="w-3.5 h-3.5 text-cyan-400" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-white text-dark-950 hover:bg-slate-200 transition-all"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="#contact"
              className="px-3 py-1 rounded-full text-xs font-medium bg-white text-dark-950"
            >
              Let's Talk
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-slate-300 hover:text-white rounded-lg focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="md:hidden border-b border-slate-800 bg-dark-950/95 backdrop-blur-xl px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-slate-300 hover:text-white py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Subodh_Kumar_Resume.pdf"
              className="text-xs font-medium text-slate-300 flex items-center gap-1.5"
            >
              <FileDown className="w-3.5 h-3.5 text-cyan-400" />
              <span>Download Resume</span>
            </a>

            <div className="flex items-center gap-3 text-slate-400">
              <a href={PERSONAL_INFO.links.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 hover:text-white" />
              </a>
              <a href={PERSONAL_INFO.links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4 hover:text-cyan-400" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
