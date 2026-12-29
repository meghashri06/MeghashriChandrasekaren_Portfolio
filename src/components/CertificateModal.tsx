import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Download,
  ExternalLink,
  FileText,
  Medal,
  Trophy,
  UploadCloud,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { CertificateItem } from '../data/certificates';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

function getFileExtension(path: string | null): string {
  if (!path) return '';
  const clean = path.split('?')[0].split('#')[0];
  const parts = clean.split('.');
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
}

function getFilename(path: string): string {
  const clean = path.split('?')[0].split('#')[0];
  const segments = clean.split('/');
  return segments[segments.length - 1] || 'certificate';
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [zoom, setZoom] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setZoom(1);
    setImgError(false);
  }, [certificate?.id, certificate?.image, certificate?.file]);

  useEffect(() => {
    if (!certificate) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    if (previousOverflow !== 'hidden') {
      document.body.style.overflow = 'hidden';
    }
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (previousOverflow !== 'hidden') {
        document.body.style.overflow = previousOverflow;
      }
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [certificate, onClose]);

  const fileUrl = certificate?.file ?? null;
  const imageUrl = certificate?.image ?? null;
  const previewUrl = imageUrl || fileUrl;
  const fileExt = getFileExtension(fileUrl);
  const previewExt = getFileExtension(previewUrl);
  const isPdf = fileExt === 'pdf' && !imageUrl;
  const isImage = ['jpg', 'jpeg', 'png', 'webp'].includes(previewExt) && !imgError;
  const hasDownloadableFile = Boolean(fileUrl);

  const modalContent = (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="surface-card flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-violet-500/35 bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200">
                    {certificate.categoryLabel}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {certificate.issuer}
                  </span>
                </div>
                <h3
                  id="certificate-modal-title"
                  className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl"
                >
                  {certificate.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {isImage && (
                  <>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                      aria-label="Zoom out certificate"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-violet-500/50 hover:text-white"
                    >
                      <ZoomOut className="h-4 w-4" />
                    </button>
                    <span className="min-w-[3rem] text-center font-mono text-xs text-slate-300">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(2.25, +(z + 0.25).toFixed(2)))}
                      aria-label="Zoom in certificate"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-violet-500/50 hover:text-white"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-violet-500/50 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Preview Canvas */}
            <div className="flex-1 overflow-auto bg-[#05060a] p-5 sm:p-8">
              {isPdf && fileUrl ? (
                <div className="h-[60vh] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                  <iframe
                    src={fileUrl}
                    title={certificate.title}
                    className="h-full w-full"
                  />
                </div>
              ) : isImage && previewUrl ? (
                <div className="flex min-h-[20rem] items-center justify-center overflow-auto">
                  <img
                    src={previewUrl}
                    alt={certificate.title}
                    onError={() => setImgError(true)}
                    style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                    className="max-h-[62vh] rounded-xl border border-slate-800 object-contain transition-transform duration-200"
                  />
                </div>
              ) : (
                /* Honest Pending Upload Preview */
                <div className="mx-auto flex max-w-xl flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/90 bg-gradient-to-br from-slate-900/70 via-[#0a0d17] to-violet-950/20 px-6 py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/35 bg-violet-500/15 text-violet-300">
                    {certificate.badgeType === 'silver-medal' ? (
                      <Medal className="h-8 w-8 text-slate-200" />
                    ) : certificate.badgeType === 'finalist' || certificate.badgeType === 'prize' ? (
                      <Trophy className="h-8 w-8 text-amber-300" />
                    ) : (
                      <Award className="h-8 w-8" />
                    )}
                  </div>

                  <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 font-mono text-xs font-medium text-amber-200">
                    <UploadCloud className="h-3.5 w-3.5" />
                    Certificate upload pending
                  </span>

                  <h4 className="mt-4 font-display text-xl font-semibold text-white">
                    {certificate.title}
                  </h4>
                  <p className="mt-2 text-sm font-medium text-cyan-300">
                    {certificate.achievement}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
                    {certificate.description}
                  </p>

                  <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-left font-mono text-xs text-slate-400">
                    <p className="flex items-center gap-2 text-slate-300">
                      <FileText className="h-3.5 w-3.5 text-violet-400" />
                      <span>Upload path: public/certificates/</span>
                    </p>
                    <p className="mt-1 text-slate-500">
                      Supports JPG, JPEG, PNG, WEBP, and PDF files.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 px-5 py-4 sm:px-6">
              <div className="text-xs text-slate-400">
                <span className="font-semibold text-slate-200">Achievement:</span>{' '}
                {certificate.achievement}
                {certificate.date && (
                  <>
                    {' '}
                    <span className="mx-1.5 text-slate-600">•</span>
                    <span>{certificate.date}</span>
                  </>
                )}
                {certificate.credentialId && (
                  <>
                    {' '}
                    <span className="mx-1.5 text-slate-600">•</span>
                    <span className="font-mono text-slate-300">
                      ID: {certificate.credentialId}
                    </span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {certificate.credentialUrl && (
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {hasDownloadableFile && fileUrl ? (
                  <>
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:border-cyan-300/70 hover:bg-cyan-500/25"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Original</span>
                    </a>
                    <a
                      href={fileUrl}
                      download={getFilename(fileUrl)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Certificate</span>
                    </a>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Certificate file not uploaded yet"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs font-semibold text-slate-500"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Pending Upload</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(modalContent, document.body);
}
