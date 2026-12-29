import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) {
      return title;
    }
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="text-gradient-accent">{accentWord}</span>
        {parts.slice(1).join(accentWord)}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-3.5 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-gradient-to-r from-violet-500/15 via-blue-500/15 to-cyan-500/15 px-3.5 py-1 text-xs font-semibold tracking-widest text-violet-200 uppercase shadow-sm shadow-violet-950/50 ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
        {renderTitle()}
      </h2>

      <div
        aria-hidden="true"
        className={`mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 ${
          isCenter ? 'mx-auto' : ''
        }`}
      />

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-300/85 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
