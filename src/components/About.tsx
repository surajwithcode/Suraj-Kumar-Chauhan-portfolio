import { motion } from 'motion/react';
import { User, Sparkles, GraduationCap, Layout, Cpu, Database } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import profilePic from '../assets/images/suraj.jpg';

export default function About() {
  const pillars = [
    {
      icon: Layout,
      title: 'Frontend Engineering',
      desc: 'Crafting responsive single-page applications using React.js and Angular, styled elegantly with Tailwind CSS for high usability and speed.',
      color: 'text-sky-500 bg-sky-50 border-sky-100',
    },
    {
      icon: Cpu,
      title: 'Web APIs & Backend',
      desc: 'Building scalable, secure RESTful services and APIs using ASP.NET Core with C# as well as Node.js / Express.',
      color: 'text-emerald-500 bg-emerald-50 border-emerald-100',
    },
    {
      icon: Database,
      title: 'Databases & Storage',
      desc: 'Modeling robust SQL datastores like MS SQL Server and postgreSQL, alongside non-relational document trees with MongoDB.',
      color: 'text-indigo-500 bg-indigo-50 border-indigo-100',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white border-y border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-full uppercase tracking-wider">
            <User className="w-3.5 h-3.5 text-indigo-500" />
            <span>Identity Workspace</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            About Suraj Kumar Chauhan
          </h2>
          <div className="h-1 w-12 bg-indigo-600 mx-auto rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Profile Card left column (4 columns) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="relative group overflow-hidden rounded-2xl border border-slate-200/80 shadow-md bg-slate-50 p-3 flex flex-col items-center">
              <div className="relative w-full aspect-5/6 overflow-hidden rounded-xl">
                <img
                  src={profilePic}
                  alt="Suraj Kumar Chauhan"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 rounded-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
              </div>
              <div className="w-full pt-4 pb-2 text-center">
                <h4 className="font-display font-bold text-slate-900 text-base">
                  {PERSONAL_INFO.name}
                </h4>
                <p className="text-xs font-mono font-medium text-slate-500 mt-1">
                  {PERSONAL_INFO.title}
                </p>
                <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-mono text-emerald-600 font-semibold bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span>Available for Hires</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details & pillars right column (8 columns) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-semibold text-slate-900">
                {PERSONAL_INFO.title}
              </h3>

              <p className="text-slate-600 leading-relaxed text-base whitespace-pre-line">
                {PERSONAL_INFO.aboutMe}
              </p>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-slate-400 font-mono tracking-wider uppercase inline-flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" /> Origin
                  </span>
                  <p className="text-sm font-medium text-slate-800">BBDU B.Sc (Hons) CS Graduate</p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-slate-400 font-mono tracking-wider uppercase inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Graduation Key
                  </span>
                  <p className="text-sm font-medium text-slate-800">Batch of 2025</p>
                </div>
              </div>
            </div>

            {/* Core Pillars */}
            <div id="about-pillars" className="space-y-4 pt-4 border-t border-slate-100">
              <h4 className="text-sm font-mono tracking-wider text-slate-400 font-semibold uppercase">
                Core Technical Paradigms
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {pillars.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={idx}
                      className="p-5 bg-slate-50 hover:bg-slate-100/70 border border-slate-200/60 hover:border-slate-300 rounded-xl transition-all duration-200 flex flex-col gap-3 text-left"
                    >
                      <div className={`p-2.5 rounded-lg border h-fit w-fit ${pillar.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="font-display font-bold text-slate-900 text-sm">
                          {pillar.title}
                        </h5>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
