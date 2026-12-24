import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Code2,
  Smartphone
} from 'lucide-react';
import type { Project } from '../../types/portfolio';
import { ProjectPreviewPlaceholder } from './ProjectPreviewPlaceholder';
import { stopLenisScroll, startLenisScroll } from '../../hooks/useLenisSmoothScroll';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  isOpen,
  onClose
}) => {
  // suspend global lenis scroll while dialog is open without modifying body overflow
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      stopLenisScroll();
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      startLenisScroll();
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent="true"
        data-lenis-prevent-wheel="true"
        data-lenis-prevent-touch="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        {/* backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B1120]/80 backdrop-blur-sm"
        />

        {/* modal container */}
        <motion.div
          data-lenis-prevent="true"
          data-lenis-prevent-wheel="true"
          data-lenis-prevent-touch="true"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#131C2E] rounded-2xl sm:rounded-[32px] border-2 sm:border-4 border-[#E2E8F0] shadow-[6px_6px_0px_#0B1120] sm:shadow-[12px_12px_0px_#0B1120] p-4 sm:p-8 space-y-4 sm:space-y-6 z-10 my-4 sm:my-8 max-h-[92vh] overflow-y-auto"
        >
          {/* modal header and close button */}
          <div className="flex items-start justify-between gap-3 sm:gap-4 border-b-2 border-[#E2E8F0]/20 pb-3 sm:pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                <span className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-[#0B1120] bg-[#7DD3FC] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg border-2 border-[#E2E8F0]">
                  {project.category === 'fullstack'
                    ? 'ARSITEKTUR WEB, API & AI'
                    : project.stack.includes('Flutter')
                    ? 'SISTEM MOBILE FLUTTER'
                    : 'ARSITEKTUR MOBILE PWA'}
                </span>
                <span className="text-xs sm:text-sm font-mono font-bold text-[#94A3B8]">
                  {project.role}
                </span>
              </div>

              <h3 className="text-xl sm:text-4xl font-black text-[#E2E8F0] tracking-tight">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base font-mono font-bold text-[#38BDF8] mt-0.5">
                {project.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-[#18253D] hover:bg-[#131C2E] border-2 border-[#E2E8F0] text-[#E2E8F0] hover:text-[#38BDF8] shadow-[2px_2px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none transition-all cursor-pointer shrink-0"
              aria-label="Tutup cerita proyek"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>

          {/* preview frame */}
          <ProjectPreviewPlaceholder
            project={project}
            isMobileFrame={project.category === 'mobile'}
            className="aspect-[16/10] w-full max-h-[340px]"
          />

          {/* performance metrics */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
            {project.metrics.map((m, idx) => {
              const bg = idx === 0 ? 'bg-[#18253D]' : idx === 1 ? 'bg-[#1E3050]' : 'bg-[#1E3050]';
              const labelColor = idx === 0 ? 'text-[#1E3A5F]' : idx === 1 ? 'text-[#E2E8F0]' : 'text-[#7DD3FC]';

              return (
                <div
                  key={idx}
                  className={`p-2 sm:p-3.5 rounded-xl sm:rounded-2xl ${bg} border-2 border-[#E2E8F0] text-center shadow-[2px_2px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] flex flex-col justify-center`}
                >
                  <div className={`text-[10px] sm:text-xs font-mono font-bold uppercase ${labelColor} leading-tight`}>
                    {m.label}
                  </div>
                  <div className="text-sm sm:text-lg font-black text-[#E2E8F0] mt-0.5 leading-tight break-words">
                    {m.value}
                  </div>
                </div>
              );
            })}
          </div>

          {/* project mandate and overview */}
          <div className="space-y-2">
            <h4 className="text-sm sm:text-sm font-mono uppercase font-black text-[#E2E8F0] flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#94A3B8]" />
              <span>Latar Belakang Proyek</span>
            </h4>
            <p className="text-sm sm:text-lg text-[#CBD5E1] leading-relaxed bg-[#18253D] p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-[#E2E8F0]/30 font-medium">
              {project.description}
            </p>
          </div>

          {/* architecture and technical execution */}
          <div className="space-y-3">
            <h4 className="text-sm font-mono uppercase font-black text-[#E2E8F0] flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#94A3B8]" />
              <span>Cara Kerja Sistem</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.architecture.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#18253D] border border-[#E2E8F0]/30 text-sm sm:text-base text-[#E2E8F0] font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7DD3FC] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* challenges and resolution */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-mono uppercase font-black text-[#E2E8F0] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#38BDF8]" />
              <span>Tantangan Pengerjaan</span>
            </h4>
            <div className="p-4 sm:p-5 rounded-2xl bg-[#1E3050] border-2 border-[#E2E8F0]/30 text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              <p className="font-black text-[#E2E8F0] mb-1">Bagian tersulit:</p>
              <p className="text-[#CBD5E1] font-medium">{project.challenges}</p>
            </div>
          </div>

          {/* technology stack */}
          <div className="space-y-2.5">
            <h4 className="text-sm font-mono uppercase font-black text-[#E2E8F0]">
              Teknologi yang Digunakan
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-sm font-mono font-bold px-3 py-1.5 rounded-xl bg-[#18253D] text-[#E2E8F0] border border-[#E2E8F0]/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* dialog action buttons */}
          <div className="pt-6 border-t-2 border-[#E2E8F0]/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              {/* demo status */}
              {project.isMobileApp && !project.demoUrl ? (
                <div
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#18253D] text-[#1E3A5F] text-sm font-mono font-bold border-2 border-[#38BDF8]/50 opacity-90 cursor-not-allowed"
                  title={project.demoStatusLabel || 'Aplikasi Mobile Native'}
                >
                  <Smartphone className="w-4 h-4 text-[#94A3B8]" />
                  <span>{project.demoStatusLabel || 'Aplikasi Mobile Native (demo/APK tersedia sesuai permintaan)'}</span>
                </div>
              ) : project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#38BDF8] hover:bg-[#18253D] text-[#0B1120] text-sm font-mono font-black border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none transition-all"
                >
                  {project.isMobileApp ? <Smartphone className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                  <span>{project.isMobileApp ? 'Buka Mobile PWA' : 'Kunjungi Demo Langsung'}</span>
                </a>
              ) : null}

              {/* repository button */}
              {project.isPrivateRepo ? (
                <div
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#131C2E] text-[#38BDF8] text-sm font-mono font-bold border-2 border-[#38BDF8]/40 opacity-90 cursor-not-allowed"
                  title="Repositori privat"
                >
                  <Lock className="w-4 h-4 text-[#38BDF8]" />
                  <span>Repositori bersifat privat karena hak cipta institusi dan kerahasiaan data.</span>
                </div>
              ) : project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#18253D] hover:bg-[#1E3050] text-[#E2E8F0] text-sm font-mono font-black border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>Buka Repositori GitHub</span>
                </a>
              ) : null}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#131C2E] hover:bg-[#18253D] text-[#E2E8F0] text-sm font-mono font-black border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] hover:translate-x-0.5 hover:translate-y-0.5 active:shadow-none transition-all cursor-pointer text-center"
            >
              Tutup
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
