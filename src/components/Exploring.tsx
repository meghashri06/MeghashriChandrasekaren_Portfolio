import { motion } from 'framer-motion';
import { Brain, Cloud, Code2, Cpu, GitBranch, Layers, Sparkles } from 'lucide-react';
import { exploringTopics, type ExploringTopic } from '../data/exploring';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const iconMap: Record<ExploringTopic['iconName'], typeof Brain> = {
  brain: Brain,
  layers: Layers,
  cloud: Cloud,
  cpu: Cpu,
  gitbranch: GitBranch,
  code: Code2,
  sparkles: Sparkles,
};

export function Exploring() {
  return (
    <section id="exploring" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-8 h-72 w-72 rounded-full bg-cyan-500/15 blur-[130px]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning Mindset"
          title="What I'm Exploring"
          accentWord="Exploring"
          subtitle="Areas I am actively studying, building small experiments in, and growing toward."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {exploringTopics.map((topic, idx) => {
            const Icon = iconMap[topic.iconName];
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <SpotlightCard
                  className="h-full p-6"
                  spotlightColor="rgba(34, 211, 238, 0.16)"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${topic.accent}`}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {topic.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                    {topic.note}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
