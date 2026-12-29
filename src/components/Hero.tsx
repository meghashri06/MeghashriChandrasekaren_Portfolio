import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Brain,
  Code2,
  Cpu,
  Download,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { codingProfiles, personalInfo } from '../data/profile';

type ShowcaseTab = 'overview' | 'milestones' | 'orbit';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [showcaseTab, setShowcaseTab] = useState<ShowcaseTab>('overview');
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const avatarRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = avatarRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setPhotoLoaded(true);
    }
  }, []);

  // Subtle 3D tilt for the orbital showcase card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleCardLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    const currentRole = personalInfo.typingRoles[roleIndex];
    const isFinishedTyping = !isDeleting && typedText.length === currentRole.length;
    const delay = isFinishedTyping ? 1300 : isDeleting ? 42 : 78;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentRole.length) {
          setTypedText(currentRole.slice(0, typedText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else if (typedText.length > 0) {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.typingRoles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  const githubProfile = codingProfiles.find((p) => p.id === 'github');
  const linkedinProfile = codingProfiles.find((p) => p.id === 'linkedin');
  const leetcodeProfile = codingProfiles.find((p) => p.id === 'leetcode');

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      {/* Holographic Ambient Aurora Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-violet-600/26 blur-[135px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/18 blur-[135px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[20rem] w-[26rem] -translate-x-1/2 rounded-full bg-fuchsia-500/14 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-7"
        >
          {/* Status Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-[#0f183a]/80 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-200 shadow-lg shadow-cyan-950/30 backdrop-blur-xl">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{personalInfo.statusBadge}</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
            Hey, I&apos;m{' '}
            <span className="text-gradient-accent animate-gradient-x">
              Meghashri.
            </span>
          </h1>

          <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl lg:text-[2.2rem] lg:leading-tight">
            I{' '}
            <span className="text-gradient-violet-pink">
              build, explore &amp; innovate
            </span>{' '}
            with technology.
          </p>

          {/* Animated Typing Pill */}
          <div className="mt-5 inline-flex min-h-[2.35rem] items-center gap-2.5 rounded-xl border border-violet-400/30 bg-[#0d1430]/80 px-4 py-1.5 font-mono text-sm text-cyan-300 shadow-inner backdrop-blur-md sm:text-base">
            <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
            <span>{typedText}</span>
            <span
              aria-hidden="true"
              className="inline-block h-4 w-0.5 animate-pulse bg-cyan-300"
            />
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
            {personalInfo.heroDescription}
          </p>

          <p className="mt-3 text-sm font-medium italic text-violet-200/80">
            &ldquo;{personalInfo.tagline}&rdquo;
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-600/30 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="/resume/Meghashri_C_Resume.pdf"
              download="Meghashri_C_Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-xl border border-violet-400/45 bg-gradient-to-r from-violet-600/25 via-blue-600/25 to-cyan-500/20 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/25 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-cyan-300/70 hover:from-violet-600/40 hover:to-cyan-500/35"
            >
              <Download className="h-4 w-4 text-cyan-300 transition-transform group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="glass-os-panel inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-white"
            >
              <span>Let&apos;s Connect</span>
            </a>
          </div>

          {/* Social Glass Dock */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="mr-1 text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Connect
            </span>

            {githubProfile?.url && (
              <a
                href={githubProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub — meghashri07"
                className="glass-os-panel inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 transition hover:-translate-y-0.5 hover:border-violet-400/60 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            )}

            {linkedinProfile?.url && (
              <a
                href={linkedinProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn — Meghashri Chandrasekaran"
                className="glass-os-panel inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 transition hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            )}

            {leetcodeProfile && (
              leetcodeProfile.url ? (
                <a
                  href={leetcodeProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LeetCode profile (${leetcodeProfile.username})`}
                  title={`LeetCode — ${leetcodeProfile.username}`}
                  className="glass-os-panel inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-amber-400/60 hover:text-white"
                >
                  <Code2 className="h-4 w-4 text-amber-300" />
                  <span>{leetcodeProfile.username}</span>
                </a>
              ) : (
                <a
                  href="#coding-profiles"
                  aria-label={`LeetCode handle ${leetcodeProfile.username}`}
                  title={`LeetCode: ${leetcodeProfile.username}`}
                  className="glass-os-panel inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-slate-200 transition hover:-translate-y-0.5 hover:border-amber-400/60 hover:text-white"
                >
                  <Code2 className="h-4 w-4 text-amber-300" />
                  <span>{leetcodeProfile.username}</span>
                </a>
              )
            )}

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email to Meghashri"
              title={personalInfo.email}
              className="glass-os-panel inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column — 3D-Inspired Orbital Profile & Interactive Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
          className="relative min-w-0 lg:col-span-5"
          style={{ perspective: 1100 }}
        >
          {/* Orbiting Concentric Rings Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="animate-orbit-slow relative h-[22rem] w-[22rem] rounded-full border border-violet-400/20 sm:h-[26rem] sm:w-[26rem]">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_16px_#22d3ee]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-fuchsia-400 shadow-[0_0_14px_#e879f9]" />
            </div>
            <div className="animate-orbit-reverse absolute h-[17rem] w-[17rem] rounded-full border border-dashed border-cyan-400/25 sm:h-[20rem] sm:w-[20rem]">
              <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-violet-400 shadow-[0_0_14px_#a78bfa]" />
            </div>
            <div className="absolute h-64 w-64 rounded-full bg-gradient-to-tr from-violet-600/30 via-blue-500/20 to-cyan-400/30 blur-3xl" />
          </div>

          {/* Floating Orbital Satellite Pills */}
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-os-panel pointer-events-none absolute -top-4 right-2 z-20 hidden items-center gap-2 rounded-xl border-cyan-400/40 px-3.5 py-2 text-xs font-semibold text-cyan-100 sm:flex"
          >
            <Brain className="h-3.5 w-3.5 text-cyan-300" />
            <span>AI &amp; Software</span>
          </motion.div>

          <motion.div
            animate={{ y: [5, -5, 5] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-os-panel pointer-events-none absolute -bottom-4 left-2 z-20 hidden items-center gap-2 rounded-xl border-violet-400/40 px-3.5 py-2 text-xs font-semibold text-violet-100 sm:flex"
          >
            <Cpu className="h-3.5 w-3.5 text-violet-300" />
            <span>IoT • ESP32 Explorer</span>
          </motion.div>

          {/* Interactive 3D-Tilt Holographic Showcase Card */}
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="glass-os-panel holo-rim relative z-10 overflow-hidden rounded-3xl p-6 shadow-2xl shadow-indigo-950/70 sm:p-7"
          >
            {/* Card Header with Orbital Avatar */}
            <div className="flex items-center gap-4">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 p-[2px] shadow-lg shadow-violet-600/35">
                <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[0.88rem] bg-[#0a1026]">
                  <img
                    ref={avatarRef}
                    src="/meghashri-photo.jpg"
                    alt={personalInfo.fullName}
                    onLoad={() => setPhotoLoaded(true)}
                    onError={() => setPhotoLoaded(false)}
                    className={`h-full w-full object-cover object-[50%_10%] transition-opacity duration-300 ${
                      photoLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  {!photoLoaded && (
                    <span className="absolute inset-0 flex items-center justify-center font-display text-xl font-bold text-gradient-accent">
                      MC
                    </span>
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-200">
                  <Sparkles className="h-2.5 w-2.5" />
                  STUDENT DEVELOPER
                </span>
                <h2 className="mt-1 truncate font-display text-xl font-bold text-white">
                  {personalInfo.fullName}
                </h2>
                <p className="flex items-center gap-1 truncate text-xs text-cyan-200/90">
                  <MapPin className="h-3 w-3 shrink-0 text-cyan-400" />
                  {personalInfo.location}
                </p>
              </div>
            </div>

            {/* Interactive Glass OS Switcher */}
            <div
              className="mt-5 grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-[#080d22]/80 p-1"
              role="tablist"
              aria-label="Profile Showcase Tabs"
            >
              {(
                [
                  { id: 'overview', label: 'Identity' },
                  { id: 'milestones', label: 'Milestones' },
                  { id: 'orbit', label: 'Tech Orbit' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={showcaseTab === tab.id}
                  onClick={() => setShowcaseTab(tab.id)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    showcaseTab === tab.id
                      ? 'bg-gradient-to-r from-violet-600/55 via-blue-600/50 to-cyan-500/45 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="mt-5 min-h-[12.5rem]">
              {showcaseTab === 'overview' && (
                <div className="space-y-3">
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 font-semibold text-blue-200">
                        <GraduationCap className="h-4 w-4 text-cyan-300" />
                        B.Tech Information Technology
                      </span>
                      <span className="font-mono text-[11px] text-violet-200">
                        2025 – 2029
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-300">
                      {personalInfo.education.institution}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-violet-400/25 bg-violet-500/10 p-3.5">
                      <p className="text-[11px] font-medium text-violet-200 uppercase">
                        Academic CGPA
                      </p>
                      <p className="mt-1 font-display text-2xl font-bold text-white">
                        {personalInfo.education.cgpa}
                      </p>
                    </div>

                    <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 p-3.5">
                      <p className="text-[11px] font-medium text-cyan-200 uppercase">
                        Leadership
                      </p>
                      <p className="mt-1 text-xs font-semibold leading-snug text-white">
                        Google Student Ambassador
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {showcaseTab === 'milestones' && (
                <div className="space-y-2.5">
                  {[
                    {
                      title: 'Smart India Hackathon 2025 & 2026',
                      badge: 'Top 50 Finalist',
                      tone: 'border-violet-400/30 bg-violet-500/12 text-violet-100',
                    },
                    {
                      title: 'AICCI National Startup Summit 2026',
                      badge: 'Top 20 / 600 Teams',
                      tone: 'border-cyan-400/30 bg-cyan-500/12 text-cyan-100',
                    },
                    {
                      title: 'NPTEL DBMS & Cloud Computing',
                      badge: 'Silver Medals',
                      tone: 'border-blue-400/30 bg-blue-500/12 text-blue-100',
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Award className="h-4 w-4 shrink-0 text-amber-300" />
                        <span className="truncate text-xs font-medium text-slate-100">
                          {item.title}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${item.tone}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {showcaseTab === 'orbit' && (
                <div className="space-y-3">
                  <p className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
                    <Layers className="h-4 w-4 text-violet-300" />
                    Core Languages &amp; Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Java',
                      'Python',
                      'C / C++',
                      'JavaScript',
                      'React',
                      'Node.js',
                      'SQL',
                      'ESP32 & IoT',
                      'Git & GitHub',
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-slate-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
