import React, { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Lock,
  Smartphone,
  Layers
} from 'lucide-react';
import type { Project, ProjectCategory } from '../../types/portfolio';
import { projectsData } from '../../data/portfolioData';
import { ProjectPreviewPlaceholder } from './ProjectPreviewPlaceholder';
const ProjectCaseStudyModal = lazy(() =>
  import('./ProjectCaseStudyModal').then((module) => ({ default: module.ProjectCaseStudyModal }))
);

interface ProjectShowcaseProps {
  onOpenProject?: (project: Project) => void;
}

interface ProjectSlideProps {
  project: Project;
  index: number;
  total: number;
  onSelectProject: (project: Project) => void;
}

const ProjectSlide: React.FC<ProjectSlideProps> = ({
  project,
  index,
  total,
  onSelectProject
}) => {
  const categoryLabel =
    project.category === 'fullstack'
      ? 'Web, API & AI'
      : project.stack.includes('Flutter')
      ? 'Aplikasi Flutter'
      : 'Aplikasi PWA';

  return (
    <article className="w-full shrink-0 px-1 sm:px-2">
      <div className="grid h-full grid-cols-1 gap-5 rounded-[28px] border border-[#24324D] bg-[#101B2C] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.32)] sm:gap-6 sm:rounded-[32px] sm:p-7 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        <div className="order-2 flex flex-col justify-between gap-5 lg:order-1 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-[#7DD3FC]">
                {categoryLabel}
              </span>
              <span className="rounded-lg border border-[#24324D] bg-[#0B1120] px-2.5 py-1 text-xs font-mono font-bold text-[#CBD5E1]">
                {project.role}
              </span>
              <span className="ml-auto text-xs font-mono font-bold text-[#64748B]">
                {index + 1} / {total}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
                {project.title}
              </h3>
              <p className="text-xs font-mono font-bold leading-relaxed text-[#7DD3FC] sm:text-base">
                {project.subtitle}
              </p>
            </div>

            <p className="max-w-2xl text-sm font-medium leading-relaxed text-[#CBD5E1] sm:text-base">
              {project.summary}
            </p>

            <div className="grid grid-cols-3 gap-2.5">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[#24324D] bg-[#0B1120] p-2.5 text-center sm:p-3"
                >
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wide text-[#94A3B8] sm:text-xs">
                    {metric.label}
                  </div>
                  <div className="mt-1 text-xs font-black leading-tight text-[#E2E8F0] sm:text-base">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#24324D] bg-[#18253D] px-2.5 py-1 text-xs font-mono font-semibold text-[#E2E8F0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-[#24324D] pt-4">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#38BDF8] bg-[#38BDF8] px-4 py-2.5 text-sm font-mono font-black text-[#0B1120] transition-colors hover:bg-[#7DD3FC] cursor-pointer"
            >
              <span>Baca Ceritanya</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {project.isMobileApp && !project.demoUrl ? (
              <div
                className="inline-flex items-center gap-2 rounded-xl border border-[#24324D] bg-[#18253D] px-3 py-2 text-sm font-mono font-bold text-[#94A3B8]"
                title={project.demoStatusLabel || 'Aplikasi Mobile Native'}
              >
                <Smartphone className="h-4 w-4 text-[#7DD3FC]" />
                <span>{project.demoStatusLabel || 'Aplikasi Mobile Native'}</span>
              </div>
            ) : project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#7DD3FC]/40 bg-[#18253D] px-3 py-2 text-sm font-mono font-bold text-[#E2E8F0] transition-colors hover:border-[#7DD3FC] hover:text-[#7DD3FC]"
              >
                {project.isMobileApp ? <Smartphone className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                <span>{project.isMobileApp ? 'Buka Aplikasi PWA' : 'Demo Langsung'}</span>
              </a>
            ) : null}

            {project.isPrivateRepo ? (
              <div
                className="inline-flex items-center gap-2 rounded-xl border border-[#38BDF8]/30 bg-[#0B1120] px-3 py-2 text-sm font-mono font-bold text-[#7DD3FC] sm:ml-auto"
                title={project.privateRepoReason || 'Repositori privat'}
              >
                <Lock className="h-4 w-4" />
                <span>Repositori Privat</span>
              </div>
            ) : project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#24324D] bg-[#0B1120] px-3 py-2 text-sm font-mono font-bold text-[#E2E8F0] transition-colors hover:border-[#7DD3FC] hover:text-[#7DD3FC] sm:ml-auto"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GitHub</span>
              </a>
            ) : null}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="group relative order-1 overflow-hidden rounded-2xl border border-[#24324D] bg-[#0B1120] text-left lg:order-2 lg:col-span-5"
          aria-label={`Baca cerita di balik ${project.title}`}
        >
          <ProjectPreviewPlaceholder
            project={project}
            isMobileFrame={project.category === 'mobile'}
            className="aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.01] lg:aspect-[4/3]"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/80 to-transparent p-4 pt-10 sm:p-5 sm:pt-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#CBD5E1] sm:text-sm">
              <Layers className="h-3.5 w-3.5 text-[#7DD3FC]" />
              <span>Lihat detail pengerjaannya</span>
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#7DD3FC] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </button>
      </div>
    </article>
  );
};

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ onOpenProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [localActiveProject, setLocalActiveProject] = useState<Project | null>(null);

  const filteredProjects =
    selectedCategory === 'all'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  const safeIndex = Math.min(activeIndex, Math.max(0, filteredProjects.length - 1));
  const handleSelect = onOpenProject || setLocalActiveProject;
  const activeProject = onOpenProject ? null : localActiveProject;

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'Semua Proyek' },
    { id: 'fullstack', label: 'Web, API & AI' },
    ...(projectsData.some((project) => project.category === 'mobile')
      ? [{ id: 'mobile' as ProjectCategory, label: 'Aplikasi Mobile' }]
      : [])
  ];


  const goTo = (nextIndex: number) => {
    if (filteredProjects.length === 0) return;
    setActiveIndex((nextIndex + filteredProjects.length) % filteredProjects.length);
  };

  return (
    <section
      id="projects"
      className="relative z-20 w-full select-none overflow-hidden py-20 sm:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="flex flex-col gap-3 border-b border-[#24324D] pb-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <h2 className="text-3xl font-black leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              Karya yang Saya Bangun
            </h2>
            <p className="mt-2 max-w-xl text-sm font-medium leading-relaxed text-[#CBD5E1] sm:text-base">
              Beberapa proyek yang mengeksplorasi sistem backend, AI, dan antarmuka, dengan perhatian pada setiap detail.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-[#24324D] bg-[#101B2C] px-3.5 py-2 sm:self-auto">
            <Layers className="h-4 w-4 text-[#7DD3FC]" />
            <span className="text-xs font-mono font-bold text-[#E2E8F0] sm:text-sm">
              {filteredProjects.length} Proyek
            </span>
          </div>
        </motion.div>

        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(category.id);
                  setActiveIndex(0);
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-mono font-bold transition-colors cursor-pointer sm:text-sm ${
                  isActive
                    ? 'border-[#38BDF8] bg-[#38BDF8] text-[#0B1120]'
                    : 'border-[#24324D] bg-[#101B2C] text-[#CBD5E1] hover:border-[#38BDF8]/50 hover:text-[#E2E8F0]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="mt-7 overflow-hidden rounded-[26px] sm:mt-10 sm:rounded-[34px]">
          <div
            className="flex items-stretch transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(-${safeIndex * 100}%)` }}
          >
            {filteredProjects.map((project, index) => (
              <ProjectSlide
                key={project.id}
                project={project}
                index={index}
                total={filteredProjects.length}
                onSelectProject={handleSelect}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2" aria-label="Pilih proyek">
            {filteredProjects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Tampilkan ${project.title}`}
                aria-current={safeIndex === index}
                className={`h-2.5 rounded-full border transition-all cursor-pointer ${
                  safeIndex === index
                    ? 'w-8 border-[#7DD3FC] bg-[#38BDF8]'
                    : 'w-2.5 border-[#64748B] bg-transparent hover:border-[#7DD3FC]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              disabled={filteredProjects.length < 2}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#24324D] bg-[#101B2C] text-[#CBD5E1] transition-colors hover:border-[#38BDF8] hover:text-[#7DD3FC] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              aria-label="Proyek sebelumnya"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              disabled={filteredProjects.length < 2}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#24324D] bg-[#101B2C] text-[#CBD5E1] transition-colors hover:border-[#38BDF8] hover:text-[#7DD3FC] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              aria-label="Proyek berikutnya"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {activeProject && (
        <Suspense fallback={null}>
          <ProjectCaseStudyModal
            project={activeProject}
            isOpen={Boolean(activeProject)}
            onClose={() => setLocalActiveProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
};
