import React from 'react';
import { motion } from 'framer-motion';

export const BeachDecorations: React.FC = () => {
  return (
    <div className="absolute inset-x-0 bottom-0 h-64 z-20 pointer-events-none overflow-hidden select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute left-1 sm:left-6 md:left-10 bottom-2 sm:bottom-4 pointer-events-auto cursor-pointer group scale-[0.62] sm:scale-[0.85] md:scale-100 origin-bottom-left"
      >
        <motion.div
          animate={{ y: [0, -4, 0], rotate: [-0.5, 0.5, -0.5] }}
          transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
          className="relative"
        >
          <div className="absolute bottom-1 left-6 w-24 h-6 bg-[#38BDF8]/30 rounded-full blur-md" />

          <svg width="130" height="150" viewBox="0 0 130 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
            <defs>
              <linearGradient id="rocketBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F1F5F9" />
                <stop offset="55%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
              <linearGradient id="rocketFlame" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
            </defs>

            <ellipse cx="65" cy="140" rx="36" ry="7" fill="#1E3050" />
            <path d="M39 136 L91 136 L84 144 L46 144 Z" fill="#18253D" stroke="#1E3050" strokeWidth="1.5" />

            <motion.path
              d="M52 112 L65 148 L78 112 Z"
              fill="url(#rocketFlame)"
              animate={{ opacity: [0.55, 1, 0.55], scaleY: [0.9, 1.15, 0.9] }}
              transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
              style={{ transformOrigin: '65px 112px' }}
            />

            <path d="M50 52 C50 36 57 24 65 16 C73 24 80 36 80 52 L80 112 L50 112 Z" fill="url(#rocketBody)" stroke="#CBD5E1" strokeWidth="2" />
            <path d="M50 80 L80 80" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="65" cy="66" r="9" fill="#131C2E" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="65" cy="66" r="4" fill="#38BDF8" opacity="0.8" />
            <path d="M50 60 L36 86 L50 100 Z" fill="#38BDF8" stroke="#1E3A5F" strokeWidth="1.6" />
            <path d="M80 60 L94 86 L80 100 Z" fill="#38BDF8" stroke="#1E3A5F" strokeWidth="1.6" />

            <path d="M57 112 L65 126 L73 112" stroke="#1E3050" strokeWidth="3" fill="none" />
          </svg>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className="flex absolute left-1/2 -translate-x-1/2 bottom-7 sm:bottom-12 md:bottom-16 pointer-events-auto flex-col items-center group cursor-pointer scale-[0.58] sm:scale-[0.78] md:scale-100 origin-bottom"
      >
        <div className="relative">
          <div className="absolute bottom-0 left-2 w-80 h-10 bg-[#38BDF8]/15 rounded-full blur-lg" />

          <svg width="360" height="150" viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
            <defs>
              <radialGradient id="planetGrad" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#94A3B8" />
                <stop offset="55%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#1E3050" />
              </radialGradient>
              <linearGradient id="planetRing" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            <ellipse cx="180" cy="136" rx="120" ry="8" fill="#1E3050" opacity="0.5" />

            <circle cx="180" cy="78" r="52" fill="url(#planetGrad)" stroke="#1E3050" strokeWidth="2" />
            <path d="M140 58 Q160 44 188 48" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
            <circle cx="163" cy="72" r="7" fill="#1E3A5F" opacity="0.5" />
            <circle cx="198" cy="94" r="5" fill="#1E3A5F" opacity="0.45" />
            <circle cx="188" cy="58" r="3.5" fill="#1E3A5F" opacity="0.4" />

            <ellipse cx="180" cy="82" rx="92" ry="18" fill="none" stroke="url(#planetRing)" strokeWidth="7" transform="rotate(-14 180 82)" />
            <ellipse cx="180" cy="82" rx="92" ry="18" fill="none" stroke="#131C2E" strokeWidth="1.5" transform="rotate(-14 180 82)" opacity="0.7" />

            <circle cx="264" cy="52" r="9" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1.4" />
            <circle cx="261" cy="50" r="2" fill="#94A3B8" />
            <circle cx="267" cy="55" r="1.5" fill="#94A3B8" />

            <g transform="translate(74, 26)">
              <rect x="-12" y="-5" width="24" height="10" rx="2" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1.2" />
              <rect x="-18" y="-11" width="12" height="8" rx="1" fill="#38BDF8" stroke="#38BDF8" strokeWidth="1" />
              <rect x="6" y="-11" width="12" height="8" rx="1" fill="#38BDF8" stroke="#38BDF8" strokeWidth="1" />
              <line x1="0" y1="5" x2="0" y2="14" stroke="#38BDF8" strokeWidth="1.5" />
            </g>

            <circle cx="92" cy="110" r="1.4" fill="#FFFFFF" />
            <circle cx="127" cy="34" r="1.2" fill="#FFFFFF" />
            <circle cx="236" cy="24" r="1.6" fill="#FFFFFF" />
            <circle cx="284" cy="102" r="1.2" fill="#FFFFFF" />
          </svg>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="absolute right-1 sm:right-6 md:right-12 bottom-2 sm:bottom-4 pointer-events-auto flex items-end gap-1.5 sm:gap-2.5 md:gap-3 scale-[0.62] sm:scale-[0.85] md:scale-100 origin-bottom-right"
      >
        <motion.div
          whileHover={{ rotate: -12, y: -4 }}
          className="cursor-pointer select-none"
        >
          <div className="w-8 h-2 bg-[#38BDF8]/25 rounded-full blur-sm translate-y-1" />
          <svg width="44" height="88" viewBox="0 0 44 88" fill="none" xmlns="http://www.w3.org/2000/svg" className="-rotate-6 drop-shadow-md">
            <line x1="22" y1="8" x2="22" y2="82" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
            <path d="M22 12 C36 12 40 22 36 32" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M22 18 C10 18 6 28 10 38" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" fill="none" />
            <circle cx="22" cy="8" r="3.5" fill="#7DD3FC" />
            <rect x="14" y="82" width="16" height="4" rx="2" fill="#1E3050" />
          </svg>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05, y: -2 }}
          className="cursor-pointer select-none relative mb-1"
        >
          <div className="absolute -bottom-1 left-2 w-24 h-4 bg-[#38BDF8]/25 rounded-full blur-md" />
          <svg width="96" height="52" viewBox="0 0 96 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
            <ellipse cx="48" cy="46" rx="34" ry="5" fill="#1E3050" />
            <path d="M26 30 L66 30 L56 44 L36 44 Z" fill="#18253D" stroke="#1E3050" strokeWidth="1.5" />
            <path d="M36 30 L44 18 L52 18 L60 30 Z" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1.4" />
            <circle cx="48" cy="23" r="3" fill="#38BDF8" />
            <line x1="48" y1="18" x2="48" y2="8" stroke="#CBD5E1" strokeWidth="1.6" />
            <circle cx="48" cy="7" r="2" fill="#7DD3FC" />
            <path d="M30 36 L20 44 M66 36 L76 44" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.div>

        <motion.div
          whileHover={{ rotate: 4, scale: 1.05 }}
          className="cursor-pointer select-none relative"
        >
          <div className="absolute -bottom-1 left-4 w-24 h-7 bg-[#38BDF8]/25 rounded-full blur-md" />
          <svg width="94" height="112" viewBox="0 0 94 112" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg">
            <ellipse cx="47" cy="104" rx="28" ry="5" fill="#1E3050" />
            <circle cx="47" cy="38" r="25" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="47" cy="38" r="18" fill="#131C2E" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="39" cy="34" r="4" fill="#38BDF8" />
            <circle cx="55" cy="34" r="4" fill="#38BDF8" />
            <path d="M40 45 Q47 50 54 45" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" fill="none" />
            <rect x="31" y="62" width="32" height="34" rx="12" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="2" />
            <rect x="38" y="70" width="18" height="12" rx="4" fill="#18253D" stroke="#38BDF8" strokeWidth="1.2" />
            <circle cx="43" cy="76" r="2" fill="#38BDF8" />
            <circle cx="51" cy="76" r="2" fill="#7DD3FC" />
            <rect x="22" y="66" width="9" height="18" rx="4" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1.4" />
            <rect x="63" y="66" width="9" height="18" rx="4" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1.4" />
            <rect x="36" y="94" width="9" height="12" rx="4" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1.4" />
            <rect x="49" y="94" width="9" height="12" rx="4" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1.4" />
            <line x1="18" y1="104" x2="18" y2="72" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
            <path d="M18 72 L6 62 L30 62 Z" fill="#7DD3FC" stroke="#7DD3FC" strokeWidth="1.4" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
};
