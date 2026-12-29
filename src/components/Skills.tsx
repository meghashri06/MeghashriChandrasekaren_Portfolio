import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Globe, Terminal, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const categoryIcons: Record<string, typeof Code2> = {
  languages: Code2,
  web: Globe,
  'cs-core': Database,
  tools: Wrench,
};

const cardThemes: Record<
  string,
  {
    iconBox: string;
    spotlight: string;
    pillHover: string;
    dot: string;
  }
> = {
  violet: {
    iconBox: 'border-violet-400/45 bg-gradient-to-br from-violet-600/35 to-fuchsia-600/25 text-violet-100',
    spotlight: 'rgba(167, 139, 250, 0.2)',
    pillHover: 'hover:border-violet-400/55 hover:bg-violet-500/15',
    dot: 'text-violet-300',
  },
  blue: {
    iconBox: 'border-blue-400/45 bg-gradient-to-br from-blue-600/35 to-indigo-600/25 text-blue-100',
    spotlight: 'rgba(96, 165, 250, 0.2)',
    pillHover: 'hover:border-blue-400/55 hover:bg-blue-500/15',
    dot: 'text-blue-300',
  },
  cyan: {
    iconBox: 'border-cyan-400/45 bg-gradient-to-br from-cyan-600/35 to-blue-600/25 text-cyan-100',
    spotlight: 'rgba(34, 211, 238, 0.2)',
    pillHover: 'hover:border-cyan-400/55 hover:bg-cyan-500/15',
    dot: 'text-cyan-300',
  },
  emerald: {
    iconBox: 'border-emerald-400/45 bg-gradient-to-br from-emerald-600/35 to-teal-600/25 text-emerald-100',
    spotlight: 'rgba(52, 211, 153, 0.2)',
    pillHover: 'hover:border-emerald-400/55 hover:bg-emerald-500/15',
    dot: 'text-emerald-300',
  },
};

export function Skills() {
  const [activeCluster, setActiveCluster] = useState<string>('all');

  const visibleCategories =
    activeCluster === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeCluster);

  return (
    <section id="skills" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-80 w-80 rounded-full bg-cyan-500/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Technical Arsenal"
            title="Tools, languages & foundations I work with."
            accentWord="foundations"
            subtitle="Structured around core computer science fundamentals, programming languages, and modern development workflows."
          />

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter technical skills by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCluster === 'all'}
              onClick={() => setActiveCluster('all')}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                activeCluster === 'all'
                  ? 'border-cyan-400/60 bg-gradient-to-r from-violet-600/40 to-cyan-600/35 text-white shadow-lg shadow-indigo-950/40'
                  : 'border-white/10 bg-[#0d142c]/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
              }`}
            >
              All Areas
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCluster === cat.id}
                onClick={() => setActiveCluster(cat.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  activeCluster === cat.id
                    ? 'border-cyan-400/60 bg-gradient-to-r from-violet-600/40 to-cyan-600/35 text-white shadow-lg shadow-indigo-950/40'
                    : 'border-white/10 bg-[#0d142c]/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] ?? Terminal;
            const theme = cardThemes[category.accent] ?? cardThemes.violet;

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <SpotlightCard
                  className="h-full p-6 sm:p-7"
                  spotlightColor={theme.spotlight}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${theme.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300/80">{category.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.items.map((skill) => (
                      <div
                        key={skill.name}
                        className={`group flex items-center gap-2 rounded-xl border border-white/12 bg-[#080d22]/85 px-3.5 py-2.5 transition ${theme.pillHover}`}
                      >
                        <Cpu className={`h-3.5 w-3.5 transition-colors ${theme.dot}`} />
                        <span className="text-sm font-medium text-slate-100">
                          {skill.name}
                        </span>
                        {skill.context && (
                          <span className="hidden text-[11px] text-slate-400 sm:inline">
                            • {skill.context}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
