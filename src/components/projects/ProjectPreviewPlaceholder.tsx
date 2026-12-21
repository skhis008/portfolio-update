import React, { useState } from 'react';
import { Globe, Smartphone, Image as ImageIcon } from 'lucide-react';
import type { Project } from '../../types/portfolio';

interface ProjectPreviewPlaceholderProps {
  project: Project;
  className?: string;
  isMobileFrame?: boolean;
}

export const ProjectPreviewPlaceholder: React.FC<ProjectPreviewPlaceholderProps> = ({
  project,
  className = '',
  isMobileFrame = false
}) => {
  const [imageError, setImageError] = useState(false);
  const isMobile = isMobileFrame || project.category === 'mobile';

  return (
    <div
      className={`relative w-full flex flex-col overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[6px_6px_0px_#0B1120] group/preview ${className}`}
    >
      {/* browser navigation bar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-1.5 sm:py-2 bg-[#1E3050] border-b-2 border-[#E2E8F0] shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#38BDF8] border border-[#E2E8F0]" />
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#7DD3FC] border border-[#E2E8F0]" />
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#38BDF8] border border-[#E2E8F0]" />
          <div className="ml-1.5 sm:ml-2 px-2.5 sm:px-3 py-0.5 rounded-md bg-[#131C2E] border border-[#E2E8F0]/50 text-xs sm:text-sm font-mono font-bold text-[#E2E8F0] truncate max-w-[140px] sm:max-w-[240px]">
            {project.demoUrl
              ? project.demoUrl.replace(/^https?:\/\//, '')
              : isMobile
              ? (project.stack.includes('Flutter') ? `app://${project.id}.flutter` : `app://${project.id}.mobile`)
              : `https://${project.id}.app`}
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-black px-2 sm:px-2.5 py-0.5 rounded-md bg-[#7DD3FC] text-[#0B1120] border border-[#E2E8F0]">
          {isMobile ? <Smartphone className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
          <span>
            {isMobile
              ? (project.stack.includes('Flutter') ? 'FLUTTER NATIVE' : 'MOBILE PWA')
              : 'WEB PLATFORM'}
          </span>
        </div>
      </div>

      {/* content viewport */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[220px] sm:max-h-[260px] lg:max-h-none lg:aspect-auto lg:flex-1 min-h-0 bg-[#E2E8F0] flex items-center justify-center overflow-hidden">
        {!imageError && project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className={`w-full h-full ${
              project.imageFit === 'contain'
                ? 'object-contain object-center p-3 sm:p-4'
                : 'object-cover object-top'
            } transition-transform duration-500 group-hover/preview:scale-[1.02]`}
          />
        ) : (
          // fallback placeholder
          <div className="flex flex-col items-center justify-center p-6 text-center space-y-3">
            <div className="p-4 rounded-2xl bg-[#18253D] border-2 border-[#E2E8F0] text-[#38BDF8] shadow-[3px_3px_0px_#0B1120] group-hover/preview:scale-110 transition-transform">
              <ImageIcon className="w-8 h-8" />
            </div>

            <div>
              <div className="text-lg font-black text-[#0B1120] tracking-tight">
                {project.title}
              </div>
              <p className="text-sm font-mono font-bold text-[#1E3A5F] mt-0.5">
                Project Preview Screenshot
              </p>
            </div>

            <div className="text-sm font-mono text-[#94A3B8] bg-[#131C2E] px-3 py-1 rounded-lg border border-[#E2E8F0]/30">
              {project.stack.slice(0, 3).join(' • ')}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
