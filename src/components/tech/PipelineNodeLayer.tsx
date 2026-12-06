import React from 'react';
import { motion } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFlutter,
  SiNuxt,
  SiRust,
  SiBun,
  SiMongodb,
  SiNeon,
  SiGo,
  SiFastapi,
  SiGin,
  SiSvelte,
  SiVuedotjs,
  SiLaravel,
  SiMysql,
  SiPostgresql,
  SiSupabase,
  SiDocker,
  SiLinux,
  SiGit,
  SiVercel
} from '@icons-pack/react-simple-icons';
import type { TechItem, TechLayer } from '../../types/portfolio';
import type { FlowDomainId } from './PipelineFlowPresets';

const iconMap: Record<string, React.FC<{ size?: number; color?: string; className?: string }>> = {
  react: SiReact,
  nextdotjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwindcss: SiTailwindcss,
  flutter: SiFlutter,
  nuxt: SiNuxt,
  rust: SiRust,
  bun: SiBun,
  mongodb: SiMongodb,
  neon: SiNeon,
  go: SiGo,
  fastapi: SiFastapi,
  gin: SiGin,
  svelte: SiSvelte,
  vue: SiVuedotjs,
  laravel: SiLaravel,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  supabase: SiSupabase,
  docker: SiDocker,
  linux: SiLinux,
  git: SiGit,
  vercel: SiVercel
};

interface PipelineNodeLayerProps {
  layerId: TechLayer;
  stepNumber: string;
  title: string;
  subtitle: string;
  roleDescription: string;
  techItems: TechItem[];
  activeDomain: FlowDomainId;
  selectedTech: TechItem | null;
  onSelectTech: (tech: TechItem) => void;
  onSelectLayer: (layerId: TechLayer) => void;
  isLayerSelected: boolean;
}

export const PipelineNodeLayer: React.FC<PipelineNodeLayerProps> = ({
  layerId,
  stepNumber,
  title,
  subtitle,
  roleDescription,
  techItems,
  activeDomain,
  selectedTech,
  onSelectTech,
  onSelectLayer,
  isLayerSelected
}) => {
  // check if layer matches active domain filter
  const isLayerActiveInDomain =
    activeDomain === 'all' ||
    (activeDomain === 'web' && layerId === 'client') ||
    (activeDomain === 'mobile' && layerId === 'client') ||
    (activeDomain === 'backend' && (layerId === 'backend' || layerId === 'database')) ||
    (activeDomain === 'devops' && layerId === 'devops');

  const handleInspectClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isLayerActiveInDomain) return;
    onSelectLayer(layerId);
    const inspectorEl = document.getElementById('pipeline-inspector');
    if (inspectorEl) {
      inspectorEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <motion.div
      whileHover={isLayerActiveInDomain ? { y: -3 } : undefined}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      onClick={() => {
        if (isLayerActiveInDomain) {
          onSelectLayer(layerId);
        }
      }}
      className={`p-4 sm:p-5 rounded-[24px] border-2 transition-all duration-300 relative flex flex-col justify-between ${
        !isLayerActiveInDomain
          ? 'bg-[#18253D]/70 border-dashed border-[#94A3B8] opacity-35 grayscale pointer-events-none cursor-not-allowed select-none shadow-none'
          : isLayerSelected
          ? 'bg-[#131C2E] border-[#E2E8F0] shadow-[8px_8px_0px_#0B1120] ring-3 ring-[#38BDF8] cursor-pointer'
          : 'bg-[#131C2E] border-[#E2E8F0] shadow-[6px_6px_0px_#0B1120] cursor-pointer hover:border-[#38BDF8]'
      }`}
    >
      <div>
        {/* layer header */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b-2 border-[#E2E8F0]/10">
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded-lg text-xs font-mono font-black border ${
                isLayerActiveInDomain
                  ? 'bg-[#7DD3FC] text-[#0B1120] border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120]'
                  : 'bg-[#CBD5E1] text-[#94A3B8] border-[#CBD5E1]'
              }`}
            >
              {stepNumber}
            </span>
            <span
              className={`text-xs font-mono font-bold uppercase tracking-wider ${
                isLayerActiveInDomain ? 'text-[#94A3B8]' : 'text-[#94A3B8]'
              }`}
            >
              {subtitle}
            </span>
          </div>

          <div
            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg border ${
              !isLayerActiveInDomain
                ? 'bg-[#CBD5E1] text-[#94A3B8] border-[#CBD5E1]'
                : isLayerSelected
                ? 'bg-[#7DD3FC] text-[#0B1120] border-[#E2E8F0]'
                : 'bg-[#1E3050] text-[#7DD3FC] border-[#7DD3FC]'
            }`}
          >
            {!isLayerActiveInDomain
              ? 'NONAKTIF'
              : isLayerSelected
              ? 'SELECTED'
              : 'AKTIF'}
          </div>
        </div>

        {/* layer description */}
        <div className="mt-2.5 space-y-1">
          <h3
            className={`text-lg sm:text-xl font-black tracking-tight ${
              isLayerActiveInDomain ? 'text-[#E2E8F0]' : 'text-[#94A3B8]'
            }`}
          >
            {title}
          </h3>
          <p
            className={`text-xs sm:text-sm font-medium leading-relaxed ${
              isLayerActiveInDomain ? 'text-[#CBD5E1]' : 'text-[#94A3B8]'
            }`}
          >
            {roleDescription}
          </p>
        </div>

        {/* tools list */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {techItems.map((tech) => {
            const Icon = iconMap[tech.iconKey];
            const isToolActive =
              activeDomain === 'all' ||
              (activeDomain === 'web' && tech.category === 'frontend') ||
              (activeDomain === 'mobile' && tech.category === 'mobile') ||
              (activeDomain === 'backend' && tech.category === 'backend') ||
              (activeDomain === 'devops' && tech.category === 'tools');

            const isToolSelected = isLayerActiveInDomain && selectedTech?.name === tech.name;

            return (
              <button
                key={tech.name}
                type="button"
                disabled={!isLayerActiveInDomain || !isToolActive}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isLayerActiveInDomain || !isToolActive) return;
                  onSelectTech(tech);
                  const inspectorEl = document.getElementById('pipeline-inspector');
                  if (inspectorEl) {
                    inspectorEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                  }
                }}
                className={`group flex items-center gap-1.5 px-2 py-1.5 rounded-lg border-2 transition-all duration-200 ${
                  !isLayerActiveInDomain || !isToolActive
                    ? 'bg-[#18253D] border-[#CBD5E1] text-[#94A3B8] opacity-50 cursor-not-allowed shadow-none'
                    : isToolSelected
                    ? 'bg-[#7DD3FC] border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] scale-105 cursor-pointer'
                    : 'bg-[#18253D] hover:bg-[#1E3A5F] border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120] hover:scale-105 cursor-pointer'
                }`}
              >
                <div
                  className="w-4 h-4 rounded-md flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ color: isToolActive && isLayerActiveInDomain ? tech.color : '#94A3B8' }}
                >
                  {Icon ? (
                    <Icon size={14} color={isToolActive && isLayerActiveInDomain ? tech.color : '#94A3B8'} />
                  ) : (
                    <span className="text-xs font-bold font-mono">
                      {tech.name.slice(0, 2)}
                    </span>
                  )}
                </div>

                <div className="text-left">
                  <div
                    className={`text-xs font-bold leading-tight ${
                      isToolActive && isLayerActiveInDomain ? 'text-[#E2E8F0]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {tech.name}
                  </div>
                  {tech.roleTag && (
                    <div
                      className={`text-[10px] font-mono font-medium leading-tight ${
                        isToolActive && isLayerActiveInDomain ? 'text-[#CBD5E1]' : 'text-[#CBD5E1]'
                      }`}
                    >
                      {tech.roleTag}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* layer inspection trigger */}
      <div className="mt-4 pt-2 border-t border-[#E2E8F0]/10 flex items-center justify-between text-xs font-mono text-[#94A3B8]">
        <span>{techItems.length} Tools</span>
        {isLayerActiveInDomain ? (
          <button
            type="button"
            onClick={handleInspectClick}
            className="px-2 py-0.5 rounded-lg bg-[#1E3050] hover:bg-[#1E3A5F] text-[#E2E8F0] font-bold border border-[#E2E8F0] transition-colors cursor-pointer flex items-center gap-1 text-xs"
          >
            <span>Detail Layer</span>
            <span>&rarr;</span>
          </button>
        ) : (
          <span className="text-[#94A3B8]">Nonaktif</span>
        )}
      </div>
    </motion.div>
  );
};
