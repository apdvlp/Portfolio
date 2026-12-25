import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer } from 'lucide-react';
import { PERSONAL_INFO, TECH_STACK, PROJECTS, TIMELINE } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKeyDown);
    const handleDownloadPdf = async () => {
    const pdfUrl = '/Aman_Krishnachandra_Pal_Resume.pdf';
    try {
      const response = await fetch(pdfUrl);
      if (!response.ok) throw new Error('PDF fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Aman_Krishnachandra_Pal_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      window.open(pdfUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleDownloadPdf = async () => {
    const pdfUrl = '/Aman_Krishnachandra_Pal_Resume.pdf';
    try {
      const response = await fetch(pdfUrl);
      if (!response.ok) throw new Error('PDF fetch failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Aman_Krishnachandra_Pal_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      window.open(pdfUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="surface-card flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden"
          >
            {/* Header Bar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-zinc-800">
              <h2
                id="resume-modal-title"
                className="font-display text-base font-bold text-slate-900 dark:text-zinc-100"
              >
                Resume — {PERSONAL_INFO.fullName}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:text-slate-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div className="overflow-y-auto p-6 text-sm text-slate-800 sm:p-8 dark:text-zinc-200">
              <div className="border-b border-slate-200 pb-4 dark:border-zinc-800">
                <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
                  {PERSONAL_INFO.fullName}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-blue-600 dark:text-blue-400">
                  {PERSONAL_INFO.role}
                </p>
                <p className="mt-2 font-mono text-xs text-slate-600 dark:text-zinc-400">
                  {PERSONAL_INFO.location} · {PERSONAL_INFO.email} · {PERSONAL_INFO.phone}
                </p>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Summary
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                    {PERSONAL_INFO.about}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Technical Skills
                  </h4>
                  <div className="mt-2 space-y-1.5 text-xs">
                    {TECH_STACK.map((group) => (
                      <p key={group.category}>
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">
                          {group.category}:{' '}
                        </span>
                        <span className="text-slate-700 dark:text-zinc-300">
                          {group.items.join(', ')}
                        </span>
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Projects
                  </h4>
                  <div className="mt-2 space-y-3">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-xs font-bold text-slate-900 dark:text-zinc-100">
                            {proj.title}
                          </p>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                            {proj.tech.join(' · ')}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-700 dark:text-zinc-300">
                          {proj.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                      Experience
                    </h4>
                    <div className="mt-2 space-y-2.5 text-xs">
                      {TIMELINE.experience.map((exp) => (
                        <div key={exp.title}>
                          <p className="font-semibold text-slate-900 dark:text-zinc-100">
                            {exp.title}
                          </p>
                          <p className="text-slate-500 dark:text-zinc-400">
                            {exp.organization} ({exp.period})
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                      Education
                    </h4>
                    <div className="mt-2 space-y-2.5 text-xs">
                      {TIMELINE.education.map((edu) => (
                        <div key={edu.title}>
                          <p className="font-semibold text-slate-900 dark:text-zinc-100">
                            {edu.title}
                          </p>
                          <p className="text-slate-500 dark:text-zinc-400">
                            {edu.organization} ({edu.period})
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
