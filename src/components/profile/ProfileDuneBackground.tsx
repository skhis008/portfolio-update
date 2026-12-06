import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProfileDuneBackgroundProps {
  isFlooded: boolean;
}

export const ProfileDuneBackground: React.FC<ProfileDuneBackgroundProps> = ({ isFlooded }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-full opacity-80"
        >
          <defs>
            <linearGradient id="profileTerrain1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E3050" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#18253D" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#131C2E" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="profileTerrain2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isFlooded ? '#1E3A5F' : '#1E3050'} stopOpacity="0.6" />
              <stop offset="55%" stopColor={isFlooded ? '#162033' : '#1E3050'} stopOpacity="0.75" />
              <stop offset="100%" stopColor="#131C2E" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="profileTerrain3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isFlooded ? '#38BDF8' : '#1E3A5F'} stopOpacity="0.35" />
              <stop offset="60%" stopColor={isFlooded ? '#1E3050' : '#162033'} stopOpacity="0.5" />
              <stop offset="100%" stopColor="#0B1120" stopOpacity="0.7" />
            </linearGradient>
            <filter id="profileTerrainFeather" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          <path
            d="M-100,80 Q420,220 880,100 T1540,180 L1540,900 L-100,900 Z"
            fill="url(#profileTerrain1)"
            filter="url(#profileTerrainFeather)"
          />
          <path
            d="M-100,280 Q520,420 1020,260 T1540,380 L1540,900 L-100,900 Z"
            fill="url(#profileTerrain2)"
            filter="url(#profileTerrainFeather)"
          />
          <path
            d="M-100,520 Q360,660 920,480 T1540,620 L1540,900 L-100,900 Z"
            fill="url(#profileTerrain3)"
            filter="url(#profileTerrainFeather)"
          />
        </svg>
      </div>

      <svg
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-25"
      >
        <path d="M0,140 Q460,250 940,160 T1440,240" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="6 8" />
        <path d="M0,340 Q560,460 1040,320 T1440,420" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="8 10" />
        <path d="M0,580 Q400,680 960,540 T1440,640" stroke="#7DD3FC" strokeWidth="1.5" />
      </svg>

      {isFlooded && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 pointer-events-none"
        >
          <svg viewBox="0 0 1440 900" fill="none" className="w-full h-full">
            <g stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.6">
              <path d="M120,680 Q180,695 240,670 T320,710" />
              <path d="M720,720 Q800,750 880,715 T960,760" />
              <path d="M450,780 Q520,810 590,790" />
            </g>

            <ellipse cx="380" cy="540" rx="160" ry="40" fill="#38BDF8" opacity="0.22" />
            <ellipse cx="960" cy="610" rx="210" ry="45" fill="#38BDF8" opacity="0.28" />
            <ellipse cx="200" cy="730" rx="125" ry="30" fill="#7DD3FC" opacity="0.22" />
            <ellipse cx="720" cy="780" rx="140" ry="32" fill="#38BDF8" opacity="0.18" />

            <circle cx="380" cy="540" r="18" fill="none" stroke="#CBD5E1" strokeWidth="2" opacity="0.5" />
            <circle cx="960" cy="610" r="26" fill="none" stroke="#7DD3FC" strokeWidth="2" opacity="0.45" />
            <circle cx="200" cy="730" r="12" fill="none" stroke="#CBD5E1" strokeWidth="2" opacity="0.45" />
          </svg>
        </motion.div>
      )}

      <div className="absolute bottom-16 right-10 sm:right-28 opacity-90 pointer-events-none">
        <AnimatePresence mode="wait">
          {!isFlooded ? (
            <motion.div
              key="base-intact"
              initial={{ scale: 0.8, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 15, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 170, damping: 26 }}
            >
              <svg width="130" height="105" viewBox="0 0 130 105" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
                <ellipse cx="65" cy="94" rx="56" ry="9" fill="#1E3050" />
                <path d="M18 88 L112 88 L106 96 L24 96 Z" fill="#18253D" stroke="#1E3A5F" strokeWidth="1.6" />
                <path d="M30 86 C30 54 100 54 100 86 Z" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="2" />
                <path d="M38 84 C38 62 92 62 92 84 Z" fill="#131C2E" stroke="#38BDF8" strokeWidth="1.6" />
                <path d="M44 82 C44 68 86 68 86 82" stroke="#38BDF8" strokeWidth="1.5" opacity="0.7" />
                <rect x="57" y="72" width="16" height="14" rx="3" fill="#18253D" stroke="#38BDF8" strokeWidth="1.2" />
                <circle cx="61" cy="78" r="2" fill="#38BDF8" />
                <circle cx="69" cy="78" r="2" fill="#7DD3FC" />

                <rect x="93" y="58" width="26" height="8" rx="2" fill="#38BDF8" stroke="#1E3A5F" strokeWidth="1.2" transform="rotate(-12 93 58)" />
                <line x1="106" y1="82" x2="106" y2="62" stroke="#CBD5E1" strokeWidth="2" />
                <circle cx="106" cy="58" r="3" fill="#7DD3FC" />

                <line x1="65" y1="58" x2="65" y2="42" stroke="#CBD5E1" strokeWidth="2" />
                <path d="M65 42 L78 36 L65 30 Z" fill="#7DD3FC" stroke="#1E3A5F" strokeWidth="1.2" />
              </svg>
            </motion.div>
          ) : (
            <motion.div
              key="base-collapsed"
              initial={{ scale: 0.8, y: -10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: -10, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 160, damping: 26 }}
            >
              <svg width="130" height="105" viewBox="0 0 130 105" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
                <ellipse cx="65" cy="92" rx="58" ry="12" fill="#1E3050" />
                <path d="M12 94 Q65 54 118 94 Z" fill="#1E3050" stroke="#1E3A5F" strokeWidth="2" />
                <path d="M34 94 Q65 66 96 94 Z" fill="#1E3050" />
                <line x1="52" y1="62" x2="78" y2="86" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
                <polygon points="78,86 94,80 86,96" fill="#7DD3FC" stroke="#38BDF8" strokeWidth="1.2" />
                <rect x="30" y="82" width="16" height="7" rx="2" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1" transform="rotate(-18 30 82)" />
                <circle cx="96" cy="76" r="4" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        animate={isFlooded ? { rotate: 215, x: 25, y: 35 } : { rotate: [-3, 3, -3], x: 0, y: [0, -3, 0] }}
        transition={{ repeat: isFlooded ? 0 : Infinity, duration: isFlooded ? 0.6 : 6, ease: 'easeInOut' }}
        className="absolute top-24 right-12 sm:right-32 opacity-80"
      >
        <svg width="42" height="42" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          <path
            d="M22 2 L26 15 L39 12 L30 22 L37 34 L24 29 L16 40 L16 27 L5 21 L17 16 Z"
            fill="#7DD3FC"
            stroke="#7DD3FC"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="22" cy="22" r="2.5" fill="#E2E8F0" />
          <circle cx="24" cy="14" r="1" fill="#FFFFFF" />
          <circle cx="31" cy="22" r="1" fill="#FFFFFF" />
          <circle cx="27" cy="28" r="1" fill="#FFFFFF" />
          <circle cx="17" cy="27" r="1" fill="#FFFFFF" />
        </svg>
      </motion.div>

      <motion.div
        animate={isFlooded ? { rotate: 85, x: -35, y: 40 } : { rotate: 12, x: 0, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-1/2 left-8 sm:left-20 opacity-75"
      >
        <svg width="40" height="34" viewBox="0 0 44 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
          <path
            d="M22 3 C31 3, 39 11, 39 21 C39 29, 31 31, 22 31 C13 31, 5 29, 5 21 C5 11, 13 3, 22 3 Z"
            fill="#18253D"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          <path d="M22 4 L22 30 M22 4 L15 28 M22 4 L29 28" stroke="#38BDF8" strokeWidth="1.2" opacity="0.8" />
          <circle cx="22" cy="20" r="5" fill="#131C2E" stroke="#7DD3FC" strokeWidth="1.4" />
          <circle cx="22" cy="20" r="1.6" fill="#38BDF8" />
        </svg>
      </motion.div>
    </div>
  );
};
