import React, { useRef } from 'react';
import { ArrowDown, Download, ExternalLink } from 'lucide-react';
import { HeroPhysicsStage } from './HeroPhysicsStage';
import type { HeroPhysicsStageHandle } from './HeroPhysicsStage';
import { TactileButton } from '../ui/TactileButton';
import { profileData } from '../../data/portfolioData';
import { scrollToTarget } from '../../hooks/useLenisSmoothScroll';

export const HeroSection: React.FC = () => {
  const stageRef = useRef<HeroPhysicsStageHandle | null>(null);

  const handleScrollToProjects = () => {
    scrollToTarget('#projects', -80);
  };

  return (
    <section id="hero" className="relative w-full h-screen min-h-[700px] flex flex-col justify-between pt-16 pb-10 overflow-hidden select-none">
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full flex-1 flex flex-col items-center justify-center -translate-y-16 sm:-translate-y-24">
        <div className="w-full flex flex-col items-center text-center">
          <HeroPhysicsStage ref={stageRef} onSplash={() => {}} onRipple={() => {}} />

          <p className="mt-3 sm:mt-4 max-w-xl text-center text-sm sm:text-lg text-[#E2E8F0] font-medium leading-relaxed drop-shadow-md px-2">
            Saya bikin web application, sistem backend, dan fitur AI dengan keamanan yang sudah dipikirkan sejak awal.
          </p>

          <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3.5 px-2">
            <TactileButton
              variant="primary"
              onClick={handleScrollToProjects}
              icon={<ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            >
              Lihat Proyek
            </TactileButton>

            <a
              href="/projects/CV_Alif_Fahri_Octavianto_Public.pdf"
              download="CV_Alif_Fahri_Octavianto.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#18253D] hover:bg-[#18253D] text-[#E2E8F0] border border-[#24324d] hover:border-[#24324d]/60 font-medium text-sm sm:text-base transition-all select-none cursor-pointer hover:-translate-y-0.5"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#38BDF8]" />
              <span>Unduh CV</span>
            </a>

            <a
              href={profileData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#18253D] hover:bg-[#18253D] text-[#E2E8F0] border border-[#24324d] hover:border-[#24324d]/60 font-medium text-sm sm:text-base transition-all select-none cursor-pointer hover:-translate-y-0.5"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#CBD5E1]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
