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
    title: 'Frontend & Web Client',
    subtitle: 'Next.js, Nuxt.js, Flutter & React',
    description:
      'Modern web and mobile interface development using Next.js, Nuxt.js, Flutter, SvelteKit, Vue, React, TypeScript, and Tailwind CSS, focused on interactivity, component composition, and responsive performance.',
    guarantees: [
      'Type-safe props & contracts',
      'Modern component composition',
      'Responsive and accessible design',
    ],
    role: 'Frontend Engineering'
  },
  backend: {
    title: 'Backend & Server',
    subtitle: 'Server & API',
    description:
      'Backend service development with Go, Rust, Bun, Gin, Laravel, and FastAPI for structured APIs, AI integration, data validation, and clear service communication.',
    guarantees: [
      'Structured API contracts',
      'Integrasi layanan AI',
      'Domain separation and data validation',
    ],
    role: 'Backend Engineering'
  },
  database: {
    title: 'Database & Storage',
    subtitle: 'Relational & NoSQL',
    description:
      'Managing PostgreSQL, MySQL, MongoDB, NeonDB, and Supabase databases for relational, document, and managed cloud database needs.',
    guarantees: [
      'Relational & document data',
      'Managed database connections',
      'Indexed and optimized queries',
    ],
    role: 'Database & Storage'
  },
  devops: {
    title: 'DevOps & Work Environment',
    subtitle: 'Linux & Deployment',
    description:
      'Development workflows built on Linux, application isolation with Docker, code management with Git, and Vercel edge hosting.',
    guarantees: [
      'Docker container environments',
      'Git branching & version control',
      'Unix terminal automation',
    ],
    role: 'DevOps & Tools'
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
        className="p-7 sm:p-9 rounded-[32px] bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[8px_8px_0px_#0B1120] space-y-6 select-none"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-[#E2E8F0]/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl border-2 border-[#E2E8F0] flex items-center justify-center shadow-[3px_3px_0px_#0B1120] bg-[#131C2E] text-[#38BDF8]">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-4xl font-black text-[#E2E8F0] tracking-tight">
                  Cyber Security
                </span>
                <span className="text-sm font-mono font-bold px-2.5 py-0.5 rounded-lg bg-[#131C2E] text-[#38BDF8] border border-[#38BDF8]">
                  COMING SOON
                </span>
              </div>

              <div className="text-sm font-mono text-[#38BDF8] font-bold mt-0.5">
                Cyber Security Research & Exploration
              </div>
            </div>
          </div>

          <div className="px-3.5 py-1.5 rounded-xl bg-[#131C2E] border border-[#38BDF8] text-sm font-mono font-bold text-[#38BDF8] self-start sm:self-auto flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            <span>Preparation Stage</span>
          </div>
        </div>

        {/* security exploration description */}
        <div className="space-y-2">
          <div className="text-sm font-mono font-bold uppercase tracking-wider text-[#94A3B8]">
            Exploration Focus
          </div>
          <p className="text-base sm:text-lg text-[#CBD5E1] font-medium leading-relaxed bg-[#18253D]/60 p-4 rounded-2xl border border-[#E2E8F0]/20">
            Cyber security areas in preparation include Web Application Security (OWASP Top 10), Network Traffic Analysis, Capture The Flag (CTF), and Linux System Security.
          </p>
        </div>

        {/* security toolkit cards */}
        <div className="space-y-3 pt-2">
          <div className="text-sm font-mono font-bold uppercase tracking-wider text-[#1E3A5F]">
            Prepared Domains
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-[#18253D] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] space-y-1">
              <div className="flex items-center gap-2 text-sm font-mono font-black text-[#E2E8F0]">
                <Lock className="w-4 h-4 text-[#38BDF8]" />
                <span>Web App Security</span>
              </div>
              <p className="text-sm text-[#CBD5E1] font-medium">
                Vulnerability testing, XSS/SQLi prevention, and authentication audits.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#18253D] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] space-y-1">
              <div className="flex items-center gap-2 text-sm font-mono font-black text-[#E2E8F0]">
                <Terminal className="w-4 h-4 text-[#94A3B8]" />
                <span>Network Analysis</span>
              </div>
              <p className="text-sm text-[#CBD5E1] font-medium">
                Port scanning, network packet inspection, and firewalls.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#18253D] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] space-y-1">
              <div className="flex items-center gap-2 text-sm font-mono font-black text-[#E2E8F0]">
                <Activity className="w-4 h-4 text-[#7DD3FC]" />
                <span>Linux Security</span>
              </div>
              <p className="text-sm text-[#CBD5E1] font-medium">
                System permission hardening, SSH management, and process isolation.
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
        className="p-7 sm:p-9 rounded-[32px] bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[8px_8px_0px_#0B1120] space-y-6 select-none"
      >
        {/* inspector header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-[#E2E8F0]/10">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl border-2 border-[#E2E8F0] flex items-center justify-center shadow-[3px_3px_0px_#0B1120] bg-[#18253D]"
              style={{ color: selectedTech.color }}
            >
              {Icon ? (
                <Icon size={30} color={selectedTech.color} />
              ) : (
                <Code2 className="w-7 h-7 text-[#E2E8F0]" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-4xl font-black text-[#E2E8F0] tracking-tight">
                  {selectedTech.name}
                </span>
                <span className="text-sm font-mono font-bold px-2.5 py-0.5 rounded-lg bg-[#7DD3FC] text-[#0B1120] border border-[#E2E8F0]">
                  {selectedTech.roleTag || selectedTech.category}
                </span>
              </div>

              <div className="text-sm font-mono text-[#38BDF8] font-bold mt-0.5">
                Category: {layerInfo.title}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClearTechSelection}
            className="self-start sm:self-auto px-3.5 py-1.5 rounded-xl bg-[#1E3050] hover:bg-[#1E3A5F] text-sm font-mono font-bold text-[#E2E8F0] border border-[#E2E8F0] transition-colors cursor-pointer"
          >
            &larr; View Category Details
          </button>
        </div>

        {/* usage context */}
        <div className="space-y-2">
          <div className="text-sm font-mono font-bold uppercase tracking-wider text-[#94A3B8]">
            Usage
          </div>
          <p className="text-base sm:text-lg text-[#CBD5E1] font-medium leading-relaxed bg-[#18253D]/60 p-4 rounded-2xl border border-[#E2E8F0]/20">
            {selectedTech.usageContext}
          </p>
        </div>

        {/* connected portfolio projects */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-mono font-bold uppercase tracking-wider text-[#1E3A5F]">
              Used in Projects
            </span>
            <span className="text-sm font-mono text-[#94A3B8]">
              {relatedProjects.length} Related Projects
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onSelectProject(proj.id)}
                className="p-4 rounded-2xl bg-[#18253D] hover:bg-[#1E3A5F] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[4px_4px_0px_#0B1120] transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-[#94A3B8] uppercase pb-1">
                    <span>{proj.category === 'fullstack' ? 'Web, API & AI' : 'Mobile App'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E2E8F0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>

                  <h4 className="text-base font-black text-[#E2E8F0] tracking-tight group-hover:text-[#94A3B8] transition-colors">
                    {proj.title}
                  </h4>
                  <p className="text-sm text-[#CBD5E1] line-clamp-2 mt-1 font-medium leading-tight">
                    {proj.summary}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#E2E8F0]/15 text-sm font-mono font-bold text-[#94A3B8]">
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
      className="p-7 sm:p-9 rounded-[32px] bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[8px_8px_0px_#0B1120] space-y-6 select-none"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-[#E2E8F0]/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-xl bg-[#38BDF8] text-[#0B1120] text-sm font-mono font-black border border-[#E2E8F0]">
              CATEGORY DETAILS
            </span>
            <span className="text-sm font-mono font-bold text-[#94A3B8] uppercase">
              {layerInfo.role}
            </span>
          </div>
          <h3 className="text-2xl sm:text-4xl font-black text-[#E2E8F0] tracking-tight mt-1.5">
            {layerInfo.title}
          </h3>
        </div>

        <div className="px-3.5 py-1.5 rounded-xl bg-[#18253D] border border-[#E2E8F0] text-sm font-mono font-bold text-[#E2E8F0] self-start sm:self-auto">
          {layerInfo.subtitle}
        </div>
      </div>

      <p className="text-base sm:text-lg text-[#CBD5E1] font-medium leading-relaxed">
        {layerInfo.description}
      </p>

      {/* engineering focus */}
      <div className="space-y-2.5 pt-1">
        <div className="text-sm font-mono font-bold uppercase tracking-wider text-[#1E3A5F]">
          Core Focus
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {layerInfo.guarantees.map((guarantee, idx) => (
            <div
              key={idx}
              className="p-3 rounded-2xl bg-[#18253D] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] flex items-center gap-2.5 text-sm font-mono font-bold text-[#E2E8F0]"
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
