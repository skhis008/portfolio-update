import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Lock,
  ExternalLink,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import type { Project, ProjectCategory } from '../../types/portfolio';
import { ProjectPreviewPlaceholder } from './ProjectPreviewPlaceholder';
import { AnimatedOceanSlideBackground } from './AnimatedOceanSlideBackground';

interface FilteredProjectDockProps {
  projects: Project[];
  selectedCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onSelectProject: (project: Project) => void;
}

export const FilteredProjectDock: React.FC<FilteredProjectDockProps> = ({
  projects,
  selectedCategory,
  onSelectCategory,
  onSelectProject
}) => {
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0]?.id || '');

  const mobileCount = projects.filter((p) => p.category === 'mobile').length;
  const categories: { id: ProjectCategory; label: string; count: number }[] = [
    { id: 'all', label: 'Semua Proyek', count: projects.length },
    {
      id: 'fullstack',
      label: 'Web, API & AI',
      count: projects.filter((p) => p.category === 'fullstack').length
    },
    ...(mobileCount > 0
      ? [{ id: 'mobile' as ProjectCategory, label: 'Aplikasi Mobile', count: mobileCount }]
      : [])
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  // synchronize currently active project selection
  const activeProject =
    filteredProjects.find((p) => p.id === activeProjectId) || filteredProjects[0] || projects[0];

  return (
    <div className="absolute inset-0 w-full h-full flex flex-col justify-start sm:justify-between overflow-hidden select-none">
      {/* deep-space background */}
      <AnimatedOceanSlideBackground depthLevel={5} />

      {/* category and project filter navigation */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-20 sm:pt-24 px-4 sm:px-12 flex flex-col gap-2 sm:gap-3 shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
          <div>
            <span className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-[#0B1120] bg-[#7DD3FC] px-2 py-0.5 sm:px-3 sm:py-0.5 rounded-lg border-2 border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120] inline-block mb-1">
              INDEKS PORTOFOLIO
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-white sm:text-[#E2E8F0] tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] sm:drop-shadow-none">
              Eksplorasi Proyek &amp; Hasil Rekayasa
            </h3>
          </div>

          {/* category selection */}
          <div className={`grid ${categories.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} sm:flex sm:items-center gap-1.5 sm:gap-2 w-full sm:w-auto`}>
            {categories.map((cat) => {
              const shortLabel =
                cat.id === 'all' ? 'All' : cat.id === 'fullstack' ? 'Web' : 'Mobile';

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    const nextFiltered =
                      cat.id === 'all' ? projects : projects.filter((p) => p.category === cat.id);
                    if (nextFiltered[0]) setActiveProjectId(nextFiltered[0].id);
                  }}
                  className={`flex items-center justify-center gap-1.5 px-2 py-2 sm:px-3.5 sm:py-1.5 rounded-xl sm:rounded-2xl text-sm sm:text-sm font-mono font-black transition-all cursor-pointer border-2 border-[#E2E8F0] w-full sm:w-auto shrink-0 ${
                    selectedCategory === cat.id
                      ? 'bg-[#38BDF8] text-[#0B1120] shadow-[2px_2px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] -translate-y-0.5'
                      : 'bg-[#131C2E] hover:bg-[#18253D] text-[#E2E8F0] shadow-[1.5px_1.5px_0px_#0B1120] sm:shadow-[2px_2px_0px_#0B1120]'
                  }`}
                >
                  <span className="sm:hidden">{shortLabel}</span>
                  <span className="hidden sm:inline">{cat.label}</span>
                  <span
                    className={`text-[10px] sm:text-xs px-1.5 py-0.2 rounded-full font-bold ${
                      selectedCategory === cat.id
                        ? 'bg-white/30 text-white'
                        : 'bg-[#18253D] text-[#E2E8F0] border border-[#E2E8F0]/40'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar py-0.5 w-full shrink-0">
          {filteredProjects.map((project, idx) => {
            const isSelected = activeProject.id === project.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveProjectId(project.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-[#E2E8F0] text-sm font-mono transition-all shrink-0 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-[#7DD3FC] text-[#0B1120] shadow-[2.5px_2.5px_0px_#0B1120] font-black -translate-y-0.5'
                    : 'bg-[#131C2E]/95 hover:bg-[#18253D] text-[#E2E8F0] shadow-[1.5px_1.5px_0px_#0B1120] font-bold'
                }`}
              >
                <span className="text-xs font-black px-1.5 py-0.2 rounded bg-[#E2E8F0]/10">
                  0{idx + 1}
                </span>
                <span>{project.title}</span>
                {project.isPrivateRepo ? (
                  <Lock className="w-3 h-3 text-[#38BDF8]" />
                ) : (
                  <ExternalLink className="w-3 h-3 text-[#7DD3FC]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* project inspection stage */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-12 mt-2 sm:mt-auto sm:my-auto flex flex-col lg:grid lg:grid-cols-12 gap-3 sm:gap-5 items-stretch lg:items-center">
        {/* desktop project selector */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-start space-y-2 lg:max-h-[480px] overflow-y-auto p-1.5 scrollbar-thin scrollbar-thumb-[#38BDF8] scrollbar-track-[#131C2E]/50">
          {filteredProjects.map((project, idx) => {
            const isSelected = activeProject.id === project.id;

            return (
              <motion.div
                key={project.id}
                whileHover={{ x: 4 }}
                onClick={() => setActiveProjectId(project.id)}
                className={`p-2.5 sm:px-3 sm:py-2.5 rounded-[18px] border-2 border-[#E2E8F0] cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'bg-[#7DD3FC] shadow-[4px_4px_0px_#0B1120] -translate-y-0.5'
                    : 'bg-[#131C2E]/95 hover:bg-[#18253D] shadow-[2px_2px_0px_#0B1120]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-black text-[#E2E8F0] bg-[#131C2E] px-1.5 py-0.5 rounded-md border border-[#E2E8F0]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-mono font-bold text-[#94A3B8]">
                      {project.category === 'fullstack'
                        ? 'Web, API & AI'
                        : project.stack.includes('Flutter')
                        ? 'Aplikasi Flutter'
                        : 'Aplikasi PWA'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    {project.isPrivateRepo ? (
                      <span className="text-[10px] font-mono font-bold text-[#38BDF8] bg-[#131C2E] px-1.5 py-0.5 rounded-md border border-[#38BDF8]/40 flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" />
                        <span>Privat</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono font-bold text-[#7DD3FC] bg-[#1E3050] px-1.5 py-0.5 rounded-md border border-[#7DD3FC]/40 flex items-center gap-1">
                        <ExternalLink className="w-2.5 h-2.5" />
                        <span>Publik</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base sm:text-lg font-black text-[#E2E8F0] leading-tight">
                      {project.title}
                    </h4>
                    <p className="text-xs font-mono font-bold text-[#38BDF8] mt-0.5">
                      {project.metrics[0]?.value} • {project.metrics[1]?.value}
                    </p>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center border border-[#E2E8F0] transition-transform ${
                      isSelected ? 'bg-[#38BDF8] text-[#0B1120] rotate-90' : 'bg-[#131C2E] text-[#E2E8F0]'
                    }`}
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* project inspection display */}
        <div className="w-full lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="p-3.5 sm:p-5 rounded-2xl sm:rounded-[24px] bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[4px_4px_0px_#0B1120] sm:shadow-[6px_6px_0px_#0B1120] flex flex-col justify-between space-y-2.5 sm:space-y-3"
            >
              {/* project preview frame */}
              <div className="space-y-2 sm:space-y-2">
                <ProjectPreviewPlaceholder
                  project={activeProject}
                  isMobileFrame={activeProject.category === 'mobile'}
                  className="h-[210px] min-[400px]:h-[235px] sm:h-auto sm:aspect-[16/9] sm:max-h-[220px] lg:max-h-none w-full"
                />

                {/* project titles with generous breathing room */}
                <div className="pt-2 sm:pt-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-lg sm:text-xl font-black text-[#E2E8F0]">
                      {activeProject.title}
                    </h4>
                    <span className="text-xs sm:text-sm font-mono font-bold text-[#38BDF8] bg-[#18253D] px-2 py-0.5 rounded-lg border border-[#38BDF8]/40 shrink-0">
                      {activeProject.role}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-mono font-bold text-[#38BDF8] mt-0.5 line-clamp-1">
                    {activeProject.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-sm text-[#CBD5E1] leading-relaxed font-medium line-clamp-2">
                  {activeProject.summary}
                </p>
              </div>

              {/* performance (desktop) */}
              <div className="hidden sm:grid grid-cols-3 gap-1.5 sm:gap-2">
                {activeProject.metrics.map((m, mIdx) => (
                  <div
                    key={mIdx}
                    className="p-1 sm:p-2 rounded-lg sm:rounded-xl bg-[#18253D] border border-[#E2E8F0]/50 text-center shadow-[1.5px_1.5px_0px_#0B1120] sm:shadow-[2px_2px_0px_#0B1120]"
                  >
                    <div className="text-[8px] sm:text-[10px] font-mono font-bold uppercase text-[#38BDF8] leading-tight">
                      {m.label}
                    </div>
                    <div className="text-xs sm:text-sm font-black text-[#E2E8F0] mt-0.5 leading-tight">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* case study modal button */}
              <div className="pt-1.5 sm:pt-2 border-t border-[#1E3A5F] flex items-center justify-between gap-2 sm:gap-3">
                <div className="hidden sm:flex items-center gap-1.5 flex-wrap">
                  {activeProject.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-[#131C2E] text-xs font-mono font-bold text-[#E2E8F0] border border-[#E2E8F0]/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(activeProject)}
                  className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3.5 py-2 sm:py-1.5 rounded-xl bg-[#38BDF8] hover:bg-[#18253D] text-[#0B1120] text-sm sm:text-sm font-mono font-black border-2 border-[#E2E8F0] shadow-[2.5px_2.5px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Buka Studi Kasus</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* orbital spacing */}
      <div className="relative z-10 hidden sm:block sm:h-20 w-full shrink-0" />
    </div>
  );
};
