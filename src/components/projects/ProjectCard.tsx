import React from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { TactileCard } from '../ui/TactileCard';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const getCategoryLabel = (p: Project) => {
    if (p.category === 'fullstack') return 'Web, API & AI';
    if (p.stack.includes('Flutter')) return 'Aplikasi Flutter';
    return 'Aplikasi PWA';
  };

  const categoryAccents = {
    fullstack: 'text-[#38BDF8] border-[#38BDF8]/40',
    mobile: 'text-[#38BDF8] border-[#24324d]/40',
    ai: 'text-[#38BDF8] border-[#38BDF8]/40'
  };

  return (
    <TactileCard
      onClick={() => onSelect(project)}
      className="cursor-pointer group flex flex-col justify-between h-full"
    >
      <div>
        {/* Header Metadata */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1E3A5F]">
          <span
            className={`text-sm font-mono uppercase px-2.5 py-0.5 rounded border bg-[#131C2E] ${
              categoryAccents[project.category]
            }`}
          >
            {getCategoryLabel(project)}
          </span>

          <span className="text-sm font-mono text-[#94A3B8] group-hover:text-[#F1F5F9] flex items-center gap-1 transition-colors">
            <span>Studi Kasus</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-xl sm:text-2xl font-bold text-[#F1F5F9] group-hover:text-[#38BDF8] mt-4 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm font-medium text-[#94A3B8] mt-1">
          {project.subtitle}
        </p>

        {/* Summary */}
        <p className="text-base text-[#94A3B8] mt-4 leading-relaxed line-clamp-3">
          {project.summary}
        </p>

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5 mt-5">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="text-sm font-mono px-2 py-0.5 rounded bg-[#131C2E] text-[#F1F5F9] border border-[#1E3A5F]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="text-sm font-mono px-2 py-0.5 rounded bg-[#131C2E] text-[#94A3B8] border border-[#1E3A5F]">
              +{project.stack.length - 6} lainnya
            </span>
          )}
        </div>
      </div>

      {/* Footer Role & Action Indicator */}
      <div className="mt-6 pt-4 border-t border-[#1E3A5F] flex items-center justify-between text-sm text-[#94A3B8]">
        <div className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
          <span className="font-mono text-sm">{project.role}</span>
        </div>
        <span className="text-[#38BDF8] font-medium text-sm">Jelajahi Sistem</span>
      </div>
    </TactileCard>
  );
};
