import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Layers, Database, Code2, Cpu, Wrench, GitBranch, Brain, Lock } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', ...SKILL_CATEGORIES.map(c => c.category)];

  const getIconForCategory = (category: string) => {
    switch (category) {
      case 'Frontend':
        return Layers;
      case 'Backend':
        return Cpu;
      case 'Database':
        return Database;
      case 'Programming':
        return Code2;
      case 'Version Control & Collaboration':
        return GitBranch;
      case 'AI & Machine Learning':
        return Brain;
      case 'Authentication & Security':
        return Lock;
      default:
        return Wrench;
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-50 border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-full uppercase tracking-wider">
            <Settings className="w-3.5 h-3.5 text-indigo-500" />
            <span>Tech Stack Matrix</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Comprehensive Skills Base
          </h2>
          <div className="h-1 w-12 bg-indigo-600 mx-auto rounded-full" />
        </div>

        {/* Tab Controllers */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-slate-200/80 text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Categories Matrix Grid */}
        <div id="skills-matrix-wrap" className="space-y-10">
          {SKILL_CATEGORIES.map((categoryGroup) => {
            const isVisible = activeTab === 'All' || activeTab === categoryGroup.category;
            if (!isVisible) return null;

            const CategoryIcon = getIconForCategory(categoryGroup.category);

            return (
              <div
                key={categoryGroup.category}
                className="bg-white border border-slate-200/60 rounded-2xl p-6 sm:p-8 shadow-xs"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    <CategoryIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-slate-950">
                    {categoryGroup.category} Development
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categoryGroup.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between font-medium text-sm">
                        <span className="text-slate-700 font-mono text-xs font-semibold">{skill.name}</span>
                        <span className="text-slate-500 text-xs font-mono">{skill.level}% Proficiency</span>
                      </div>
                      
                      {/* Bar Container */}
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-indigo-600 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra tech stacks box */}
        <div className="mt-12 p-6 bg-indigo-50/50 border border-indigo-100 rounded-2xl text-center flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 text-left">
            <span className="text-2xl">⚡</span>
            <div>
              <p className="font-display font-bold text-slate-900 text-sm sm:text-base">Constantly Learning & Exploring</p>
              <p className="text-xs text-slate-500">Currently exploring: GraphQL, Next.js framework architectures, and custom API proxies.</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-white border border-indigo-100 text-indigo-700 text-xs font-mono font-bold rounded-lg shrink-0">
            ESNEXT / NODE 22 READY
          </span>
        </div>

      </div>
    </section>
  );
}
