import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  CheckCircle2,
  ArrowUpRight,
  ShieldAlert,
  Lock,
  Terminal,
  Activity
} from 'lucide-react';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiFlutter,
  SiNuxt,
  SiRust,
  SiBun,
  SiMongodb,
  SiNeon,
  SiGo,
  SiFastapi,
  SiGin,
  SiSvelte,
  SiVuedotjs,
  SiLaravel,
  SiMysql,
  SiPostgresql,
  SiSupabase,
  SiDocker,
  SiLinux,
  SiGit,
  SiVercel
} from '@icons-pack/react-simple-icons';
import type { TechItem, TechLayer } from '../../types/portfolio';
import { projectsData } from '../../data/portfolioData';
import type { FlowDomainId } from './PipelineFlowPresets';

const iconMap: Record<string, React.FC<{ size?: number; color?: string; className?: string }>> = {
  react: SiReact,
  nextdotjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwindcss: SiTailwindcss,
  flutter: SiFlutter,
  nuxt: SiNuxt,
  rust: SiRust,
  bun: SiBun,
  mongodb: SiMongodb,
  neon: SiNeon,
  go: SiGo,
  fastapi: SiFastapi,
  gin: SiGin,
  svelte: SiSvelte,
  vue: SiVuedotjs,
  laravel: SiLaravel,
  mysql: SiMysql,
  postgresql: SiPostgresql,
  supabase: SiSupabase,
  docker: SiDocker,
  linux: SiLinux,
  git: SiGit,
  vercel: SiVercel
};

interface PipelineInspectorProps {
  selectedTech: TechItem | null;
  selectedLayer: TechLayer;
  activeDomain: FlowDomainId;
  onClearTechSelection: () => void;
  onSelectProject: (projectId: string) => void;
}

const layerDetailsMap: Record<
  TechLayer,
  {
    title: string;
    subtitle: string;
    description: string;
    guarantees: string[];
    role: string;
  }
> = {
  client: {
    title: 'Frontend & Klien Web',
    subtitle: 'Next.js, Nuxt.js, Flutter & React',
    description:
      'Pengembangan antarmuka web dan mobile modern menggunakan Next.js, Nuxt.js, Flutter, SvelteKit, Vue, React, TypeScript, dan Tailwind CSS, dengan fokus pada interaktivitas, komponen yang rapi, serta performa responsif.',
    guarantees: [
      'Kontrak tipe data yang aman',
      'Komposisi komponen modern',
      'Desain responsif dan mudah diakses'
    ],
    role: 'Frontend Engineering'
  },
  backend: {
    title: 'Backend & Server',
    subtitle: 'Server & API',
    description:
      'Pengembangan layanan backend menggunakan Go, Rust, Bun, Gin, Laravel, dan FastAPI untuk kebutuhan API yang terstruktur, integrasi AI, validasi data, serta komunikasi antar layanan yang jelas.',
    guarantees: [
      'Kontrak API yang terstruktur',
      'Integrasi layanan AI',
      'Pemisahan domain dan validasi data'
    ],
    role: 'Backend Engineering'
  },
  database: {
    title: 'Database & Penyimpanan',
    subtitle: 'Relasional & NoSQL',
    description:
      'Pengelolaan basis data PostgreSQL, MySQL, MongoDB, NeonDB, dan Supabase untuk memenuhi kebutuhan penyimpanan relasional, berbasis dokumen, maupun layanan cloud terkelola.',
    guarantees: [
      'Data relasional & dokumen',
      'Koneksi database terkelola',
      'Kueri terindeks dan teroptimasi'
    ],
    role: 'Database & Penyimpanan'
  },
  devops: {
    title: 'DevOps & Lingkungan Kerja',
    subtitle: 'Linux & Deployment',
    description:
      'Alur kerja pengembangan yang dibangun di atas Linux, isolasi aplikasi menggunakan Docker, pengelolaan kode melalui Git, serta hosting edge di Vercel.',
    guarantees: [
      'Lingkungan container Docker',
      'Branching Git & kontrol versi',
      'Otomatisasi terminal Unix'
    ],
    role: 'DevOps & Perangkat Kerja'
  }
};

export const PipelineInspector: React.FC<PipelineInspectorProps> = ({
  selectedTech,
  selectedLayer,
  activeDomain,
  onClearTechSelection,
  onSelectProject
}) => {
  const layerInfo = layerDetailsMap[selectedLayer];

  // special view when cyber security filter is clicked
  if (activeDomain === 'cybersecurity') {
    return (
      <motion.div
        id="pipeline-inspector"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="p-5 sm:p-7 rounded-[28px] bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[8px_8px_0px_#0B1120] space-y-4 select-none"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-[#E2E8F0]/10">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl border-2 border-[#E2E8F0] flex items-center justify-center shadow-[3px_3px_0px_#0B1120] bg-[#131C2E] text-[#38BDF8]">
              <ShieldAlert className="w-6 h-6" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-3xl font-black text-[#E2E8F0] tracking-tight">
                  Keamanan Siber
                </span>
                <span className="text-sm font-mono font-bold px-2.5 py-0.5 rounded-lg bg-[#131C2E] text-[#38BDF8] border border-[#38BDF8]">
                  SEGERA HADIR
                </span>
              </div>

              <div className="text-sm font-mono text-[#38BDF8] font-bold mt-0.5">
                Riset &amp; Eksplorasi Keamanan Siber
              </div>
            </div>
          </div>

          <div className="px-3.5 py-1.5 rounded-xl bg-[#131C2E] border border-[#38BDF8] text-sm font-mono font-bold text-[#38BDF8] self-start sm:self-auto flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            <span>Tahap Persiapan</span>
          </div>
        </div>

        {/* security exploration description */}
        <div className="space-y-2">
          <div className="text-sm font-mono font-bold uppercase tracking-wider text-[#94A3B8]">
            Fokus Eksplorasi
          </div>
          <p className="text-sm sm:text-base text-[#CBD5E1] font-medium leading-relaxed bg-[#18253D]/60 p-4 rounded-2xl border border-[#E2E8F0]/20">
            Bidang keamanan siber yang sedang dipersiapkan meliputi keamanan aplikasi web (OWASP Top 10), analisis lalu lintas jaringan, Capture The Flag (CTF), serta keamanan sistem Linux.
          </p>
        </div>

        {/* security toolkit cards */}
        <div className="space-y-2 pt-1">
          <div className="text-sm font-mono font-bold uppercase tracking-wider text-[#1E3A5F]">
            Domain yang Dipersiapkan
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="p-3 rounded-2xl bg-[#18253D] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] space-y-1">
              <div className="flex items-center gap-2 text-sm font-mono font-black text-[#E2E8F0]">
                <Lock className="w-4 h-4 text-[#38BDF8]" />
                <span>Keamanan Aplikasi Web</span>
              </div>
              <p className="text-sm text-[#CBD5E1] font-medium">
                Pengujian celah keamanan, pencegahan XSS/SQLi, serta audit autentikasi.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-[#18253D] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] space-y-1">
              <div className="flex items-center gap-2 text-sm font-mono font-black text-[#E2E8F0]">
                <Terminal className="w-4 h-4 text-[#94A3B8]" />
                <span>Analisis Jaringan</span>
              </div>
              <p className="text-sm text-[#CBD5E1] font-medium">
                Pemindaian port, inspeksi paket jaringan, dan pengelolaan firewall.
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-[#18253D] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] space-y-1">
              <div className="flex items-center gap-2 text-sm font-mono font-black text-[#E2E8F0]">
                <Activity className="w-4 h-4 text-[#7DD3FC]" />
                <span>Keamanan Linux</span>
              </div>
              <p className="text-sm text-[#CBD5E1] font-medium">
                Penguatan izin sistem, pengelolaan SSH, serta isolasi proses.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // specific technology inspection view
  if (selectedTech) {
    const Icon = iconMap[selectedTech.iconKey];
    const relatedProjects = projectsData.filter((p) =>
      selectedTech.projectLinks?.includes(p.id)
    );

    return (
      <motion.div
        id="pipeline-inspector"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="p-5 sm:p-7 rounded-[28px] bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[8px_8px_0px_#0B1120] space-y-4 select-none"
      >
        {/* inspector header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-[#E2E8F0]/10">
          <div className="flex items-center gap-4">
            <div
              className="w-11 h-11 rounded-2xl border-2 border-[#E2E8F0] flex items-center justify-center shadow-[3px_3px_0px_#0B1120] bg-[#18253D]"
              style={{ color: selectedTech.color }}
            >
              {Icon ? (
                <Icon size={24} color={selectedTech.color} />
              ) : (
                <Code2 className="w-6 h-6 text-[#E2E8F0]" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-3xl font-black text-[#E2E8F0] tracking-tight">
                  {selectedTech.name}
                </span>
                <span className="text-sm font-mono font-bold px-2.5 py-0.5 rounded-lg bg-[#7DD3FC] text-[#0B1120] border border-[#E2E8F0]">
                  {selectedTech.roleTag || selectedTech.category}
                </span>
              </div>

              <div className="text-sm font-mono text-[#38BDF8] font-bold mt-0.5">
                Kategori: {layerInfo.title}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClearTechSelection}
            className="self-start sm:self-auto px-3.5 py-1.5 rounded-xl bg-[#1E3050] hover:bg-[#1E3A5F] text-sm font-mono font-bold text-[#E2E8F0] border border-[#E2E8F0] transition-colors cursor-pointer"
          >
            &larr; Lihat Detail Kategori
          </button>
        </div>

        {/* usage context */}
        <div className="space-y-2">
          <div className="text-sm font-mono font-bold uppercase tracking-wider text-[#94A3B8]">
            Penggunaan
          </div>
          <p className="text-sm sm:text-base text-[#CBD5E1] font-medium leading-relaxed bg-[#18253D]/60 p-4 rounded-2xl border border-[#E2E8F0]/20">
            {selectedTech.usageContext}
          </p>
        </div>

        {/* connected portfolio projects */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-sm font-mono font-bold uppercase tracking-wider text-[#1E3A5F]">
              Digunakan pada Proyek
            </span>
            <span className="text-sm font-mono text-[#94A3B8]">
              {relatedProjects.length} Proyek Terkait
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {relatedProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onSelectProject(proj.id)}
                className="p-3 rounded-2xl bg-[#18253D] hover:bg-[#1E3A5F] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[4px_4px_0px_#0B1120] transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-[#94A3B8] uppercase pb-1">
                    <span>{proj.category === 'fullstack' ? 'Web, API & AI' : 'Aplikasi Mobile'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E2E8F0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>

                  <h4 className="text-sm font-black text-[#E2E8F0] tracking-tight group-hover:text-[#94A3B8] transition-colors">
                    {proj.title}
                  </h4>
                  <p className="text-xs text-[#CBD5E1] line-clamp-2 mt-1 font-medium leading-tight">
                    {proj.summary}
                  </p>
                </div>

                <div className="mt-2 pt-1.5 border-t border-[#E2E8F0]/15 text-sm font-mono font-bold text-[#94A3B8]">
                  {proj.role.split('(')[0]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  // default layer view
  return (
    <motion.div
      id="pipeline-inspector"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="p-5 sm:p-7 rounded-[28px] bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[8px_8px_0px_#0B1120] space-y-4 select-none"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-[#E2E8F0]/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-xl bg-[#38BDF8] text-[#0B1120] text-sm font-mono font-black border border-[#E2E8F0]">
              DETAIL KATEGORI
            </span>
            <span className="text-sm font-mono font-bold text-[#94A3B8] uppercase">
              {layerInfo.role}
            </span>
          </div>
          <h3 className="text-xl sm:text-3xl font-black text-[#E2E8F0] tracking-tight mt-1.5">
            {layerInfo.title}
          </h3>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-[#18253D] border border-[#E2E8F0] text-sm font-mono font-bold text-[#E2E8F0] self-start sm:self-auto">
          {layerInfo.subtitle}
        </div>
      </div>

      <p className="text-sm sm:text-base text-[#CBD5E1] font-medium leading-relaxed">
        {layerInfo.description}
      </p>

      {/* engineering focus */}
      <div className="space-y-2.5 pt-1">
        <div className="text-sm font-mono font-bold uppercase tracking-wider text-[#1E3A5F]">
          Fokus Utama
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {layerInfo.guarantees.map((guarantee, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-2xl bg-[#18253D] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] flex items-center gap-2 text-sm font-mono font-bold text-[#E2E8F0]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#7DD3FC] shrink-0" />
              <span>{guarantee}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
