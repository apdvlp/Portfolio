import { useState } from 'react';
import { motion } from 'framer-motion';
import { Server, Layout, Cloud, ShieldCheck, Search, X } from 'lucide-react';
import { TECH_STACK } from '../data/portfolioData';

const ICON_MAP = {
  server: Server,
  layout: Layout,
  cloud: Cloud,
  shield: ShieldCheck,
};

export default function TechStack() {
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLowerCase();

  return (
    <section id="skills" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Skills
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-50">
              Tech Stack
            </h2>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. FastAPI, GCP)..."
              aria-label="Filter tech stack skills"
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear skill filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {TECH_STACK.map((group, idx) => {
            const Icon = ICON_MAP[group.iconKey] || Server;
            const visibleItems = normalizedQuery
              ? group.items.filter((item) => item.toLowerCase().includes(normalizedQuery))
              : group.items;

            if (normalizedQuery && visibleItems.length === 0) return null;

            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="surface-card p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-stone-50 text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-zinc-100">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {visibleItems.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-stone-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
