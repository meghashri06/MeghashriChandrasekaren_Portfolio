import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Code2,
  Download,
  Eye,
  FolderOpen,
  Medal,
  ShieldCheck,
  Trophy,
  UploadCloud,
  X,
} from 'lucide-react';
import {
  awardCertificates,
  certificateCategories,
  codeGalattaCertificates,
  technicalCertificates,
  type CertificateCategory,
  type CertificateItem,
} from '../data/certificates';
import { CertificateModal } from './CertificateModal';
import { SectionHeading } from './SectionHeading';

function getFilename(path: string): string {
  const clean = path.split('?')[0].split('#')[0];
  const segments = clean.split('/');
  return segments[segments.length - 1] || 'certificate';
}

function CertificatePreviewThumbnail({
  cert,
  isAward,
}: {
  cert: CertificateItem;
  isAward: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [cert.image]);

  if (cert.image && !imgError) {
    return (
      <img
        key={cert.image}
        src={cert.image}
        alt={cert.title}
        loading="lazy"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center p-4 text-center ${
        isAward
          ? 'bg-gradient-to-br from-amber-950/45 via-[#131832] to-violet-950/45'
          : 'bg-gradient-to-br from-blue-950/45 via-[#0f1630] to-violet-950/35'
      }`}
    >
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
          isAward
            ? 'border-amber-400/35 bg-amber-500/15 text-amber-300'
            : 'border-violet-500/30 bg-violet-500/10 text-violet-300'
        }`}
      >
        {cert.badgeType === 'silver-medal' ? (
          <Medal className="h-6 w-6 text-slate-200" />
        ) : isAward ? (
          <Trophy className="h-6 w-6 text-amber-300" />
        ) : (
          <ShieldCheck className="h-6 w-6 text-cyan-300" />
        )}
      </div>
      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
        <UploadCloud className="h-3 w-3 text-slate-400" />
        Certificate upload pending
      </span>
    </div>
  );
}

function CertificateCard({
  cert,
  isAward,
  onView,
}: {
  cert: CertificateItem;
  isAward: boolean;
  onView: (cert: CertificateItem) => void;
}) {
  const hasFile = Boolean(cert.file);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.28 }}
      className={`group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 ${
        isAward
          ? 'border border-amber-400/35 bg-gradient-to-b from-[#171933] to-[#0d1328] shadow-lg shadow-amber-950/20 hover:border-amber-300/65 hover:shadow-xl hover:shadow-amber-950/30'
          : 'surface-card surface-card-hover'
      }`}
    >
      {/* Thumbnail */}
      <button
        type="button"
        onClick={() => onView(cert)}
        aria-label={`Preview ${cert.title}`}
        className="relative h-48 w-full overflow-hidden border-b border-slate-800/80 bg-[#080d22] text-left focus-visible:outline-offset-[-2px]"
      >
        <CertificatePreviewThumbnail cert={cert} isAward={isAward} />

        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-md ${
              isAward
                ? 'border-amber-400/40 bg-[#0a1026]/85 text-amber-200'
                : 'border-cyan-400/30 bg-[#090b13]/85 text-cyan-200'
            }`}
          >
            {isAward ? (
              <Trophy className="h-2.5 w-2.5" />
            ) : (
              <Award className="h-2.5 w-2.5" />
            )}
            {cert.categoryLabel}
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
          <span className="font-medium text-slate-300">{cert.issuer}</span>
          <span className="font-mono text-[11px]">{cert.date}</span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold text-white">
          {cert.title}
        </h3>

        <p
          className={`mt-2 text-xs font-semibold ${
            isAward ? 'text-amber-300' : 'text-violet-300'
          }`}
        >
          {cert.achievement}
        </p>

        <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-400">
          {cert.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
          <button
            type="button"
            onClick={() => onView(cert)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/15 px-3 py-2 text-xs font-semibold text-violet-100 transition hover:border-violet-400/70 hover:bg-violet-500/25"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Certificate</span>
          </button>

          {hasFile && cert.file ? (
            <a
              href={cert.file}
              download={getFilename(cert.file)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
              title="Download original certificate"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Download available once certificate file is uploaded"
              className="inline-flex cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 text-xs font-medium text-slate-500"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Pending</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Certificates() {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('awards');
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [codeGalattaOpen, setCodeGalattaOpen] = useState(false);

  useEffect(() => {
    if (!codeGalattaOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !selectedCertificate) {
        setCodeGalattaOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [codeGalattaOpen, selectedCertificate]);

  useEffect(() => {
    if (!codeGalattaOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [codeGalattaOpen]);

  const activeCategoryMeta = certificateCategories.find((c) => c.id === activeCategory);

  return (
    <section id="certificates" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certificates & Credentials"
          title="Certificates & Credentials"
          subtitle="Every certificate represents a new skill, challenge, and milestone in my learning journey."
        />

        {/* Three Category Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Certificate Categories"
        >
          {certificateCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  isSelected
                    ? 'border-violet-500/60 bg-violet-600/25 text-white shadow-lg shadow-violet-950/30'
                    : 'border-slate-800 bg-slate-900/75 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat.id === 'awards' && <Trophy className="h-4 w-4 text-amber-300" />}
                {cat.id === 'technical' && <ShieldCheck className="h-4 w-4 text-cyan-300" />}
                {cat.id === 'programming' && <Code2 className="h-4 w-4 text-violet-300" />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {activeCategoryMeta && (
          <p className="mt-4 text-sm text-slate-400">{activeCategoryMeta.subtitle}</p>
        )}

        {/* Tab Panels */}
        <AnimatePresence mode="wait">
          {activeCategory === 'awards' && (
            <motion.div
              key="awards"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {awardCertificates.map((cert) => (
                <CertificateCard
                  key={cert.id}
                  cert={cert}
                  isAward
                  onView={setSelectedCertificate}
                />
              ))}
            </motion.div>
          )}

          {activeCategory === 'technical' && (
            <motion.div
              key="technical"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {technicalCertificates.map((cert) => (
                <CertificateCard
                  key={cert.id}
                  cert={cert}
                  isAward={false}
                  onView={setSelectedCertificate}
                />
              ))}
            </motion.div>
          )}

          {activeCategory === 'programming' && (
            <motion.div
              key="programming"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mt-8"
            >
              {/* Grouped Code Galatta Collection Card */}
              <div className="surface-card surface-card-hover overflow-hidden rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-200">
                      <FolderOpen className="h-3.5 w-3.5" />
                      <span>Grouped Collection • 4 Certificates</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-white">
                      Code Galatta — Programming Mastery Collection
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      Four structured programming language certifications completed with Code Galatta, covering C, C++, Java, and Python fundamentals.
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {codeGalattaCertificates.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedCertificate(item)}
                          className="group/item overflow-hidden rounded-xl border border-slate-700/70 bg-[#080d22] text-left transition hover:-translate-y-0.5 hover:border-cyan-400/55 hover:bg-violet-500/10"
                        >
                          {item.image && (
                            <div className="h-20 w-full overflow-hidden border-b border-slate-800/80 bg-slate-900">
                              <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover/item:scale-105"
                              />
                            </div>
                          )}
                          <div className="px-3 py-2.5">
                            <p className="font-mono text-[10px] text-cyan-300">Code Galatta</p>
                            <p className="mt-0.5 text-xs font-semibold text-white">
                              {item.title.replace(' — Code Galatta', '')}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setCodeGalattaOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition hover:brightness-110"
                    >
                      <FolderOpen className="h-4 w-4" />
                      <span>Open Code Galatta Collection (4)</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Code Galatta Collection Gallery Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {codeGalattaOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="code-galatta-collection-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCodeGalattaOpen(false)}
                className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="surface-card max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-slate-700/80 p-6 shadow-2xl sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                    <div>
                      <span className="font-mono text-xs text-cyan-300">
                        Programming &amp; Development Collection
                      </span>
                      <h3
                        id="code-galatta-collection-title"
                        className="mt-1 font-display text-2xl font-bold text-white"
                      >
                        Code Galatta Programming Certificates
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCodeGalattaOpen(false)}
                      aria-label="Close Code Galatta collection"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-violet-500/50 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    {codeGalattaCertificates.map((cert) => (
                      <CertificateCard
                        key={cert.id}
                        cert={cert}
                        isAward={false}
                        onView={(c) => setSelectedCertificate(c)}
                      />
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      {/* Large Certificate Preview Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
