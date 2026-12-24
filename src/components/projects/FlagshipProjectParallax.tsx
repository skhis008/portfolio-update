import React from 'react';
import { motion, type MotionValue } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Lock,
  Layers,
  Smartphone
} from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { ProjectPreviewPlaceholder } from './ProjectPreviewPlaceholder';
import { AnimatedOceanSlideBackground } from './AnimatedOceanSlideBackground';

interface FlagshipSlideCardProps {
  project: Project;
  index: number;
  totalFlagships?: number;
  yMotion?: MotionValue<string> | string;
  opacityMotion?: MotionValue<number> | number;
  depthLevel?: 1 | 2 | 3 | 4 | 5;
  onSelectProject: (project: Project) => void;
}

export const FlagshipSlideCard: React.FC<FlagshipSlideCardProps> = ({
  project,
  index,
  totalFlagships = 4,
  yMotion = '0%',
  opacityMotion = 1,
  depthLevel = ((index + 1) as 1 | 2 | 3 | 4 | 5),
  onSelectProject
}) => {
  const zIndex = (index + 1) * 10;

  return (
    <motion.div
      style={{ y: yMotion, opacity: opacityMotion, zIndex }}
      className={`absolute inset-0 w-full h-full flex flex-col justify-between overflow-hidden select-none bg-[#38BDF8] ${
        index === 0 ? '' : 'shadow-[0_-8px_24px_rgba(11,17,32,0.35)]'
      }`}
    >
      {/* background cosmos */}
      <AnimatedOceanSlideBackground depthLevel={depthLevel} />

      {/* slide metadata */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-20 sm:pt-24 px-6 sm:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#7DD3FC] text-[#0B1120] text-sm font-mono font-black border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120]">
            <span>
              
              {project.category === 'fullstack'
                ? 'WEB, API & AI'
                : project.stack.includes('Flutter')
                ? 'APLIKASI FLUTTER'
                : 'APLIKASI PWA'}
            </span>
          </div>

          <span className="text-sm font-mono font-bold text-[#E2E8F0] bg-[#131C2E]/90 px-3 py-1 rounded-lg border border-[#E2E8F0]/30 hidden sm:inline-block">
            {project.role}
          </span>
        </div>

        <div className="hidden sm:block text-sm font-mono font-black text-[#E2E8F0] px-3.5 py-1.5 rounded-xl bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120]">
          UNGULAN {index + 1} / {totalFlagships}
        </div>
      </div>

      {/* project presentation content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-12 my-auto py-2 sm:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-center">
          {/* project details card */}
          <div className="lg:col-span-6 p-4 sm:p-7 sm:p-9 rounded-2xl sm:rounded-[32px] bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[5px_5px_0px_#0B1120] sm:shadow-[8px_8px_0px_#0B1120] space-y-3 sm:space-y-5">
            {/* title and subtitle */}
            <div className="space-y-1">
              <h3 className="text-xl sm:text-4xl lg:text-6xl font-black text-[#E2E8F0] tracking-tight leading-[1.08]">
                {project.title}
              </h3>

              <p className="text-sm sm:text-base font-mono font-bold text-[#38BDF8] leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            {/* summary */}
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed line-clamp-2 sm:line-clamp-none font-medium">
              {project.summary}
            </p>

            {/* key performance metrics */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
              {project.metrics.map((m, idx) => {
                const stickerBg =
                  idx === 0
                    ? 'bg-[#18253D] border-[#38BDF8]'
                    : idx === 1
                    ? 'bg-[#1E3050] border-[#38BDF8]'
                    : 'bg-[#1E3050] border-[#7DD3FC]';

                const labelColor =
                  idx === 0
                    ? 'text-[#1E3A5F]'
                    : idx === 1
                    ? 'text-[#E2E8F0]'
                    : 'text-[#7DD3FC]';

                return (
                  <div
                    key={idx}
                    className={`p-1.5 sm:p-3 rounded-xl sm:rounded-2xl ${stickerBg} border-2 border-[#E2E8F0] text-center shadow-[2px_2px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] flex flex-col justify-center min-h-[44px] sm:min-h-[58px]`}>
                    <div className={`text-[10px] sm:text-sm font-mono font-bold uppercase ${labelColor} leading-tight`}>
                      {m.label}
                    </div>
                    <div className="text-sm sm:text-base font-black text-[#E2E8F0] mt-0.5 leading-tight">
                      {m.value}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* tech stack tags */}
            <div className="flex flex-wrap gap-1 sm:gap-1.5 pt-0.5 sm:pt-1">
              {project.stack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl bg-[#18253D] text-xs sm:text-sm font-mono font-bold text-[#E2E8F0] border border-[#E2E8F0]/50"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* action buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2 sm:gap-3 border-t border-[#1E3A5F]">
              {/* case study modal trigger */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#38BDF8] hover:bg-[#18253D] text-[#0B1120] text-sm sm:text-sm font-mono font-black border-2 border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none transition-all cursor-pointer"
              >
                <span>Studi Kasus</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              {/* demo or app status */}
              {project.isMobileApp && !project.demoUrl ? (
                <div
                  className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-[#18253D] text-[#1E3A5F] text-sm sm:text-sm font-mono font-bold border-2 border-[#38BDF8]/50 cursor-not-allowed opacity-90"
                  title={project.demoStatusLabel || 'Aplikasi Mobile Native'}
                >
                  <Smartphone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#94A3B8]" />
                  <span>{project.demoStatusLabel || 'Aplikasi Mobile Native'}</span>
                </div>
              ) : project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#7DD3FC] hover:bg-[#7DD3FC] text-[#0B1120] text-sm sm:text-sm font-mono font-black border-2 border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none transition-all"
                >
                  {project.isMobileApp ? <Smartphone className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
                  <span>{project.isMobileApp ? 'Buka Aplikasi PWA' : 'Demo Langsung'}</span>
                </a>
              ) : null}

              {/* repository status */}
              {project.isPrivateRepo ? (
                <div
                  className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl bg-[#131C2E] text-[#38BDF8] text-sm sm:text-sm font-mono font-bold border-2 border-[#38BDF8]/40 cursor-not-allowed opacity-90 sm:ml-auto"
                  title={project.privateRepoReason || 'Repositori privat karena hak cipta institusi dan kerahasiaan data'}
                >
                  <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#38BDF8]" />
                  <span>Repositori Privat</span>
                </div>
              ) : project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-[#18253D] hover:bg-[#1E3050] text-[#E2E8F0] text-sm sm:text-sm font-mono font-bold border-2 border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none transition-all sm:ml-auto"
                >
                  <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub</span>
                </a>
              ) : null}
            </div>
          </div>

          {/* project visual frame */}
          <div
            onClick={() => onSelectProject(project)}
            className="lg:col-span-6 cursor-pointer group relative"
          >
            <ProjectPreviewPlaceholder
              project={project}
              isMobileFrame={project.category === 'mobile'}
              className="aspect-[16/10] w-full shadow-[8px_8px_0px_#0B1120] transition-all duration-300 group-hover:scale-[1.01] group-hover:shadow-[10px_10px_0px_#0B1120]"
            />

            <div className="absolute bottom-5 right-5 px-3.5 py-1.5 rounded-xl bg-[#7DD3FC] border-2 border-[#E2E8F0] text-sm font-mono font-black text-[#0B1120] shadow-[3px_3px_0px_#0B1120] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 pointer-events-none">
              <Layers className="w-3.5 h-3.5" />
              <span>Lihat Arsitektur Sistem</span>
            </div>
          </div>
        </div>
      </div>

      {/* spacing */}
      <div className="relative z-10 h-6 w-full" />
    </motion.div>
  );
};

export const FlagshipProjectParallax = FlagshipSlideCard;
