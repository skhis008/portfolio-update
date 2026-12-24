import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BrandLogo } from '../common/BrandLogo';

interface WelcomeAnimationProps {
  onComplete: () => void;
}

export const WelcomeAnimation = ({ onComplete }: WelcomeAnimationProps) => {
  const [phase, setPhase] = useState<'boot' | 'ready' | 'exit'>('boot');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('ready'), 700);
    const t2 = setTimeout(() => setPhase('exit'), 1750);
    const t3 = setTimeout(onComplete, 2200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  const statusLabel =
    phase === 'boot' ? 'Memuat' : phase === 'ready' ? 'Menyiapkan' : 'Selamat Datang';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'exit' ? 0 : 1 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className="space-bg fixed inset-0 z-50 overflow-hidden text-[#E6F4FF] pointer-events-auto select-none"
      aria-label="Memuat portofolio"
      aria-live="polite"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-transparent" />

      <div className="relative z-10 flex min-h-full items-center justify-center px-5 py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex w-full max-w-xl flex-col items-center text-center"
        >
          <motion.div
            animate={phase === 'exit' ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="mb-7"
          >
            <BrandLogo size="xl" />
          </motion.div>

          <h1 className="max-w-xl text-[clamp(1.45rem,6.2vw,3.5rem)] font-black uppercase leading-[1.05] tracking-[0.08em] text-[#F2FAFF] sm:tracking-[0.14em]">
            Alif Fahri Octavianto
          </h1>
          <p className="mt-3 text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#8EAEC9] sm:text-sm">
            Fullstack Developer &amp; AI Engineer Enthusiats
          </p>

          <div className="mt-9 w-full max-w-sm">
            <div className="mb-2 flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-[#8EAEC9]">
              <span className="inline-flex items-center gap-2">
                <motion.span
                  animate={{ opacity: [0.35, 1, 0.35] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
                />
                {statusLabel}
              </span>
              <span>2026</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-[#0B1A31]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: phase === 'boot' ? 0.62 : 1 }}
                transition={{ duration: phase === 'boot' ? 0.7 : 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left rounded-full bg-gradient-to-r from-[#38BDF8] via-[#7DD3FC] to-[#DDF4FF]"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="absolute right-4 top-4 z-20 rounded-lg border border-[#17304F] bg-[#081224]/90 px-3.5 py-2 text-xs font-mono font-bold text-[#BFE9FF] transition-colors hover:border-[#38BDF8]/60 hover:text-[#E6F4FF] cursor-pointer sm:right-6 sm:top-6 sm:text-sm"
      >
        Lewati
      </button>
    </motion.div>
  );
};
