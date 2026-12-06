import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface FloodWaveOverlayProps {
  isFlooding: boolean;
}

export const FloodWaveOverlay: React.FC<FloodWaveOverlayProps> = ({ isFlooding }) => {
  const [mounted] = useState(() => typeof document !== 'undefined');
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 640 : false;

  if (!mounted || typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isFlooding && (
        <div className="fixed inset-0 z-[95] pointer-events-none overflow-hidden select-none">
          <motion.div
            initial={{ x: '-130%' }}
            animate={{ x: '135%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: isMobile ? 1.8 : 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-y-0 flex w-[175%] items-center overflow-visible will-change-transform sm:w-[135%]"
          >
            <div className="relative w-full h-full">
              <svg
                viewBox="0 0 1000 900"
                fill="none"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-[0_0_45px_rgba(56,189,248,0.65)]"
              >
                <defs>
                  <linearGradient id="solarStormGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#0B1120" stopOpacity="0.9" />
                    <stop offset="55%" stopColor="#1E3A5F" stopOpacity="0.88" />
                    <stop offset="82%" stopColor="#38BDF8" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.94" />
                  </linearGradient>

                  <linearGradient id="solarCrestGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
                    <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.98" />
                  </linearGradient>

                  <linearGradient id="solarEdgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.85" />
                    <stop offset="55%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
                  </linearGradient>
                </defs>

                <path
                  d="M0,0 L720,0 C820,120 740,240 840,360 C920,460 760,580 870,700 C940,780 820,860 860,900 L0,900 Z"
                  fill="url(#solarStormGrad)"
                />

                <path
                  d="M0,0 L760,0 C860,130 780,260 880,380 C950,470 800,600 910,720 C970,790 860,860 900,900 L0,900 Z"
                  fill="url(#solarCrestGrad)"
                  opacity="0.9"
                />

                <path
                  d="M740,0 C840,110 770,220 870,350 C940,440 790,560 900,680 C960,760 850,840 890,900 L930,900 C890,830 990,750 930,670 C830,550 970,430 890,330 C800,210 870,100 780,0 Z"
                  fill="url(#solarEdgeGrad)"
                  opacity="0.9"
                />

                {[
                  [875, 80, 12],
                  [890, 140, 18],
                  [860, 210, 14],
                  [910, 290, 22],
                  [930, 370, 26],
                  [885, 460, 20],
                  [940, 540, 24],
                  [920, 640, 22],
                  [955, 720, 20],
                  [915, 810, 18],
                  [935, 870, 14]
                ].map(([cx, cy, r], i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? '#FFFFFF' : '#CBD5E1'} opacity="0.9" />
                ))}
              </svg>

              <div className="absolute right-0 inset-y-0 w-36 overflow-visible pointer-events-none">
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 0, y: (i * 83) % 850 }}
                    animate={{
                      opacity: [0, 1, 0],
                      x: [0, 45 + ((i * 13) % 65)],
                      y: [((i * 83) % 850), ((i * 83) % 850) + (i % 2 === 0 ? -28 : 28)]
                    }}
                    transition={{
                      duration: 0.85,
                      repeat: Infinity,
                      delay: (i * 0.08) % 0.9
                    }}
                    className={`absolute rounded-full shadow-lg blur-[0.4px] ${
                      i % 3 === 0 ? 'w-2.5 h-2.5 bg-[#7DD3FC]' : 'w-3.5 h-3.5 bg-[#CBD5E1]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};
