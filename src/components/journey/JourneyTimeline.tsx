import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  GraduationCap,
  Layers,
  Rocket,
  ShieldCheck,
  Calendar,
  CheckCircle2,
  Compass,
  Briefcase
} from 'lucide-react';
import { experienceData } from '../../data/portfolioData';
import type { ExperienceItem } from '../../types/portfolio';

const categoryConfig: Record<
  string,
  {
    icon: React.FC<{ className?: string }>;
    nodeBg: string;
    nodeText: string;
    tagBg: string;
    tagText: string;
    tagBorder: string;
  }
> = {
  education: {
    icon: GraduationCap,
    nodeBg: 'bg-[#7DD3FC]',
    nodeText: 'text-[#0B1120]',
    tagBg: 'bg-[#7DD3FC]',
    tagText: 'text-[#0B1120]',
    tagBorder: 'border-[#E2E8F0]'
  },
  work: {
    icon: Briefcase,
    nodeBg: 'bg-[#E2E8F0]',
    nodeText: 'text-[#0B1120]',
    tagBg: 'bg-[#24324d]',
    tagText: 'text-[#E2E8F0]',
    tagBorder: 'border-[#E2E8F0]'
  },
  bootcamp: {
    icon: Layers,
    nodeBg: 'bg-[#38BDF8]',
    nodeText: 'text-[#0B1120]',
    tagBg: 'bg-[#18253D]',
    tagText: 'text-[#94A3B8]',
    tagBorder: 'border-[#E2E8F0]'
  },
  project: {
    icon: Rocket,
    nodeBg: 'bg-[#38BDF8]',
    nodeText: 'text-[#0B1120]',
    tagBg: 'bg-[#1E3050]',
    tagText: 'text-[#7DD3FC]',
    tagBorder: 'border-[#E2E8F0]'
  },
  security: {
    icon: ShieldCheck,
    nodeBg: 'bg-[#38BDF8]',
    nodeText: 'text-[#0B1120]',
    tagBg: 'bg-[#131C2E]',
    tagText: 'text-[#38BDF8]',
    tagBorder: 'border-[#E2E8F0]'
  }
};

export const JourneyTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // scroll progress tracker
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 80%']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.22,
    restDelta: 0.0005
  });

  return (
    <section id="journey" ref={containerRef} className="relative z-20 -mt-1 w-full select-none overflow-hidden py-28 text-[#E2E8F0]">
      {/* orbital beacon */}
      <motion.div
        animate={{ rotate: [-8, 8, -8], y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 6.0, ease: 'easeInOut' }}
        className="absolute top-24 right-8 sm:right-24 z-10 pointer-events-none opacity-95"
      >
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_18px_rgba(56,189,248,0.5)]">
          <circle cx="30" cy="30" r="10" fill="#38BDF8" stroke="#E2E8F0" strokeWidth="2" />
          <circle cx="26" cy="26" r="3" fill="#94A3B8" opacity="0.8" />
          <ellipse cx="30" cy="30" rx="25" ry="8" stroke="#38BDF8" strokeWidth="2.5" transform="rotate(24 30 30)" />
          <ellipse cx="30" cy="30" rx="25" ry="8" stroke="#7DD3FC" strokeWidth="1.4" transform="rotate(-24 30 30)" />
          <circle cx="51" cy="18" r="2.5" fill="#CBD5E1" />
          <circle cx="9" cy="42" r="2" fill="#7DD3FC" />
        </svg>
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-12 space-y-8 sm:space-y-12">
        {/* header dock */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="p-4 sm:p-8 rounded-2xl sm:rounded-[32px] bg-[#131C2E] border-2 sm:border-3 border-[#E2E8F0] shadow-[4px_4px_0px_#0B1120] sm:shadow-[6px_6px_0px_#0B1120] space-y-2.5 sm:space-y-3"
        >
          <div className="flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-xl bg-[#7DD3FC] text-[#0B1120] text-sm font-mono font-black border-2 border-[#E2E8F0] shadow-[2px_2px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] w-fit">
            <Compass className="w-3.5 h-3.5" />
            <span>PERJALANAN SAYA</span>
          </div>

          <div className="space-y-1 sm:space-y-1.5">
            <h2 className="text-2xl sm:text-5xl lg:text-6xl font-black text-[#E2E8F0] tracking-tight leading-[1.08]">
              Bagaimana Saya Sampai di Sini
            </h2>
            <p className="text-sm sm:text-lg font-medium text-[#CBD5E1] max-w-2xl leading-relaxed">
              Dari menulis baris HTML pertama di bangku SMK hingga membangun website fullstack di UDINUS.
            </p>
          </div>
        </motion.div>

        {/* timeline track */}
        <div className="relative pl-11 sm:pl-20 space-y-7 sm:space-y-12">
          {/* background track */}
          <div className="absolute top-5 sm:top-6 bottom-5 sm:bottom-6 left-4 sm:left-7 -translate-x-1/2 w-2.5 sm:w-3.5 bg-black/30 rounded-full overflow-hidden border-2 border-white/50 shadow-inner z-0">
            {/* vertical progress */}
            <motion.div
              style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
              className="w-full h-full bg-gradient-to-b from-[#7DD3FC] via-[#38BDF8] via-[#38BDF8] to-[#38BDF8] rounded-full shadow-[0_0_16px_rgba(56,189,248,0.9)]"
            />
          </div>

          {experienceData.map((item: ExperienceItem, idx: number) => {
            const config = categoryConfig[item.category || 'education'] || categoryConfig.education;
            const Icon = config.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.07, 0.21),
                  ease: [0.22, 1, 0.36, 1]
                }}
                className="relative group"
              >
                {/* timeline node icon */}
                <div
                  className={`absolute left-[-28px] sm:left-[-52px] -translate-x-1/2 top-4 sm:top-6 w-9 h-9 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl border-2 border-[#E2E8F0] ${config.nodeBg} ${config.nodeText} flex items-center justify-center shadow-[2px_2px_0px_#0B1120] sm:shadow-[3px_3px_0px_#0B1120] group-hover:scale-110 transition-transform z-10`}
                >
                  <Icon className="w-4 h-4 sm:w-6 sm:h-6" />
                </div>

                {/* milestone card */}
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 30, mass: 0.5 }}
                  className="p-4 sm:p-8 rounded-2xl sm:rounded-[32px] bg-[#131C2E] border-2 sm:border-3 border-[#E2E8F0] shadow-[4px_4px_0px_#0B1120] sm:shadow-[6px_6px_0px_#0B1120] hover:shadow-[5px_5px_0px_#0B1120] transition-shadow duration-300 space-y-3 sm:space-y-4 cursor-default"
                >
                  {/* card top badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 pb-3 sm:pb-4 border-b-2 border-[#E2E8F0]/10">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs sm:text-sm font-mono font-black uppercase px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg sm:rounded-xl border-2 ${config.tagBg} ${config.tagBorder} ${config.tagText} shadow-[1.5px_1.5px_0px_#0B1120] sm:shadow-[2px_2px_0px_#0B1120]`}
                      >
                        {item.badge || item.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-lg sm:rounded-xl bg-[#18253D] border-2 border-[#E2E8F0] text-xs sm:text-sm font-mono font-black text-[#E2E8F0] shadow-[1.5px_1.5px_0px_#0B1120] sm:shadow-[2px_2px_0px_#0B1120]">
                      <Calendar className="w-3.5 h-3.5 text-[#94A3B8]" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* role and organization */}
                  <div>
                    <h3 className="text-lg sm:text-2xl font-black text-[#E2E8F0] tracking-tight group-hover:text-[#94A3B8] transition-colors">
                      {item.role}
                    </h3>
                    <div className="text-sm sm:text-base font-mono font-bold text-[#38BDF8] mt-0.5 sm:mt-1">
                      {item.organization}
                    </div>
                  </div>

                  {/* narrative description */}
                  <p className="text-sm sm:text-lg font-medium text-[#CBD5E1] leading-relaxed">
                    {item.description}
                  </p>

                  {/* key highlights */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div className="p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#18253D]/80 border border-[#E2E8F0]/20 sm:border-2 sm:border-[#E2E8F0]/15 space-y-1.5 sm:space-y-2">
                      <div className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-[#CBD5E1]">
                        Poin Utama &amp; Fokus
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                        {item.highlights.map((hl, hIdx) => (
                          <div
                            key={hIdx}
                            className="flex items-start gap-1.5 sm:gap-2 text-sm font-bold text-[#CBD5E1] leading-tight"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7DD3FC] shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* skills and tech tags */}
                  <div className="pt-1 sm:pt-2 flex flex-wrap gap-1.5 sm:gap-2">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs sm:text-sm font-mono font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg sm:rounded-xl bg-[#18253D] hover:bg-[#1E3A5F] text-[#E2E8F0] border border-[#E2E8F0] transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
