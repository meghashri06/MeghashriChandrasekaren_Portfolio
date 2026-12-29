import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { experienceItems } from '../data/experience';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-10 h-80 w-80 rounded-full bg-violet-600/16 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & My Journey"
          title="Learning, building & leading in communities."
          accentWord="leading"
          subtitle="Current community leadership and web development experience in reverse chronological order."
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[2px] bg-gradient-to-b from-violet-400 via-cyan-400 to-blue-500/20 md:left-7"
          />

          <div className="space-y-8">
            {experienceItems.map((item, idx) => {
              const isFeatured = Boolean(item.featured);
              const isActive = item.status === 'Currently Active';

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative pl-12 md:pl-20"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute top-6 left-4 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border md:left-7 ${
                      isFeatured
                        ? 'border-cyan-300 bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-lg shadow-cyan-500/40'
                        : 'border-cyan-400/50 bg-[#0d1530] text-cyan-300 shadow-md shadow-blue-950/50'
                    }`}
                  >
                    {isFeatured ? (
                      <Sparkles className="h-4 w-4" />
                    ) : (
                      <Briefcase className="h-3.5 w-3.5" />
                    )}
                  </div>

                  <SpotlightCard
                    className={`p-6 sm:p-8 ${isFeatured ? 'holo-rim' : ''}`}
                    spotlightColor={
                      isFeatured
                        ? 'rgba(167, 139, 250, 0.22)'
                        : 'rgba(56, 189, 248, 0.16)'
                    }
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-1 font-mono text-xs font-semibold text-cyan-200">
                            <Calendar className="h-3 w-3 text-cyan-300" />
                            {item.duration}
                          </span>

                          {isActive ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                              <span className="relative flex h-2 w-2" aria-hidden="true">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                              </span>
                              {item.status}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-200">
                              <CheckCircle2 className="h-3 w-3 text-blue-300" />
                              {item.status}
                            </span>
                          )}

                          {isFeatured && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/45 bg-gradient-to-r from-violet-500/25 to-fuchsia-500/20 px-3 py-1 text-xs font-semibold text-violet-100">
                              <Award className="h-3 w-3 text-amber-300" />
                              Community Leadership
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-cyan-300">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/12 bg-[#080d22]/85 px-3 py-1 text-xs font-medium text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
