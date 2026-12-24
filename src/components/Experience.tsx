import { Briefcase, Calendar, MapPin, CheckCircle, Trophy, Award, Sparkles } from 'lucide-react';
import { EXPERIENCES, ACTIVITIES_ACHIEVEMENTS } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-full uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5 text-indigo-500" />
            <span>Employment & Accomplishments</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Work Experience & Activities
          </h2>
          <div className="h-1 w-12 bg-indigo-600 mx-auto rounded-full" />
        </div>

        {/* Experience & Activities Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Chronological Timeline of Experiences (col-span-8) */}
          <div className="lg:col-span-8 space-y-8">
            <h3 className="text-lg font-mono tracking-wider text-slate-400 font-semibold uppercase flex items-center gap-2 mb-6">
              <Briefcase className="w-4 h-4 text-indigo-500" />
              <span>Professional Trajectory</span>
            </h3>

            <div id="experience-trajectory-timeline" className="relative pl-6 sm:pl-8 border-l border-slate-200 space-y-12">
              {EXPERIENCES.map((exp, index) => (
                <div key={index} className="relative group text-left">
                  
                  {/* Chrono timeline bead/node */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 bg-white border-2 border-indigo-600 rounded-full flex items-center justify-center shadow-xs group-hover:bg-indigo-600 group-hover:border-indigo-600 transition-colors duration-200">
                    <div className="w-2 h-2 bg-indigo-600 group-hover:bg-white rounded-full" />
                  </div>

                  {/* Header Box */}
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="text-xl font-display font-bold text-slate-950 group-hover:text-indigo-600 transition-colors">
                          {exp.role}
                        </h4>
                        <p className="text-base font-semibold text-slate-700 font-display">
                          {exp.company}
                        </p>
                      </div>
                      
                      {/* Event Metadata (Duration / Place) */}
                      <div className="flex flex-row sm:flex-col items-start gap-3 sm:gap-1 text-xs text-slate-500 font-mono">
                        <span className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-semibold shrink-0">
                          <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                          {exp.duration}
                        </span>
                        <span className="flex items-center gap-1.5 px-1 py-1 shrink-0">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Achievements List */}
                    <ul className="space-y-3 pl-1">
                      {exp.achievements.map((ach, idx) => (
                        <li key={idx} className="flex gap-3 text-sm text-slate-600 leading-relaxed font-normal">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Badge List */}
                    <div className="pt-2 flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-mono font-bold text-slate-400 mr-1 select-none">STACK:</span>
                      {exp.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="px-2.5 py-1 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-md text-xs font-mono text-slate-600 font-medium"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Activities & Achievements (col-span-4) */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <h3 className="text-lg font-mono tracking-wider text-slate-400 font-semibold uppercase flex items-center gap-2 mb-6">
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>Growth & Leadership</span>
            </h3>

            <div className="p-6 bg-slate-50 border border-slate-200/70 rounded-2xl relative overflow-hidden group">
              {/* Subtle visual brand element */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-full pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-amber-50 border border-amber-100 rounded-xl text-amber-500">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-lg">
                    Activities & Achievements
                  </h4>
                  <p className="text-[11px] font-mono text-slate-400">
                    Beyond code repositories
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {ACTIVITIES_ACHIEVEMENTS.map((act, idx) => (
                  <div key={idx} className="flex gap-3 text-sm text-slate-600 leading-relaxed group/item">
                    <div className="flex-none mt-1">
                      <Sparkles className="w-4 h-4 text-amber-500 group-hover/item:scale-110 transition-transform" />
                    </div>
                    <span className="group-hover/item:text-slate-900 transition-colors text-left font-medium">
                      {act}
                    </span>
                  </div>
                ))}
              </div>

              {/* Decorative block */}
              <div className="mt-8 pt-5 border-t border-slate-200/50 flex justify-between items-center text-xs font-mono text-slate-400">
                <span>Active Learner</span>
                <span>B.Sc CS 2025</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
