import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, type Variants } from 'framer-motion';
import { ProfilePhotoCard } from './ProfilePhotoCard';
import { ArchitectureStage } from './ArchitectureStage';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05
    }
  }
};

const perspectiveCardVariants: Variants = {
  hidden: {
    opacity: 0,
    rotateX: 18,
    rotateY: -6,
    scale: 0.91,
    y: 45,
    filter: 'blur(5px)'
  },
  visible: {
    opacity: 1,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      type: 'spring' as const,
      stiffness: 170,
      damping: 26,
      mass: 0.85
    }
  }
};

const headerRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
    rotateX: 12,
    filter: 'blur(4px)'
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: 'blur(0px)',
    transition: {
      type: 'spring' as const,
      stiffness: 160,
      damping: 28
    }
  }
};

export const EditorialProfile: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.1,
    restDelta: 0.001
  });

  const scrollParallaxLeft = useTransform(smoothScroll, [0, 1], [30, -25]);
  const scrollParallaxRight = useTransform(smoothScroll, [0, 1], [50, -35]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative pt-16 pb-20 sm:pt-20 sm:pb-20 overflow-hidden select-none"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.18 }}
        className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          variants={headerRevealVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#24324d]"
        >
          <div className="max-w-2xl">
            <span className="text-sm font-mono font-bold uppercase tracking-[0.25em] text-[#CBD5E1] block mb-2">
              A Little About Me
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#E2E8F0] tracking-tight leading-[1.08]">
              Fullstack &amp; AI Engineer • Cyber Security
            </h2>
          </div>

        </motion.div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <motion.div
            variants={perspectiveCardVariants}
            style={{ y: scrollParallaxLeft }}
            className="lg:col-span-5 relative z-10"
          >
            <ProfilePhotoCard isFlooded={false} />
          </motion.div>

          <motion.div
            variants={perspectiveCardVariants}
            style={{ y: scrollParallaxRight }}
            className="lg:col-span-7 relative z-10"
          >
            <ArchitectureStage isFlooded={false} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
