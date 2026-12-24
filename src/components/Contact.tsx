import { useState, ChangeEvent, FormEvent } from 'react';
import { Mail, Phone, Github, Linkedin, Send, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { sendContactMessage } from '../api/contact';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSending, setIsSending] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');
    setFieldErrors({});

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in name, email, and message details.');
      return;
    }

    setIsSending(true);
    const result = await sendContactMessage(formData);
    setIsSending(false);

    if (result.success) {
      setSuccessMessage(result.message);
      setFormData(EMPTY_FORM);
    } else {
      setErrorMessage(result.message);
      setFieldErrors(result.errors);
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-full uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5 text-indigo-500" />
            <span>Connect Channel</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Initiate Contact
          </h2>
          <div className="h-1 w-12 bg-indigo-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Quick Info details cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-2">
              <h3 className="text-2xl font-display font-bold text-slate-900">Get in Touch</h3>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                Connect for full-stack developer roles, campus assistant projects, backend APIs, or responsive user interface structures.
              </p>
            </div>

            {/* Structured Accounts Lines */}
            <div className="space-y-4 pt-4">
              
              {/* Email */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-4 p-4 bg-white border border-slate-200/60 rounded-2xl hover:border-indigo-300 hover:shadow-xs transition-all group"
              >
                <div className="p-3 bg-red-50 text-red-600 group-hover:bg-red-100/70 border border-red-100/60 rounded-xl transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 uppercase">📧 EMAIL</span>
                  <p className="text-sm font-semibold text-slate-800 font-mono">{PERSONAL_INFO.email}</p>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center gap-4 p-4 bg-white border border-slate-200/60 rounded-2xl hover:border-indigo-300 hover:shadow-xs transition-all group"
              >
                <div className="p-3 bg-sky-50 text-sky-600 group-hover:bg-sky-100/70 border border-sky-100/60 rounded-xl transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 uppercase">📱 PHONE</span>
                  <p className="text-sm font-semibold text-slate-800 font-mono">{PERSONAL_INFO.phone}</p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center gap-4 p-4 bg-white border border-slate-200/60 rounded-2xl hover:border-indigo-300 hover:shadow-xs transition-all group"
              >
                <div className="p-3 bg-blue-50 text-blue-600 group-hover:bg-blue-100/70 border border-blue-100/60 rounded-xl transition-colors">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 uppercase">🔗 LINKEDIN</span>
                  <p className="text-sm font-semibold text-slate-800 font-mono truncate max-w-xs">{PERSONAL_INFO.linkedinUsername}</p>
                </div>
              </a>

              {/* Github */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center gap-4 p-4 bg-white border border-slate-200/60 rounded-2xl hover:border-indigo-300 hover:shadow-xs transition-all group"
              >
                <div className="p-3 bg-slate-100 text-slate-800 group-hover:bg-slate-200/60 border border-slate-200 rounded-xl transition-colors">
                  <Github className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold font-mono tracking-wider text-slate-400 uppercase">💻 GITHUB</span>
                  <p className="text-sm font-semibold text-slate-800 font-mono">github.com/{PERSONAL_INFO.githubUsername}</p>
                </div>
              </a>

            </div>
          </div>

          {/* Form + Local Storage Inbox Box (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white border border-slate-200/60 rounded-2xl p-6 sm:p-8 shadow-xs text-left space-y-6">
              <h3 className="font-display font-bold text-lg text-slate-900 border-b border-slate-100 pb-3">
                Send a Message
              </h3>

              {successMessage && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 flex items-center gap-2 text-sm font-semibold">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>{successMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-800 text-xs sm:text-sm font-semibold">
                  <p>{errorMessage}</p>
                  {Object.values(fieldErrors).map((err) => (
                    <p key={err}>• {err}</p>
                  ))}
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                {/* Honeypot: hidden from people, filled by bots */}
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold font-mono tracking-wider text-slate-400 uppercase">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      maxLength={100}
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Rachel Green"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-sm focus:outline-hidden transition-all text-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold font-mono tracking-wider text-slate-400 uppercase">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      maxLength={150}
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. rachel@work.co"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-sm focus:outline-hidden transition-all text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold font-mono tracking-wider text-slate-400 uppercase">Subject</label>
                  <input
                    type="text"
                    name="subject"
                      maxLength={150}
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Summer Internship Opportunity"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-sm focus:outline-hidden transition-all text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold font-mono tracking-wider text-slate-400 uppercase">Your Message</label>
                  <textarea
                    name="message"
                      maxLength={2000}
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Hi Suraj, loved your full-stack portfolio..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl text-sm focus:outline-hidden transition-all text-slate-800"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl transition-all shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
