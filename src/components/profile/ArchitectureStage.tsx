import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Code2 } from 'lucide-react';

interface ArchitectureStageProps {
  isFlooded: boolean;
}

export const ArchitectureStage: React.FC<ArchitectureStageProps> = ({ isFlooded }) => {
  const [activePillar, setActivePillar] = useState<number>(0);

  const pillars = [
    {
      id: 'web',
      icon: <Code2 className="w-5 h-5 text-[#1E3A5F]" />,
      title: 'Fullstack Developer',
      subtitle: 'Backend Gin & Ekosistem React Modern',
      desc: 'Saya terbiasa mengembangkan aplikasi web secara menyeluruh, mulai dari sisi backend menggunakan Go, Gin, dan FastAPI hingga pengembangan frontend dengan React, Next.js, Nuxt.js, dan TypeScript. Memiliki pemahaman dalam perancangan database, optimasi query, integrasi API, serta pengembangan antarmuka yang responsif, intuitif, dan konsisten di berbagai perangkat.',
      tags: ['Gin', 'Go', 'Rust', 'React', 'Next.js', 'Nuxt.js', 'TypeScript', 'PostgreSQL', 'MySQL']
    },
    {
      id: 'mobile',
      icon: <Cpu className="w-5 h-5 text-[#1E3A5F]" />,
      title: 'Aplikasi Mobile',
      subtitle: 'Satu Kode untuk Android & iOS',
      desc: 'mempelajari pengembangan aplikasi mobile lintas platform menggunakan Flutter dan Dart. Berfokus pada pemahaman pengelolaan alur data, integrasi API, penyimpanan data lokal dan cloud, serta pengembangan antarmuka yang responsif dan fungsional untuk perangkat Android dan iOS.',
      tags: ['Flutter', 'Dart SDK', 'Arsitektur Mobile', 'State Management', 'REST APIs', 'Supabase']
    },
    {
      id: 'linux',
      icon: <Terminal className="w-5 h-5 text-[#1E3A5F]" />,
      title: 'Alur Kerja Linux & Server',
      subtitle: 'Debian & Arch Linux',
      desc: 'Menggunakan Linux (Debian dan Arch) sebagai sistem operasi untuk kebutuhan pengembangan. Memiliki pemahaman dalam pengelolaan lingkungan Linux, penggunaan Docker untuk menjalankan aplikasi, otomatisasi tugas menggunakan Bash, serta kolaborasi dan pengelolaan kode proyek menggunakan Git.',
      tags: ['Arch Linux', 'Debian Server', 'Docker', 'Git Branching', 'Bash CLI']
    }
  ];

  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 640 : false;

  return (
    <motion.div
      animate={
        isFlooded
          ? {
            rotate: isMobile ? 3 : 15,
            x: isMobile ? 0 : 28,
            y: isMobile ? 16 : 50,
            scale: 0.98,
            transition: { type: 'spring', stiffness: 150, damping: 22 }
          }
          : {
            rotate: 0,
            x: 0,
            y: 0,
            scale: 1,
            transition: { type: 'spring', stiffness: 170, damping: 28 }
          }
      }
      className="w-full flex flex-col gap-4"
    >
      {/* Selector Tabs */}
      <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#131C2E] border border-[#24324d] shadow-sm">
        {pillars.map((pillar, idx) => (
          <motion.button
            key={pillar.id}
            type="button"
            onClick={() => setActivePillar(idx)}
            animate={
              isFlooded
                ? {
                  rotate: idx === 0 ? -18 : idx === 1 ? 20 : -22,
                  y: idx === 0 ? 14 : idx === 1 ? -16 : 20,
                  x: idx === 0 ? -8 : idx === 1 ? 8 : 12
                }
                : { rotate: 0, y: 0, x: 0 }
            }
            className={`flex flex-col items-center justify-center p-2 rounded-xl text-center transition-all cursor-pointer ${activePillar === idx
              ? 'bg-[#18253D] text-white shadow-md'
              : 'hover:bg-[#7DD3FC] text-[#94A3B8] hover:text-[#0B1120]'
              }`}
          >
            <span
              className={`text-xs sm:text-sm font-mono font-bold block ${activePillar === idx ? 'text-white' : 'text-[#CBD5E1]'
                }`}
            >
              0{idx + 1}
            </span>
            <span className="text-xs sm:text-sm font-bold leading-tight mt-0.5">
              {pillar.id.toUpperCase()}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Active Pillar */}
      <div className="relative min-h-[250px] sm:min-h-[260px] rounded-[28px] bg-[#131C2E] border border-[#24324d] shadow-xl shadow-[#0B1120]/6 overflow-hidden">
        <motion.div
          key={activePillar}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="p-5 sm:p-6 h-full flex flex-col justify-between space-y-3"
        >
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-2xl bg-[#7DD3FC] border border-[#24324d] shadow-sm shrink-0">
                  {pillars[activePillar].icon}
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-mono font-bold text-[#CBD5E1]">
                    {pillars[activePillar].subtitle}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-[#E2E8F0] mt-0.5">
                    {pillars[activePillar].title}
                  </h3>
                </div>
              </div>
            </div>

            <p className="mt-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              {pillars[activePillar].desc}
            </p>
          </div>

          <div className="pt-3 border-t border-[#24324d]">
            <span className="text-xs sm:text-sm font-mono font-bold text-[#CBD5E1] block mb-2">
              ALAT & TEKNOLOGI:
            </span>
            <div className="flex flex-wrap gap-2">
              {pillars[activePillar].tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-xl bg-[#7DD3FC] text-xs sm:text-sm font-mono font-semibold text-[#0B1120] border border-[#24324d] shadow-xs"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <motion.div
          animate={
            isFlooded
              ? { rotate: -24, x: -38, y: 70, scale: 0.94 }
              : { rotate: 0, x: 0, y: 0, scale: 1 }
          }
          transition={{ type: 'spring', stiffness: 160, damping: 15 }}
          className="p-3 rounded-2xl bg-[#131C2E] border border-[#24324d] shadow-sm"
        >
          <span className="text-xs sm:text-sm font-bold text-[#E2E8F0] block">
            Kode Rapi & Terstruktur
          </span>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 leading-relaxed">
            Mengutamakan penulisan kode yang terstruktur, modular, dan mudah dipelihara agar pengembangan serta pengelolaan proyek dapat berjalan lebih efektif.
          </p>
        </motion.div>

        <motion.div
          animate={
            isFlooded
              ? { rotate: 32, x: 18, y: 80, scale: 0.93 }
              : { rotate: 0, x: 0, y: 0, scale: 1 }
          }
          transition={{ type: 'spring', stiffness: 160, damping: 15 }}
          className="p-3 rounded-2xl bg-[#131C2E] border border-[#24324d] shadow-sm"
        >
          <span className="text-xs sm:text-sm font-bold text-[#E2E8F0] block">
            Alur Data Aman
          </span>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 leading-relaxed">
            Menerapkan konsistensi tipe data di setiap lapisan aplikasi, mulai dari database, backend, hingga frontend untuk menjaga integritas dan keakuratan data.
          </p>
        </motion.div>

        <motion.div
          animate={
            isFlooded
              ? { rotate: -18, x: 48, y: -20, scale: 0.95 }
              : { rotate: 0, x: 0, y: 0, scale: 1 }
          }
          transition={{ type: 'spring', stiffness: 160, damping: 15 }}
          className="p-3 rounded-2xl bg-[#131C2E] border border-[#24324d] shadow-sm"
        >
          <span className="text-xs sm:text-sm font-bold text-[#E2E8F0] block">
            Alur Kerja Linux
          </span>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 leading-relaxed">
            Terbiasa menggunakan lingkungan Linux (Debian dan Arch), memanfaatkan Docker untuk pengelolaan aplikasi, serta mengoptimalkan alur kerja melalui penggunaan terminal dan perintah CLI.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};
