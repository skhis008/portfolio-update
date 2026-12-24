import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shell } from 'lucide-react';

interface RebuildConstructionOverlayProps {
  isRebuilding: boolean;
  progress: number;
}

const getPhaseLabel = (progress: number): string => {
  if (progress < 35) return 'Air pasang sedang surut';
  if (progress < 75) return 'Meratakan pasir';
  if (progress < 100) return 'Membentuk ulang garis pantai';
  return 'Pantai pulih';
};

export const RebuildConstructionOverlay: React.FC<RebuildConstructionOverlayProps> = ({
  isRebuilding,
  progress
}) => {
  return (
    <AnimatePresence>
      {isRebuilding && (
        <motion.div
          key="shoreline-restore-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-40 overflow-hidden select-none sm:h-48"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-t from-[#38BDF8]/12 via-[#0B1120]/10 to-transparent"
          />

          <motion.div
            animate={{ x: ['-4%', '4%', '-4%'] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-[-10%] bottom-0 h-24 opacity-45 sm:h-28"
          >
            <svg viewBox="0 0 1200 140" fill="none" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M0 82 C180 48 340 104 520 74 C700 44 850 96 1040 64 C1110 52 1160 56 1200 50 L1200 140 L0 140 Z"
                fill="#38BDF8"
                opacity="0.28"
              />
              <path
                d="M0 106 C200 78 380 124 580 98 C760 74 930 118 1100 92 C1140 86 1170 88 1200 84 L1200 140 L0 140 Z"
                fill="#7DD3FC"
                opacity="0.18"
              />
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}
            role="status"
            aria-live="polite"
            className="absolute bottom-4 right-4 w-[min(17rem,calc(100%-2rem))] rounded-2xl border border-[#38BDF8]/30 bg-[#0D1828]/95 p-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.4)] sm:bottom-6 sm:right-8"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#7DD3FC]">
                <Shell className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#7DD3FC]">
                    Memulihkan pantai
                  </span>
                  <span className="text-xs font-mono font-bold text-[#E2E8F0]">{progress}%</span>
                </div>
                <div className="mt-0.5 truncate text-xs font-medium text-[#94A3B8]">
                  {getPhaseLabel(progress)}
                </div>
              </div>
            </div>

            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[#0B1120]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] transition-[width] duration-150 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
