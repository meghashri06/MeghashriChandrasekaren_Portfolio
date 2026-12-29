import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Sparkles, X } from 'lucide-react';
import { personalInfo } from '../data/profile';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionElements = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.5],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 rounded-2xl border px-3.5 transition-all duration-300 sm:h-16 sm:px-5 ${
          scrolled
            ? 'border-cyan-400/25 bg-[#0b1128]/80 shadow-2xl shadow-indigo-950/60 backdrop-blur-2xl'
            : 'border-white/15 bg-[#0c132d]/55 shadow-lg shadow-black/30 backdrop-blur-xl'
        }`}
      >
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group flex shrink-0 items-center gap-2.5 text-white transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-300/40 bg-gradient-to-br from-violet-600/50 via-blue-600/45 to-cyan-500/40 font-display text-xs font-bold tracking-wider text-white shadow-lg shadow-violet-900/40">
            MC
          </span>
          <span className="font-display text-sm font-bold tracking-[0.2em] text-white sm:text-base">
            {personalInfo.brandMark}
          </span>
        </a>

        {/* Floating Glass Dock Links */}
        <ul className="hidden items-center gap-0.5 rounded-xl border border-white/10 bg-[#080d20]/70 px-1.5 py-1 xl:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative block rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-dock-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-cyan-300/40 bg-gradient-to-r from-violet-600/40 via-blue-600/35 to-cyan-500/35 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <a
            href="/resume/Meghashri_C_Resume.pdf"
            download="Meghashri_C_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/40 bg-violet-600/20 px-3.5 py-2 text-xs font-semibold tracking-wide text-violet-100 transition hover:border-cyan-300/65 hover:bg-violet-600/35 hover:text-white"
          >
            <Download className="h-3.5 w-3.5 text-cyan-300" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            onClick={() => handleNavClick('contact')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-lg shadow-violet-600/30 transition hover:brightness-110"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Let&apos;s Connect</span>
          </a>
        </div>

        {/* Tablet/Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0e1635]/90 text-slate-100 transition hover:border-cyan-400/60 hover:text-white xl:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <X className="h-5 w-5" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <Menu className="h-5 w-5" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile Glass Dock Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mx-auto mt-2 max-h-[calc(100vh-5.5rem)] max-w-7xl overflow-y-auto rounded-2xl border border-cyan-400/25 bg-[#0a1026]/95 p-4 shadow-2xl backdrop-blur-2xl xl:hidden"
          >
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => handleNavClick(link.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                        isActive
                          ? 'border border-cyan-400/45 bg-gradient-to-r from-violet-600/30 to-cyan-500/20 text-white'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 border-t border-white/10 pt-3">
              <a
                href="/resume/Meghashri_C_Resume.pdf"
                download="Meghashri_C_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
