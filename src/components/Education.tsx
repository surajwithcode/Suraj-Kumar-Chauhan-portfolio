import { GraduationCap, Calendar, BookOpen, MapPin } from 'lucide-react';
import { EDUCATIONS } from '../data';

export default function Education() {
  return (
    <section id="education" className="py-24 bg-white border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-full uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
            <span>Academic Profile</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Education Credentials
          </h2>
          <div className="h-1 w-12 bg-indigo-600 mx-auto rounded-full" />
        </div>

        {/* Education Listing Cards */}
        <div id="education-milestones-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EDUCATIONS.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 bg-slate-50 border border-slate-200/60 hover:border-slate-300 rounded-2xl transition-all duration-200 flex flex-col justify-between space-y-6 text-left relative overflow-hidden group"
            >
              {/* Subtle giant back watermark */}
              <div className="absolute right-4 bottom-4 text-slate-200/40 opacity-40 select-none pointer-events-none group-hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-24 h-24" />
              </div>

              {/* Header block */}
              <div className="space-y-4 relative z-10">
                <div className="space-y-1">
                  <span className="flex items-center gap-1 text-xs font-semibold text-slate-400 font-mono tracking-wider uppercase">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" /> {edu.duration}
                  </span>
                  <h3 className="text-xl font-display font-bold text-slate-905">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 font-display">
                    {edu.institution}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>India</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {edu.details}
                </p>
              </div>

              {/* Status bar */}
              <div className="pt-4 border-t border-slate-200/50 flex items-center justify-between relative z-10">
                <span className="inline-flex items-center gap-1.5 text-xs text-indigo-700 font-semibold font-mono bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-md">
                  <BookOpen className="w-3.5 h-3.5" />
                  {idx === 0 ? 'Completed Graduation' : 'Completed Secondary'}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
