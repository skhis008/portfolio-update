import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { profileData } from '../../data/portfolioData';

interface ProfilePhotoCardProps {
  isFlooded: boolean;
}

export const ProfilePhotoCard: React.FC<ProfilePhotoCardProps> = ({ isFlooded }) => {
  const [flipped, setFlipped] = React.useState(false);
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 640 : false;

  return (
    <motion.div
      animate={
        isFlooded
          ? {
              rotate: isMobile ? -5 : -24,
              x: isMobile ? 0 : -32,
              y: isMobile ? 20 : 70,
              scale: isMobile ? 0.98 : 0.94,
              transition: { type: 'spring', stiffness: 160, damping: 22 }
            }
          : {
              rotate: 0,
              x: 0,
              y: 0,
              scale: 1,
              transition: { type: 'spring', stiffness: 170, damping: 28 }
            }
      }
      className="relative w-full flex flex-col items-center lg:items-start gap-4"
    >
      <div className="w-full max-w-[320px] [perspective:1200px]">
        <motion.button
          type="button"
          onClick={() => setFlipped((v) => !v)}
          aria-pressed={flipped}
          aria-label={flipped ? 'Close about me' : 'Open about me'}
          className="relative w-full cursor-pointer text-left [transform-style:preserve-3d]"
          style={{ aspectRatio: '4 / 5.8' }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 rounded-[26px] p-3 bg-[#131C2E] border border-[#24324d] shadow-2xl shadow-[#0B1120]/8 [backface-visibility:hidden] flex flex-col">
            <div className="relative flex-1 w-full rounded-[20px] overflow-hidden bg-[#131C2E] border border-[#24324d] flex items-center justify-center">
              <img
                src={profileData.avatarUrl || '/avatar.svg'}
                alt={profileData.name}
                className="w-full h-full object-cover object-center transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = '/avatar.svg';
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/75 via-transparent to-transparent opacity-65 pointer-events-none" />

              <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-[#131C2E]/90 border border-[#24324d] backdrop-blur-md shadow-sm">
                <div className="text-sm font-bold text-[#E2E8F0]">{profileData.name}</div>
                <div className="text-xs text-[#CBD5E1] font-mono mt-0.5">{profileData.education}</div>
              </div>
            </div>

            <div className="mt-2.5 px-2 flex items-center justify-between text-xs font-mono text-[#CBD5E1]">
              <span>PROFILE PHOTO</span>
              <span>CLICK FOR ABOUT</span>
            </div>
          </div>

          <div className="absolute inset-0 rounded-[26px] p-5 sm:p-6 bg-[#0F172A] border border-[#24324d] shadow-2xl shadow-[#0B1120]/8 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-between overflow-hidden">
            <div>
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#7DD3FC] mb-3">
                About Me
              </p>
              <h3 className="text-xl font-black text-[#E2E8F0] leading-tight mb-4">
                {profileData.name}
              </h3>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#CBD5E1]">
                Hello, I&apos;m Alif, most people call me Rio. I&apos;m a first-year Informatics Engineering student at Universitas Dian Nuswantoro, and I spend most of my free time building web apps, APIs, and AI-powered tools. Lately I&apos;ve been diving deeper into Cyber Security, and I enjoy the challenge of making things both useful and safe.
              </p>
            </div>

            <div className="space-y-2 text-sm font-mono text-[#94A3B8]">
              <p><span className="text-[#7DD3FC]">Location:</span> {profileData.contact.location}</p>
              <p><span className="text-[#7DD3FC]">Focus:</span> Fullstack, AI, Cyber Security</p>
              <p className="pt-3 text-[#CBD5E1]">Click to flip back</p>
            </div>
          </div>
        </motion.button>
      </div>

      {/* Location & Operating Environment */}
      <motion.div
        animate={isFlooded ? { rotate: 12, x: 24, y: 30 } : { rotate: 0, x: 0, y: 0 }}
        className="w-full max-w-[320px] p-3 rounded-2xl bg-[#131C2E] border border-[#24324d] flex items-center justify-between text-xs sm:text-sm font-mono text-[#E2E8F0] shadow-sm"
      >
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#CBD5E1]" />
          <span>Indonesia</span>
        </div>
        <span className="text-[#1E3A5F] font-bold">Linux Enthusiasts</span>
      </motion.div>
    </motion.div>
  );
};
