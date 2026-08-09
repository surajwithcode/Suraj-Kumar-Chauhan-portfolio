import { useState } from 'react';
import { motion } from 'motion/react';
import { X, Printer, Mail, Phone, Github, Linkedin, MapPin, Award, CheckSquare, Download } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES, EXPERIENCES, EDUCATIONS } from '../data';

interface ResumeModalProps {
  onClose: () => void;
}

export default function ResumeModal({ onClose }: ResumeModalProps) {
  const [resumeFocus, setResumeFocus] = useState<'All' | 'Full-Stack' | 'Frontend'>('All');

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      
      {/* Dark tint backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs print:hidden"
      />

      {/* Main Panel wrapper */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden relative z-10 print:static print:border-none print:shadow-none print:w-full print:max-w-none flex flex-col max-h-[92vh] print:max-h-none"
      >
        
        {/* CV Controllers Toolbar */}
        <div className="px-6 py-4 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-2">
            <span className="p-1 px-1.5 bg-indigo-50 border border-indigo-100 rounded-md text-indigo-700 text-xs font-mono font-bold">
              PDF/A4 MATCHED
            </span>
            <span className="text-sm font-semibold text-slate-700 font-display hidden sm:inline">
              Suraj Kumar Chauhan CV
            </span>
          </div>

          {/* Focus Toggle */}
          <div className="flex items-center bg-white p-1 rounded-lg border border-slate-200 text-xs">
            <span className="px-2 text-slate-400 font-medium font-mono">Focus:</span>
            {(['All', 'Full-Stack', 'Frontend'] as const).map((focus) => (
              <button
                key={focus}
                onClick={() => setResumeFocus(focus)}
                className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                  resumeFocus === focus
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {focus}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={triggerPrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Outer body wrapper scroll lock */}
        <div className="p-6 sm:p-10 md:p-12 overflow-y-auto print:overflow-visible flex-1 bg-white print:p-0">
          
          {/* Resume layout starts */}
          <div id="resume-printable-area" className="max-w-3xl mx-auto space-y-8 text-left bg-white text-slate-800 font-sans print:px-0">
            
            {/* CV Header details */}
            <div className="border-b-2 border-slate-900 pb-5 flex flex-col md:flex-row justify-between items-start gap-4">
              <div className="space-y-1">
                <h1 className="text-3xl font-display font-extrabold text-slate-950 tracking-tight uppercase">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-md font-semibold font-display text-indigo-700 uppercase tracking-wider">
                  {PERSONAL_INFO.title} | CSE Graduate (Grad. 2026)
                </p>
                <p className="text-xs text-slate-500 max-w-lg leading-relaxed pt-1">
                  Future-ready software developer passionate about building scalable web applications, solving real-world problems, and learning new technologies.
                </p>
              </div>

              {/* Dynamic Metadata bar */}
              <div className="space-y-1.5 text-xs text-slate-600 font-mono">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline hover:text-indigo-600">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:underline hover:text-indigo-600">
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-slate-400 shrink-0" />
                  <a href={PERSONAL_INFO.github} target="_blank" className="hover:underline hover:text-indigo-600">
                    github.com/{PERSONAL_INFO.githubUsername}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-slate-400 shrink-0" />
                  <a href={PERSONAL_INFO.linkedin} target="_blank" className="hover:underline hover:text-indigo-600">
                    linkedin.com/in/{PERSONAL_INFO.linkedinUsername}
                  </a>
                </div>
              </div>
            </div>

            {/* Core Section: Education */}
            <div className="space-y-3">
              <h2 className="text-sm font-mono tracking-widest font-bold text-slate-900 uppercase border-b border-slate-300 pb-1 flex items-center justify-between">
                <span>Education Path</span>
                <span className="text-[10px] font-medium text-slate-400 font-mono tracking-normal capitalize">Credential verification lock active</span>
              </h2>
              <div className="space-y-3">
                {EDUCATIONS.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-start text-xs sm:text-sm">
                    <div>
                      <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                      <p className="text-slate-600 font-medium">{edu.institution}</p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-sm h-fit">
                      {edu.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Section: Internships */}
            <div className="space-y-4">
              <h2 className="text-sm font-mono tracking-widest font-bold text-slate-900 uppercase border-b border-slate-300 pb-1">
                Professional Trajectory & Experience
              </h2>
              <div className="space-y-4">
                {EXPERIENCES.map((exp, idx) => {
                  // Filtering focus
                  if (resumeFocus === 'Full-Stack' && exp.role.includes('Frontend')) {
                    // Dim or hide or label? Let's highlight or highlight-border on appropriate instead of hiding!
                  }
                  
                  const isHighlighted = 
                    resumeFocus === 'All' ||
                    (resumeFocus === 'Full-Stack' && (exp.role.includes('Full-Stack') || exp.role.includes('MERN') || exp.role.includes('Trainee'))) ||
                    (resumeFocus === 'Frontend' && exp.role.includes('Frontend'));

                  return (
                    <div 
                      key={idx} 
                      className={`space-y-1.5 transition-all duration-300 ${
                        isHighlighted 
                          ? 'opacity-100 border-l-2 border-indigo-600 pl-3' 
                          : 'opacity-40 pl-3 border-l border-slate-200'
                      }`}
                    >
                      <div className="flex justify-between items-start text-xs sm:text-sm">
                        <div>
                          <h3 className="font-bold text-slate-950">{exp.role}</h3>
                          <p className="text-indigo-700 font-semibold text-xs">{exp.company}</p>
                        </div>
                        <span className="text-xs font-mono font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-sm">
                          {exp.duration}
                        </span>
                      </div>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 leading-normal">
                        {exp.achievements.map((ach, idx) => (
                          <li key={idx}>{ach}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Core Section: Projects */}
            <div className="space-y-3">
              <h2 className="text-sm font-mono tracking-widest font-bold text-slate-900 uppercase border-b border-slate-300 pb-1">
                Academic & Portfolio Products
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PROJECTS.map((project, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-lg p-3 text-xs flex flex-col justify-between space-y-2">
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-950 inline-flex items-center gap-1">
                        <span>{project.title}</span>
                      </h4>
                      <p className="text-slate-500 leading-normal font-normal">
                        {project.description}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-indigo-700 font-bold bg-indigo-50 border border-indigo-100/60 px-1.5 py-0.5 rounded-sm h-fit w-fit truncate">
                        {project.tech.slice(0, 3).join(', ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Section: Detailed Skill matrices */}
            <div className="space-y-3">
              <h2 className="text-sm font-mono tracking-widest font-bold text-slate-900 uppercase border-b border-slate-300 pb-1">
                Technical Stack Index
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs font-mono">
                {SKILL_CATEGORIES.map((categoryGroup) => (
                  <div key={categoryGroup.category} className="space-y-1">
                    <h4 className="font-bold text-indigo-700 uppercase outline-hidden text-[11px] border-b border-slate-100 pb-0.5">
                      {categoryGroup.category}
                    </h4>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-normal">
                      {categoryGroup.skills.map(s => s.name).join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Footer info print guide */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 text-xs text-slate-400 text-center select-none font-mono flex items-center justify-between print:hidden">
          <span>Printed copies render perfectly without this navigation toolbar.</span>
          <span>© 2026 Suraj Kumar Chauhan</span>
        </div>

      </motion.div>
    </div>
  );
}
