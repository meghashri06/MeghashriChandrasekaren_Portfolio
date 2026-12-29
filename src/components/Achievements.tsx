import { motion } from 'framer-motion';
import { Award, Medal, Sparkles, Trophy } from 'lucide-react';
import { achievements } from '../data/achievements';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function Achievements() {
  return (
    <section id="achievements" className="section-glass-band relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-violet-600/18 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Highlights"
          title="Milestones & Achievements"
          accentWord="Achievements"
          subtitle="National hackathons, startup summits, academic medals, and technical competition recognitions."
        />

        {/* Bento Tiered Achievement Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {achievements.map((item, idx) => {
            const isNational = item.tier === 'national';
            const isMedal = item.tier === 'medal';
            const colSpanClass = isNational ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={colSpanClass}
              >
                <SpotlightCard
                  className={`h-full p-6 ${isNational ? 'holo-rim' : ''}`}
                  spotlightColor={
                    isNational
                      ? 'rgba(167, 139, 250, 0.24)'
                      : isMedal
                        ? 'rgba(34, 211, 238, 0.2)'
                        : 'rgba(251, 191, 36, 0.18)'
                  }
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                            isNational
                              ? 'border-violet-400/45 bg-violet-500/20 text-violet-200'
                              : isMedal
                                ? 'border-cyan-400/40 bg-cyan-500/20 text-cyan-200'
                                : 'border-amber-400/40 bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {isNational ? (
                            <Sparkles className="h-5 w-5" />
                          ) : isMedal ? (
                            <Medal className="h-5 w-5" />
                          ) : (
                            <Trophy className="h-5 w-5" />
                          )}
                        </div>

                        <span className="rounded-full border border-white/15 bg-[#080d22]/85 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                          {item.year}
                        </span>
                      </div>

                      <p
                        className={`mt-5 font-display text-2xl font-bold tracking-tight ${
                          isNational
                            ? 'text-gradient-accent'
                            : isMedal
                              ? 'text-cyan-200'
                              : 'text-gradient-warm'
                        }`}
                      >
                        {item.highlight}
                      </p>

                      <h3 className="mt-1.5 text-base font-semibold text-white">
                        {item.title}
                      </h3>
                    </div>

                    {item.context && (
                      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-300">
                        <Award className="h-3.5 w-3.5 text-cyan-400" />
                        <span>{item.context}</span>
                      </p>
                    )}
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
