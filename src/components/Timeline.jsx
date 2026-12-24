import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
];

function TimelineGroup({ title, icon: Icon, items }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <Icon className="h-4 w-4" />
        </div>
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-zinc-100">
          {title}
        </h3>
      </div>

      <div className="relative space-y-4 border-l border-slate-200 pl-6 dark:border-zinc-800">
        {items.map((item, idx) => (
          <motion.div
            key={`${item.title}-${idx}`}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="surface-card relative p-5"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 border-stone-50 bg-blue-600 dark:border-zinc-950 dark:bg-blue-500"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-base font-bold text-slate-900 dark:text-zinc-100">
                {item.title}
              </h4>
              <span className="rounded-md bg-stone-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
                {item.period}
              </span>
            </div>
            <p className="mt-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
              {item.organization}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function Timeline() {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <section id="timeline" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              History
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-50">
              Experience, Education &amp; Certifications
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Timeline filter"
            className="inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-10">
          {(activeTab === 'all' || activeTab === 'experience') && (
            <TimelineGroup
              title="Experience"
              icon={Briefcase}
              items={TIMELINE.experience}
            />
          )}

          {(activeTab === 'all' || activeTab === 'education') && (
            <TimelineGroup
              title="Education"
              icon={GraduationCap}
              items={TIMELINE.education}
            />
          )}

          {(activeTab === 'all' || activeTab === 'certifications') && (
            <TimelineGroup
              title="Certifications"
              icon={Award}
              items={TIMELINE.certifications}
            />
          )}
        </div>
      </div>
    </section>
  );
}
