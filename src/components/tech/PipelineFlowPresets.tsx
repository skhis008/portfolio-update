import React from 'react';
import { Layers, Globe, Server, Terminal, Lock, Smartphone } from 'lucide-react';

export type FlowDomainId = 'all' | 'web' | 'mobile' | 'backend' | 'devops' | 'cybersecurity';

interface PipelineFlowPresetsProps {
  activeDomain: FlowDomainId;
  onSelectDomain: (domain: FlowDomainId) => void;
}

export const PipelineFlowPresets: React.FC<PipelineFlowPresetsProps> = ({
  activeDomain,
  onSelectDomain
}) => {
  const domains: {
    id: FlowDomainId;
    label: string;
    icon: React.FC<{ className?: string }>;
    tag: string;
    isComingSoon?: boolean;
  }[] = [
    {
      id: 'all',
      label: 'All Stacks',
      icon: Layers,
      tag: 'All'
    },
    {
      id: 'web',
      label: 'Frontend / Web',
      icon: Globe,
      tag: 'Web'
    },
    {
      id: 'mobile',
      label: 'Mobile App',
      icon: Smartphone,
      tag: 'Mobile'
    },
    {
      id: 'backend',
      label: 'Backend & DB',
      icon: Server,
      tag: 'Backend'
    },
    {
      id: 'devops',
      label: 'DevOps & Linux',
      icon: Terminal,
      tag: 'DevOps'
    },
    {
      id: 'cybersecurity',
      label: 'Cyber Security',
      icon: Lock,
      tag: 'Coming Soon',
      isComingSoon: true
    }
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-[#1E3A5F]">
          Category
        </span>
        <span className="text-xs sm:text-sm font-mono text-[#94A3B8]">
          Choose a stack category
        </span>
      </div>

      {/* domain filter buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {domains.map((domain) => {
          const Icon = domain.icon;
          const isActive = activeDomain === domain.id;

          if (domain.isComingSoon) {
            return (
              <div
                key={domain.id}
                title="The Cyber Security module is in preparation"
                className="p-2.5 rounded-2xl border-2 border-dashed border-[#94A3B8] bg-[#18253D]/70 text-left opacity-50 cursor-not-allowed select-none flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <div className="w-7 h-7 rounded-lg border border-[#94A3B8] flex items-center justify-center bg-[#CBD5E1] text-[#94A3B8]">
                    <Icon className="w-3.5 h-3.5" />
                  </div>

                  <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border bg-[#CBD5E1] text-[#94A3B8] border-[#CBD5E1]">
                    {domain.tag}
                  </span>
                </div>

                <div className="mt-1.5 text-xs sm:text-sm font-bold text-[#94A3B8] tracking-tight leading-tight">
                  {domain.label}
                </div>
              </div>
            );
          }

          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => onSelectDomain(domain.id)}
              className={`p-2.5 rounded-2xl border-2 border-[#E2E8F0] text-left transition-all duration-200 cursor-pointer select-none flex flex-col justify-between ${
                isActive
                  ? 'bg-[#7DD3FC] shadow-[4px_4px_0px_#0B1120] translate-x-0.5 translate-y-0.5'
                  : 'bg-[#131C2E] shadow-[2px_2px_0px_#0B1120] hover:bg-[#18253D] hover:shadow-[4px_4px_0px_#0B1120]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-7 h-7 rounded-lg border border-[#E2E8F0] flex items-center justify-center ${
                    isActive ? 'bg-[#E2E8F0] text-[#1E3A5F]' : 'bg-[#1E3050] text-[#E2E8F0]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border bg-[#1E3050] text-[#E2E8F0] border-[#E2E8F0]/30">
                  {domain.tag}
                </span>
              </div>

              <div
                className={`mt-1.5 text-xs sm:text-sm font-black tracking-tight leading-tight ${
                  isActive ? 'text-[#0B1120]' : 'text-[#E2E8F0]'
                }`}
              >
                {domain.label}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
