import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shell, Waves } from 'lucide-react';

interface FloodActionButtonProps {
  floodState: 'pristine' | 'flooding' | 'flooded' | 'rebuilding';
  rebuildProgress: number;
  onTriggerFlood: () => void;
  onTriggerRebuild: () => void;
}

export const FloodActionButton: React.FC<FloodActionButtonProps> = ({
  floodState,
  rebuildProgress,
  onTriggerFlood,
  onTriggerRebuild
}) => {
  return (
    <div className="flex items-center gap-3 min-h-[42px]">
      <AnimatePresence mode="wait" initial={false}>
        {floodState === 'pristine' && (
          <motion.button
            key="btn-flood-action"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            type="button"
            onClick={onTriggerFlood}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0B1120] text-sm font-mono font-bold shadow-lg shadow-[#0B1120]/20 transition-all cursor-pointer hover:scale-105 active:scale-95 group"
            title="Sapu profil dengan pasang tinggi"
          >
            <Waves className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span>Pasang Tinggi</span>
          </motion.button>
        )}

        {(floodState === 'flooding' || floodState === 'flooded') && (
          <motion.button
            key="btn-rebuild-action"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            type="button"
            disabled={floodState === 'flooding'}
            onClick={onTriggerRebuild}
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#38BDF8] hover:bg-[#38BDF8] text-[#0B1120] text-sm font-mono font-bold shadow-lg shadow-[#0B1120]/25 transition-all cursor-pointer hover:scale-105 active:scale-95 ${
              floodState === 'flooding' ? 'opacity-85 cursor-wait' : ''
            }`}
            title="Pulihkan dan bentuk ulang garis pantai"
          >
            <Shell className="w-4 h-4" />
            <span>Pulihkan Pantai</span>
          </motion.button>
        )}

        {floodState === 'rebuilding' && (
          <motion.div
            key="btn-rebuilding-hud"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="min-w-[220px] rounded-2xl border border-[#24324D] bg-[#131C2E] px-4 py-2.5 shadow-md"
          >
            <div className="flex items-center gap-2.5">
              <Shell className="h-4 w-4 shrink-0 text-[#7DD3FC]" />
              <div className="flex flex-1 items-center justify-between gap-3 text-xs font-mono font-bold text-[#E2E8F0] sm:text-sm">
                <span>Memulihkan pantai</span>
                <span className="text-[#7DD3FC]">{rebuildProgress}%</span>
              </div>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#0B1120]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#7DD3FC] transition-[width] duration-150 ease-linear"
                style={{ width: `${rebuildProgress}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
