import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileText,
  Mail,
  MapPin,
  Github,
  Linkedin,
  Clock,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

function getISTTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: PERSONAL_INFO.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

export default function Hero({ onOpenResume }) {
  const [localTime, setLocalTime] = useState(getISTTime);

  useEffect(() => {
    const timer = setInterval(() => setLocalTime(getISTTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="top" className="pt-12 pb-14 sm:pt-20 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          {/* Identity */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-slate-600 dark:text-zinc-400"
          >
            <span className="font-semibold text-slate-900 dark:text-zinc-100">
              {PERSONAL_INFO.fullName}
            </span>
            <span aria-hidden="true">/</span>
            <span>{PERSONAL_INFO.role}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:leading-[1.12] dark:text-zinc-50"
          >
            {PERSONAL_INFO.headline}
          </motion.h1>

          {/* Location, Live IST Time & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-zinc-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-slate-400 dark:text-zinc-500" />
              {PERSONAL_INFO.location}
            </span>
            {localTime && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-zinc-400">
                <Clock className="h-3.5 w-3.5" />
                {localTime} IST
              </span>
            )}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
            >
              <FileText className="h-4 w-4" />
              Resume
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-zinc-300 dark:hover:bg-zinc-800/80"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* About Section */}
        <motion.div
          id="about"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="surface-card mt-14 p-6 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-3 lg:items-start">
            <div className="lg:col-span-2">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                About
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-zinc-300">
                {PERSONAL_INFO.about}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {PERSONAL_INFO.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-slate-200 bg-stone-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                    {item.label}
                  </p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-slate-900 dark:text-zinc-100">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
