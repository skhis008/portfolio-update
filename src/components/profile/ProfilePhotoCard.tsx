import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { profileData } from '../../data/portfolioData';
import { useCardTilt } from '../../hooks/useCardTilt';

interface ProfilePhotoCardProps {
  isFlooded: boolean;
}

export const ProfilePhotoCard: React.FC<ProfilePhotoCardProps> = ({ isFlooded }) => {
  const { tiltProps } = useCardTilt(6);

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
      <div
        {...tiltProps}
        className="relative w-full max-w-[320px] rounded-[26px] p-3 bg-[#131C2E] border border-[#24324d] shadow-2xl shadow-[#0B1120]/8 group cursor-pointer"
      >
        <div className="relative aspect-[4/5] w-full rounded-[20px] overflow-hidden bg-[#131C2E] border border-[#24324d] flex items-center justify-center">
          <img
            src={profileData.avatarUrl || '/avatar.svg'}
            alt={profileData.name}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = '/avatar.svg';
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/75 via-transparent to-transparent opacity-65 pointer-events-none" />

          <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-[#131C2E]/90 border border-[#24324d] backdrop-blur-md shadow-sm">
            <div className="text-sm font-bold text-[#E2E8F0]">
              {profileData.name}
            </div>
            <div className="text-xs text-[#CBD5E1] font-mono mt-0.5">
              {profileData.education}
            </div>
          </div>
        </div>

        <div className="mt-2.5 px-2 flex items-center justify-between text-xs font-mono text-[#CBD5E1]">
          <span>PROFILE PHOTO</span>
          <span>ALIF FAHRI OCTAVIANTO</span>
        </div>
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
