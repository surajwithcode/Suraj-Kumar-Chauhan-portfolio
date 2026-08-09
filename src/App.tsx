/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';
import { PERSONAL_INFO } from './data';
import { Github, Linkedin, Mail } from 'lucide-react';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div id="portfolio-app-root" className="min-h-screen flex flex-col bg-slate-50 relative selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Scrollable Navigation top layer */}
      <Header onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main presentation blocks */}
      <main className="flex-grow">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      {/* Common Footer element */}
      <footer id="app-footer" className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 relative z-10 print:hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-8">
            <div className="text-left space-y-1">
              <h4 className="font-display font-bold text-lg text-white">
                {PERSONAL_INFO.name}
              </h4>
              <p className="text-xs font-mono font-medium tracking-wider">
                {PERSONAL_INFO.title} | Web Specialist
              </p>
            </div>
            
            {/* Quick links footer social accounts */}
            <div className="flex items-center space-x-4">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                referrerPolicy="no-referrer"
                className="p-2 rounded-full bg-slate-800/80 hover:bg-indigo-600 text-slate-300 hover:text-white transition-all"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                referrerPolicy="no-referrer"
                className="p-2 rounded-full bg-slate-800/80 hover:bg-indigo-600 text-slate-300 hover:text-white transition-all"
                title="LinkedIn Network"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2 rounded-full bg-slate-800/80 hover:bg-indigo-600 text-slate-300 hover:text-white transition-all"
                title="Direct Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono gap-4">
            <p className="font-normal text-slate-500">
              Designed as a customizable responsive tech portfolio.
            </p>
            <p className="font-semibold text-slate-500">
              © {new Date().getFullYear()} Suraj Kumar Chauhan. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Printable Resume dialog */}
      <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal onClose={() => setIsResumeOpen(false)} />
        )}
      </AnimatePresence>

    </div>
  );
}

