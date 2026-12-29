import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  Flame,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Puzzle,
  Rocket,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import { personalInfo } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const personalityTraits = [
  {
    label: 'Ambitious',
    icon: Rocket,
    classes:
      'border-violet-400/35 bg-violet-500/12 text-violet-100 hover:border-violet-300/70 hover:bg-violet-500/25 hover:shadow-violet-500/25',
    iconColor: 'text-violet-300',
  },
  {
    label: 'Creative',
    icon: Sparkles,
    classes:
      'border-fuchsia-400/35 bg-fuchsia-500/12 text-fuchsia-100 hover:border-fuchsia-300/70 hover:bg-fuchsia-500/25 hover:shadow-fuchsia-500/25',
    iconColor: 'text-fuchsia-300',
  },
  {
    label: 'Innovative',
    icon: Lightbulb,
    classes:
      'border-cyan-400/35 bg-cyan-500/12 text-cyan-100 hover:border-cyan-300/70 hover:bg-cyan-500/25 hover:shadow-cyan-500/25',
    iconColor: 'text-cyan-300',
  },
  {
    label: 'Curious',
    icon: Search,
    classes:
      'border-blue-400/35 bg-blue-500/12 text-blue-100 hover:border-blue-300/70 hover:bg-blue-500/25 hover:shadow-blue-500/25',
    iconColor: 'text-blue-300',
  },
  {
    label: 'Self-driven',
    icon: Flame,
    classes:
      'border-amber-400/35 bg-amber-500/12 text-amber-100 hover:border-amber-300/70 hover:bg-amber-500/25 hover:shadow-amber-500/25',
    iconColor: 'text-amber-300',
  },
  {
    label: 'Problem Solver',
    icon: Puzzle,
    classes:
      'border-emerald-400/35 bg-emerald-500/12 text-emerald-100 hover:border-emerald-300/70 hover:bg-emerald-500/25 hover:shadow-emerald-500/25',
    iconColor: 'text-emerald-300',
  },
];

export function About() {
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = photoRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setPhotoLoaded(true);
    }
  }, []);

  return (
    <section id="about" className="section-glass-band relative overflow-hidden py-20 sm:py-28">
      {/* Subtle Violet & Cyan Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-violet-600/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-cyan-500/16 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="More than just code."
          accentWord="just code."
          subtitle={personalInfo.altTagline}
        />

        {/* Balanced Holographic Bento Layout */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="min-w-0 lg:col-span-5"
          >
            <SpotlightCard
              className="holo-rim h-full p-5 sm:p-6"
              spotlightColor="rgba(167, 139, 250, 0.22)"
            >
              <div className="flex h-full flex-col justify-between gap-4">
                {/* Portrait Frame Preserving Natural Vertical Ratio & Full Face */}
                <div className="mx-auto w-full max-w-[23rem] lg:max-w-none">
                  <div className="relative rounded-2xl bg-gradient-to-br from-violet-500/50 via-blue-500/35 to-cyan-400/50 p-[1.5px] shadow-2xl shadow-indigo-950/60">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[0.95rem] bg-gradient-to-b from-slate-100 via-slate-200 to-[#0e1636]">
                      <img
                        ref={photoRef}
                        src="/meghashri-photo.jpg"
                        alt={personalInfo.fullName}
                        onLoad={() => setPhotoLoaded(true)}
                        onError={() => setPhotoLoaded(false)}
                        className={`h-full w-full object-cover object-[50%_8%] transition-all duration-500 group-hover:scale-[1.02] ${
                          photoLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />

                      {!photoLoaded && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-violet-950/75 via-[#0e1636] to-cyan-950/65 p-6 text-center">
                          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-300/35 bg-gradient-to-br from-violet-600/35 to-cyan-500/25 text-white shadow-lg shadow-violet-950/50">
                            <User className="h-9 w-9" />
                          </div>
                          <p className="mt-4 font-display text-lg font-bold text-white">
                            {personalInfo.fullName}
                          </p>
                          <p className="mt-1 text-xs text-slate-300">
                            Portrait ready — save your photo into{' '}
                            <span className="font-mono text-cyan-200">
                              public/meghashri-photo.jpg
                            </span>
                          </p>
                        </div>
                      )}

                      {/* Subtle Bottom Glass Nameplate */}
                      {photoLoaded && (
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070b19]/90 via-[#070b19]/45 to-transparent px-4 pt-10 pb-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <p className="font-display text-base font-bold text-white">
                                {personalInfo.fullName}
                              </p>
                              <p className="text-xs text-cyan-200">
                                B.Tech IT • V.S.B. Engineering College
                              </p>
                            </div>
                            <span className="rounded-full border border-cyan-400/40 bg-[#0a1026]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-200 backdrop-blur-md">
                              2025–2029
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Compact Location & Personal Focus Row */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/15 to-blue-500/10 p-3.5 transition hover:border-cyan-300/50">
                    <div className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
                      <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                      <span>Location</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {personalInfo.location}
                    </p>
                  </div>

                  <div className="rounded-xl border border-violet-400/30 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/10 p-3.5 transition hover:border-violet-300/50">
                    <div className="flex items-center gap-2 text-xs font-semibold text-violet-200">
                      <Compass className="h-3.5 w-3.5 text-violet-300" />
                      <span>Personal Focus</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Building &amp; Learning Daily
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right: Developer Story + Mindset & Traits + Focus Bento */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-7"
          >
            {/* Developer Story Card */}
            <SpotlightCard
              className="p-6 sm:p-8"
              spotlightColor="rgba(56, 189, 248, 0.18)"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-cyan-200 uppercase">
                  <BookOpen className="h-3.5 w-3.5 text-cyan-300" />
                  <span>My Developer Story</span>
                </div>
                <span className="hidden font-mono text-[11px] text-violet-200/80 sm:inline">
                  CGPA 8.49/10
                </span>
              </div>

              <div className="space-y-4 text-[15.5px] leading-[1.75] text-slate-200 sm:text-base sm:leading-[1.8]">
                <p>
                  I&apos;m Meghashri, currently pursuing{' '}
                  <span className="font-semibold text-gradient-accent">
                    B.Tech Information Technology
                  </span>{' '}
                  at{' '}
                  <span className="font-semibold text-white">
                    V.S.B. Engineering College
                  </span>
                  . I enjoy exploring technologies, developing software,
                  participating in technical events, and turning creative ideas
                  into practical solutions.
                </p>

                <p>
                  My interests span{' '}
                  <span className="font-semibold text-cyan-200">
                    software development, artificial intelligence, web
                    technologies, cloud computing, IoT
                  </span>
                  , and emerging technology. I believe the best way to learn is
                  by{' '}
                  <span className="font-semibold text-violet-200">
                    building, experimenting, and solving problems
                  </span>
                  .
                </p>

                <p>
                  I&apos;m continuously working on improving my technical skills,
                  gaining practical experience, and becoming a software engineer
                  who can build meaningful products.
                </p>
              </div>

              {/* Mindset & Traits */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold tracking-widest text-violet-300 uppercase">
                  Mindset &amp; Traits
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2.5">
                  {personalityTraits.map((trait) => {
                    const Icon = trait.icon;
                    return (
                      <span
                        key={trait.label}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:text-[13px] ${trait.classes}`}
                      >
                        <Icon className={`h-3.5 w-3.5 ${trait.iconColor}`} />
                        <span>{trait.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>

            {/* Bottom Bento Pair */}
            <div className="grid gap-5 sm:grid-cols-2">
              <SpotlightCard className="h-full p-6" spotlightColor="rgba(34, 211, 238, 0.2)">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-cyan-300">
                  <Sparkles className="h-4 w-4" />
                  <span>Focus Areas</span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {[
                    'Software Development',
                    'Artificial Intelligence',
                    'Web Technologies',
                    'Cloud Computing',
                    'IoT & Embedded',
                    'Emerging Tech',
                  ].map((interest) => (
                    <li
                      key={interest}
                      className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-500/20"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>

              <SpotlightCard className="h-full p-6" spotlightColor="rgba(232, 121, 249, 0.18)">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-fuchsia-300">
                  <HeartHandshake className="h-4 w-4" />
                  <span>Community &amp; Collaboration</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200/90">
                  I thrive in hackathon teams, student tech communities, and
                  collaborative environments where curiosity meets practical
                  problem-solving.
                </p>
              </SpotlightCard>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
