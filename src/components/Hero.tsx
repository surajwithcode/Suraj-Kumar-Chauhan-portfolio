import { motion } from 'motion/react';
import { ArrowRight, Code, Terminal, Sparkles, Send, FileCode } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const scrollSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  // Modern simulated code schema for the mock editor
  const codeString = `// React Frontend State & Effects
import React, { useState, useEffect } from 'react';

export default function Profile() {
  const [activeTab, setActiveTab] = useState("skills");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const devInfo = {
    name: "Suraj Kumar Chauhan",
    role: "Frontend Engineer & Developer",
    skills: ["React", "TypeScript", "Tailwind CSS"],
    lovesBuilding: true
  };

  return (
    <div className="profile-container fade-in">
      <h2>{devInfo.name}</h2>
      <p className="role">{devInfo.role}</p>
    </div>
  );
}`;

  // One pass over each line, so a later rule can never match inside an earlier rule's markup.
  const tokenPattern = /(".*?"|\b(?:import|export|default|function|const|let|return|from|useState|useEffect|React|devInfo|Profile|true|false)\b)/g;

  const colorFor = (token: string) => {
    if (token.startsWith('"')) return 'text-amber-200';
    if (/^(import|export|default|function|const|let|return|from)$/.test(token)) return 'text-pink-400';
    if (/^(useState|useEffect|React)$/.test(token)) return 'text-cyan-400';
    if (/^(devInfo|Profile)$/.test(token)) return 'text-emerald-400';
    return 'text-indigo-300';
  };

  const highlight = (line: string) => {
    if (line.trim().startsWith('//')) return <span className="text-slate-500">{line}</span>;
    // split() with a capture group puts the matched tokens at odd positions
    return line.split(tokenPattern).map((part, i) =>
      i % 2 === 1 ? <span key={i} className={colorFor(part)}>{part}</span> : part
    );
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-slate-50">
      {/* Subtle modern Grid Background */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-60" />
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 right-[10%] w-72 h-72 bg-indigo-200/40 rounded-full filter blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 left-[5%] w-80 h-80 bg-slate-200/50 rounded-full filter blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text content (7 columns on large desktop) */}
          <div id="hero-text-block" className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Status Batch */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-semibold tracking-wide uppercase"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-spin" />
              <span>{PERSONAL_INFO.statusBadge || 'Available for Summer Internships & Freelancing'}</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-slate-900 tracking-tight leading-none"
              >
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-800">{PERSONAL_INFO.name}</span>
              </motion.h1>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-xl sm:text-2xl font-semibold text-slate-700 font-display flex flex-wrap items-center gap-2"
              >
                <span>{PERSONAL_INFO.title}</span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <span className="text-sm font-mono bg-slate-200/60 px-2.5 py-1 rounded-md text-slate-600 border border-slate-300/40">
                  {PERSONAL_INFO.tagline}
                </span>
              </motion.h2>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-slate-600 max-w-2xl leading-relaxed font-normal"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            {/* Group Call to Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-3 w-full sm:w-auto"
            >
              <button
                onClick={() => scrollSection('projects')}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all w-full sm:w-auto cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenResume}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl border border-slate-300/80 shadow-xs hover:shadow-sm hover:-translate-y-0.5 transition-all w-full sm:w-auto cursor-pointer"
              >
                <FileCode className="w-4 h-4 text-slate-500" />
                <span>Interactive Resume</span>
              </button>

              <button
                onClick={() => scrollSection('contact')}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-sm rounded-xl border border-indigo-100 transition-all w-full sm:w-auto cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Contact Me</span>
              </button>
            </motion.div>
          </div>

          {/* Code Showcase Mockup (5 columns on large desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative w-full max-w-lg mx-auto"
          >
            {/* Main Window mockup frame */}
            <div className="relative rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden font-mono text-xs text-slate-300">
              
              {/* Window header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/70 border-b border-slate-800/80">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                </div>
                <div className="text-[10px] text-slate-500 tracking-wider flex items-center gap-1">
                  <Terminal className="w-3 h-3" />
                  <span>ProfileShowcase.tsx</span>
                </div>
                <span className="w-12" /> {/* alignment spacer */}
              </div>

              {/* Code Workspace contents */}
              <div className="p-5 overflow-auto max-h-[350px] leading-relaxed select-none">
                <pre className="text-slate-400">
                  <code className="text-slate-300">
                    {codeString.split('\n').map((line, idx) => (
                      <div key={idx} className="flex">
                        <span className="w-6 text-slate-600 text-right select-none pr-3 text-[10px] sm:text-xs">
                          {idx + 1}
                        </span>
                        <span className="whitespace-pre">{highlight(line)}</span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>

            {/* Quick Experience Badge */}
            <div className="absolute -bottom-6 -right-4 bg-white border border-slate-200 hover:border-indigo-200 rounded-xl p-4 shadow-lg max-w-[170px] space-y-1 transform hover:scale-105 transition-transform duration-300 hidden sm:block">
              <div className="flex items-center gap-1 text-indigo-600 font-bold font-display text-lg">
                <Code className="w-5 h-5 text-indigo-500" />
                <span>FRONTEND</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-normal">
                Modern React interfaces, state machines, slick interactions.
              </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
