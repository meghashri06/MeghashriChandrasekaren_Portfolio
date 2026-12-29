import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Code2, Copy, Github, Linkedin } from 'lucide-react';
import { codingProfiles } from '../data/profile';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

interface LeetCodeStats {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
}

export function CodingProfiles() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [leetcodeStats, setLeetcodeStats] = useState<LeetCodeStats | null>(null);
  const [leetcodeLoading, setLeetcodeLoading] = useState(true);
  const [leetcodeError, setLeetcodeError] = useState(false);

  const leetcodeProfile = codingProfiles.find((p) => p.id === 'leetcode');

  useEffect(() => {
    if (!leetcodeProfile?.username) {
      setLeetcodeLoading(false);
      return;
    }

    let cancelled = false;
    const fetchStats = async () => {
      try {
        setLeetcodeLoading(true);
        setLeetcodeError(false);
        const res = await fetch(
          `/api/leetcode?username=${encodeURIComponent(leetcodeProfile.username)}`,
        );
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = (await res.json()) as LeetCodeStats;
        if (!cancelled) {
          setLeetcodeStats(data);
        }
      } catch {
        if (!cancelled) {
          setLeetcodeError(true);
        }
      } finally {
        if (!cancelled) {
          setLeetcodeLoading(false);
        }
      }
    };

    fetchStats();
    return () => {
      cancelled = true;
    };
  }, [leetcodeProfile?.username]);

  const handleCopyUsername = async (id: string, username: string) => {
    try {
      await navigator.clipboard.writeText(username);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id="coding-profiles" className="section-glass-band relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-12 h-72 w-72 rounded-full bg-blue-600/15 blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="Where I Code"
          accentWord="Code"
          subtitle="Follow my repositories, problem-solving practice, and community updates."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {codingProfiles.map((profile, idx) => {
            const Icon =
              profile.id === 'github'
                ? Github
                : profile.id === 'linkedin'
                  ? Linkedin
                  : Code2;

            const accentRing =
              profile.id === 'github'
                ? 'border-slate-600/40 bg-slate-500/10 text-slate-100'
                : profile.id === 'linkedin'
                  ? 'border-blue-500/35 bg-blue-500/15 text-blue-300'
                  : 'border-amber-500/35 bg-amber-500/15 text-amber-300';

            return (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <SpotlightCard
                  className="h-full p-6 sm:p-7"
                  spotlightColor={
                    profile.id === 'github'
                      ? 'rgba(167, 139, 250, 0.2)'
                      : profile.id === 'linkedin'
                        ? 'rgba(59, 130, 246, 0.22)'
                        : 'rgba(251, 191, 36, 0.18)'
                  }
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accentRing}`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="rounded-full border border-white/15 bg-[#080d22]/85 px-3 py-1 font-mono text-xs text-slate-300">
                          {profile.platform}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold text-white">
                        {profile.displayName}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-cyan-300">
                        @{profile.username}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                        {profile.tagline}
                      </p>

                      {profile.id === 'leetcode' && (
                        <div className="mt-4 rounded-xl border border-amber-400/20 bg-[#080d22]/80 p-3.5">
                          {leetcodeLoading ? (
                            <p className="font-mono text-xs text-slate-400">
                              Loading live LeetCode stats...
                            </p>
                          ) : leetcodeStats ? (
                            <div className="grid grid-cols-4 gap-2 text-center">
                              <div>
                                <p className="font-display text-base font-bold text-white">
                                  {leetcodeStats.totalSolved}
                                </p>
                                <p className="font-mono text-[10px] text-slate-400">Total</p>
                              </div>
                              <div>
                                <p className="font-display text-base font-bold text-emerald-300">
                                  {leetcodeStats.easySolved}
                                </p>
                                <p className="font-mono text-[10px] text-slate-400">Easy</p>
                              </div>
                              <div>
                                <p className="font-display text-base font-bold text-amber-300">
                                  {leetcodeStats.mediumSolved}
                                </p>
                                <p className="font-mono text-[10px] text-slate-400">Med</p>
                              </div>
                              <div>
                                <p className="font-display text-base font-bold text-rose-300">
                                  {leetcodeStats.hardSolved}
                                </p>
                                <p className="font-mono text-[10px] text-slate-400">Hard</p>
                              </div>
                            </div>
                          ) : (
                            <p className="font-mono text-xs text-slate-400">
                              {leetcodeError
                                ? 'Live stats temporarily unavailable'
                                : 'Stats unavailable'}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-5">
                      {profile.url ? (
                        <a
                          href={profile.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0a1026] px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-400/60 hover:bg-violet-500/20"
                        >
                          <span>{profile.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={() => handleCopyUsername(profile.id, profile.username)}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/35 bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-100 transition hover:border-amber-300/60 hover:bg-amber-500/25"
                          >
                            {copiedId === profile.id ? (
                              <>
                                <Check className="h-4 w-4 text-emerald-400" />
                                <span>Copied Handle: {profile.username}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4" />
                                <span>
                                  {profile.ctaLabel} ({profile.username})
                                </span>
                              </>
                            )}
                          </button>
                          <p className="text-center font-mono text-[11px] text-slate-400">
                            Public URL editable in src/data/profile.ts
                          </p>
                        </div>
                      )}
                    </div>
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
