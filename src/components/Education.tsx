import { motion } from 'framer-motion';
import { Award, BookOpenCheck, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { personalInfo } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function Education() {
  return (
    <section id="education" className="section-glass-band relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-blue-600/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education & Foundations"
          accentWord="Foundations"
          subtitle="Academic journey building strong computer science and engineering fundamentals."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Primary Degree Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              className="holo-rim h-full p-6 sm:p-8"
              spotlightColor="rgba(56, 189, 248, 0.22)"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-blue-500/30 to-cyan-500/25 text-cyan-200">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                      Undergraduate Degree
                    </span>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {personalInfo.education.degree}
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-blue-200">
                  <Calendar className="h-3.5 w-3.5" />
                  {personalInfo.education.period}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-200">
                <span className="font-semibold text-white">
                  {personalInfo.education.institution}
                </span>
                <span className="text-slate-500">•</span>
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                  Karur, Tamil Nadu
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <div className="rounded-xl border border-violet-400/40 bg-gradient-to-r from-violet-600/30 to-blue-600/25 px-5 py-3">
                  <p className="text-[11px] font-semibold tracking-wider text-violet-200 uppercase">
                    Current CGPA
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-bold text-white">
                    {personalInfo.education.cgpa}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#080d22]/80 px-4 py-3 text-xs leading-relaxed text-slate-300">
                  Coursework spanning Data Structures &amp; Algorithms, DBMS, OOP, Computer Networks, and Software Development.
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* School Academic Milestones */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {personalInfo.education.schoolScores.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.4, delay: (idx + 1) * 0.08 }}
              >
                <SpotlightCard
                  className="h-full p-6"
                  spotlightColor={
                    idx === 0
                      ? 'rgba(34, 211, 238, 0.2)'
                      : 'rgba(167, 139, 250, 0.2)'
                  }
                >
                  <div className="flex h-full items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                          idx === 0
                            ? 'border-cyan-400/40 bg-cyan-500/20 text-cyan-200'
                            : 'border-violet-400/40 bg-violet-500/20 text-violet-200'
                        }`}
                      >
                        {idx === 0 ? (
                          <Award className="h-5 w-5" />
                        ) : (
                          <BookOpenCheck className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                          School Milestone
                        </p>
                        <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                          {item.label}
                        </h3>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-display text-2xl font-bold text-gradient-accent">
                        {item.score}
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
