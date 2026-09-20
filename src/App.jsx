import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Capabilities from './components/Capabilities';
import Work from './components/Work';
import Experience from './components/Experience';
import Process from './components/Process';
import Milestones from './components/Milestones';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-950 text-slate-200 selection:bg-cyan-500/20 selection:text-cyan-300">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Flow */}
      <main id="main-content">
        <Hero />
        <About />
        <Capabilities />
        <Work />
        <Experience />
        <Process />
        <Milestones />
        <CallToAction />
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}
