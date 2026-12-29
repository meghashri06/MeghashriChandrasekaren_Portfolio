import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github } from 'lucide-react';
import {
  projectFilterTabs,
  projects,
  type ProjectFilterGroup,
  type ProjectItem,
} from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  return (
    <section id="projects" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-blue-600/16 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Ideas turned into software & hardware concepts."
            accentWord="software & hardware"
            subtitle="A selection of software applications and IoT concepts I've built and explored, each linked directly to its GitHub repository."
          />

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {projectFilterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    isSelected
                      ? 'border-cyan-400/60 bg-gradient-to-r from-violet-600/40 to-cyan-600/35 text-white shadow-lg shadow-indigo-950/40'
                      : 'border-white/10 bg-[#0d142c]/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-12 grid gap-7 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <SpotlightCard
                  className="h-full"
                  spotlightColor="rgba(56, 189, 248, 0.18)"
                >
                  <div className="flex h-full flex-col">
                    <div className="relative h-56 w-full overflow-hidden border-b border-white/10 sm:h-60">
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                        <ProjectVisual type={project.visualType} />
                      </div>

                      {project.isConcept && (
                        <span className="absolute top-3 right-3 rounded-full border border-amber-400/45 bg-[#0c1229]/90 px-3 py-1 font-mono text-[10px] font-semibold text-amber-200 backdrop-blur-md">
                          Design / Prototype Concept
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <p className="font-mono text-xs font-semibold tracking-wide text-cyan-300">
                        {project.category}
                      </p>

                      <h3 className="mt-2 font-display text-2xl font-bold text-white">
                        {project.title}
                      </h3>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {project.shortDescription}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/12 bg-[#080d22]/85 px-2.5 py-1 text-xs font-medium text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-gradient-to-r from-violet-600/30 to-blue-600/30 px-4 py-2.5 text-xs font-semibold text-violet-100 transition hover:border-violet-300/70 hover:brightness-110"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View Project</span>
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0b1228] px-4 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>View on GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
