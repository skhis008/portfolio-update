import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GitCommit, Calendar, Flame, ExternalLink, RefreshCw } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { useGithubContributions } from '../../hooks/useGithubContributions';
import { GithubHeatmapGrid } from './GithubHeatmapGrid';
import { profileData } from '../../data/portfolioData';

const formatIndonesianDateShort = (dateString: string): string => {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
};

export const GithubActivitySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isNearViewport = useInView(sectionRef, { once: true, margin: '600px 0px' });

  // extract github username from profile data url
  const githubUrl = profileData.contact.github || 'https://github.com/skhis008';
  const username = githubUrl.split('/').filter(Boolean).pop() || 'skhis008';

  const { data, loading, error, selectedYear, setSelectedYear, stats } = useGithubContributions(username, isNearViewport);

  const formatYearLabel = (yearKey: string): string => {
    if (yearKey === 'lastYear') return '12 Bulan Terakhir';
    return yearKey;
  };

  return (
    <section id="activity" ref={sectionRef} className="relative -mt-1 pt-16 pb-16 sm:pt-20 sm:pb-20 overflow-hidden select-none z-20">
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 150, damping: 28 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#E2E8F0]/15"
        >
          <div className="max-w-2xl">
            <span className="text-sm font-mono font-bold uppercase tracking-[0.25em] text-[#38BDF8] block mb-2">
              AKTIVITAS GITHUB
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#E2E8F0] tracking-tight leading-[1.08]">
              Kontribusi &amp; Aktivitas Koding
            </h2>
          </div>

          <p className="max-w-md text-sm font-medium text-[#CBD5E1] leading-relaxed">
            Catatan langsung dari proyek yang sedang saya bangun, perbaiki, dan pelajari di GitHub.
          </p>
        </motion.div>

        {/* master bento dock card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 140, damping: 22, delay: 0.1 }}
          className="mt-6 rounded-[24px] border border-[#24324D] bg-[#0F1A2A]/90 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:mt-8 sm:rounded-[28px] sm:p-6"
        >
          {/* control bar with clean username and year pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-[#1E3A5F]">
            <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-2.5 w-full sm:w-auto">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#24324D] bg-[#131C2E] px-3 py-1.5 text-sm font-mono font-bold text-[#E2E8F0] transition-colors hover:border-[#38BDF8]/50 hover:text-[#7DD3FC] sm:gap-2 sm:px-3.5 sm:py-1.5"
              >
                <SiGithub className="w-3.5 h-3.5 text-[#7DD3FC] sm:w-4 sm:h-4" />
                <span>@{username}</span>
              </a>

              <span className="rounded-xl border border-[#24324D] bg-[#131C2E] px-2.5 py-1.5 text-sm font-mono font-bold text-[#7DD3FC] sm:px-3 sm:py-1.5">
                {stats.totalContributions.toLocaleString('id-ID')} Kontribusi
              </span>
            </div>

            {/* year selector tabs */}
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-0.5 w-full sm:w-auto">
              {stats.availableYears.map((yearKey) => {
                const isActive = selectedYear === yearKey;
                return (
                  <button
                    key={yearKey}
                    type="button"
                    onClick={() => setSelectedYear(yearKey)}
                    className={`shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-sm font-mono font-bold transition-colors cursor-pointer sm:px-3.5 sm:py-1.5 ${
                      isActive
                        ? 'border border-[#7DD3FC] bg-[#38BDF8] text-[#0B1120]'
                        : 'border border-[#24324D] bg-[#131C2E] text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-[#E2E8F0]'
                    }`}
                  >
                    {formatYearLabel(yearKey)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* error state or heatmap grid */}
          <div className="py-3 sm:py-4">
            {error ? (
              <div className="p-6 rounded-2xl bg-[#131C2E] border border-[#1E3050] text-center">
                <p className="text-base text-[#38BDF8] font-medium">
                  Gagal memuat data dari API GitHub: {error}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedYear(selectedYear)}
                  className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#38BDF8] bg-[#38BDF8] px-4 py-2 text-sm font-mono font-bold text-[#0B1120] transition-colors hover:bg-[#7DD3FC] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Coba Lagi</span>
                </button>
              </div>
            ) : (
              <GithubHeatmapGrid
                contributions={data?.contributions || []}
                loading={loading}
              />
            )}
          </div>

          {/* metrics summary sub-cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-3 sm:pt-4 border-t border-[#1E3A5F]">
            <div className="rounded-xl border border-[#24324D] bg-[#131C2E] p-2.5 sm:rounded-2xl sm:p-3">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#38BDF8] text-xs sm:text-sm font-mono font-bold">
                <GitCommit className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#94A3B8]" />
                <span>TOTAL KONTRIBUSI</span>
              </div>
              <div className="text-lg sm:text-xl font-black text-[#E2E8F0] mt-1 sm:mt-1.5">
                {stats.totalContributions.toLocaleString('id-ID')}
              </div>
              <span className="text-xs sm:text-sm text-[#94A3B8] font-mono mt-0.5 block truncate">
                periode {formatYearLabel(selectedYear)}
              </span>
            </div>

            <div className="rounded-xl border border-[#24324D] bg-[#131C2E] p-2.5 sm:rounded-2xl sm:p-3">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#38BDF8] text-xs sm:text-sm font-mono font-bold">
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7DD3FC]" />
                <span>HARI TERPRODUKTIF</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#E2E8F0] mt-1.5 sm:mt-2 truncate">
                {stats.maxDay ? `${stats.maxDay.count} commit` : '-'}
              </div>
              <span className="text-xs sm:text-sm text-[#94A3B8] font-mono mt-0.5 block truncate">
                {stats.maxDay ? formatIndonesianDateShort(stats.maxDay.date) : 'Belum ada data'}
              </span>
            </div>

            <div className="rounded-xl border border-[#24324D] bg-[#131C2E] p-2.5 sm:rounded-2xl sm:p-3">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#38BDF8] text-xs sm:text-sm font-mono font-bold">
                <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7DD3FC]" />
                <span>HARI AKTIF</span>
              </div>
              <div className="text-lg sm:text-xl font-black text-[#E2E8F0] mt-1 sm:mt-1.5">
                {stats.activeDaysCount} Hari
              </div>
              <span className="text-xs sm:text-sm text-[#94A3B8] font-mono mt-0.5 block truncate">
                rata-rata {stats.averagePerActiveDay} / hari
              </span>
            </div>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-[#7DD3FC]/70 bg-[#38BDF8] p-2.5 text-[#0B1120] transition-colors hover:bg-[#7DD3FC] cursor-pointer sm:rounded-2xl sm:p-3"
            >
              <div className="flex items-center justify-between text-xs sm:text-sm font-mono font-bold text-[#0B1120]/70">
                <span>PROFIL GITHUB</span>
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div className="mt-1.5 sm:mt-2">
                <div className="text-base sm:text-lg font-black text-[#0B1120] truncate">@{username}</div>
                <span className="mt-0.5 block truncate text-xs font-mono text-[#0B1120]/70 sm:text-sm">
                  Buka riwayat repositori &rarr;
                </span>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
