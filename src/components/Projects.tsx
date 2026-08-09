import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2, ArrowUpRight, Github, Sparkles, X, Terminal, Monitor, Eye } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ['All', 'Full Stack', 'Frontend', 'AI / NLP'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-slate-50 border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-full uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5 text-indigo-500" />
            <span>Product Showcase</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Selected Repositories & Creations
          </h2>
          <div className="h-1 w-12 bg-indigo-600 mx-auto rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                  : 'bg-white border-slate-200/85 text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden hover:border-slate-300 shadow-xs hover:shadow-md transition-all flex flex-col group text-left"
              >
                
                {/* Project Image Banner */}
                <div className="h-48 bg-slate-100 border-b border-slate-200/50 relative overflow-hidden select-none group/img">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] flex items-center justify-center">
                      <Terminal className="w-16 h-16 text-slate-200/50 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  )}

                  {/* Absolute gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-slate-950/20" />
                  
                  {/* Floating Tech Badges */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2 py-1 bg-slate-900/90 text-white text-[10px] font-mono rounded-md border border-slate-850">
                      {project.category}
                    </span>
                  </div>

                  {/* Aesthetic mock layout icon based on project */}
                  <div className="absolute inset-x-3 bottom-3 bg-white/90 backdrop-blur-md border border-white/40 shadow-xs rounded-lg p-2.5 flex items-center gap-2 z-10">
                    <div className="p-1 px-1.5 bg-indigo-50 text-indigo-600 border border-indigo-100 rounded-md font-mono text-[9px] font-bold">
                      {project.tech[0] || 'Vite'}
                    </div>
                    <span className="text-[10px] font-mono font-medium text-slate-700 truncate">
                      {project.title.toLowerCase().replace(/ /g, '_')}_mockup.io
                    </span>
                  </div>
                </div>

                {/* Info block */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    {/* Technologies Tag Wrap */}
                    <div className="flex flex-wrap gap-1">
                      {project.tech.slice(0, 3).map((t) => (
                        <span key={t} className="px-2 py-0.5 bg-slate-100 text-slate-600 font-mono text-[10px] rounded-md font-semibold">
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 3 && (
                        <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 font-mono text-[10px] rounded-md font-bold">
                          +{project.tech.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Actions links line */}
                    <div className="pt-2 border-t border-slate-100">
                      <button
                        onClick={() => setActiveProject(project)}
                        className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 py-2 hover:bg-indigo-50/40 rounded-lg transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect Architecture</span>
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic Architectural Inspect Modal */}
        <AnimatePresence>
          {activeProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Backing dark overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
              />

              {/* Main Modal panel container */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden relative z-10 text-left max-h-[90vh] flex flex-col"
              >
                {/* Header line status */}
                <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-200/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-pulse" />
                    <span className="font-mono text-xs font-bold text-slate-500 tracking-wide uppercase">
                      Inspect Mode: {activeProject.category}
                    </span>
                  </div>
                  <button
                    onClick={() => setActiveProject(null)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Content body Scrollable */}
                <div className="p-6 md:p-8 overflow-y-auto space-y-6">
                  
                  {/* Project Image Banner inside Modal */}
                  {activeProject.image && (
                    <div className="w-full h-56 md:h-64 rounded-xl overflow-hidden border border-slate-200 select-none">
                      <img
                        src={activeProject.image}
                        alt={activeProject.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  
                  {/* Title */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-extrabold text-slate-900">
                      {activeProject.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.map((t) => (
                        <span key={t} className="px-2.5 py-0.5 bg-indigo-50 border border-indigo-100 font-mono text-[10px] text-indigo-700 font-bold rounded-md">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Real overview description */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                      Detailed Architectural Analysis
                    </h4>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                      {activeProject.longDescription || activeProject.description}
                    </p>
                  </div>

                  {/* Feature Lists */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                      Core Functional Accomplishments
                    </h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {activeProject.features.map((feature, i) => (
                        <li key={i} className="flex gap-2.5 text-xs sm:text-sm text-slate-600">
                          <span className="text-[11px] font-mono text-indigo-600 font-bold bg-indigo-50 border border-indigo-100 h-5 w-5 rounded-full flex items-center justify-center shrink-0">
                            {i + 1}
                          </span>
                          <span className="pt-0.5 leading-normal">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* No project codebase links displayed */}

                </div>
              </motion.div>

            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
