import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import type { Project, TechItem, TechLayer } from '../../types/portfolio';
import { techStackData, projectsData } from '../../data/portfolioData';
import { PipelineFlowPresets, type FlowDomainId } from './PipelineFlowPresets';
import { PipelineNodeLayer } from './PipelineNodeLayer';
import { PipelineInspector } from './PipelineInspector';

interface TechGridProps {
  onOpenProject?: (project: Project) => void;
}

export const TechGrid: React.FC<TechGridProps> = ({ onOpenProject }) => {
  const [activeDomain, setActiveDomain] = useState<FlowDomainId>('all');
  const [selectedLayer, setSelectedLayer] = useState<TechLayer>('client');
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  // partition technologies by architectural layer
  const clientTech = techStackData.filter((t) => t.layer === 'client');
  const backendTech = techStackData.filter((t) => t.layer === 'backend');
  const databaseTech = techStackData.filter((t) => t.layer === 'database');
  const devopsTech = techStackData.filter((t) => t.layer === 'devops');

  const handleSelectDomain = (domain: FlowDomainId) => {
    setActiveDomain(domain);
    setSelectedTech(null);

    // automatically shift inspection layer to the primary active layer for that domain
    if (domain === 'web' || domain === 'mobile') {
      setSelectedLayer('client');
    } else if (domain === 'backend') {
      setSelectedLayer('backend');
    } else if (domain === 'devops') {
      setSelectedLayer('devops');
    }
  };

  const handleSelectTech = (tech: TechItem) => {
    setSelectedTech(tech);
    setSelectedLayer(tech.layer);
  };

  const handleSelectLayer = (layer: TechLayer) => {
    setSelectedLayer(layer);
    setSelectedTech(null);
  };

  const handleSelectProject = (projectId: string) => {
    const targetProject = projectsData.find((p) => p.id === projectId);
    if (targetProject && onOpenProject) {
      onOpenProject(targetProject);
    }
  };

  return (
    <section id="stack" className="relative z-20 -mt-1 w-full select-none">
      {/* content wrapper */}
      <div className="relative z-10 pt-28 pb-24 max-w-7xl mx-auto px-6 sm:px-12">
        {/* header */}
        <div className="space-y-4 pb-8 border-b-2 border-[#E2E8F0]/15">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#7DD3FC] text-[#0B1120] text-sm font-mono font-black border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] w-fit">
            <span>TECH STACK</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#E2E8F0] tracking-tight leading-[1.08]">
                Tools I Work With
              </h2>
              <p className="text-base sm:text-lg font-medium text-[#CBD5E1] mt-2 max-w-2xl leading-relaxed">
                These are the tools I reach for most often when I am building web apps, APIs, and AI features.
              </p>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#131C2E] border-2 border-[#E2E8F0] shadow-[3px_3px_0px_#0B1120] shrink-0 self-start lg:self-auto">
              <Layers className="w-4 h-4 text-[#94A3B8]" />
              <span className="text-sm font-mono font-bold text-[#E2E8F0]">
                {techStackData.length} Tools & Frameworks
              </span>
            </div>
          </div>
        </div>

        {/* category filter selector */}
        <div className="mt-8">
          <PipelineFlowPresets
            activeDomain={activeDomain}
            onSelectDomain={handleSelectDomain}
          />
        </div>

        {/* architecture layer cards */}
        <div className="mt-8 sm:mt-10 space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm sm:text-sm font-mono font-bold text-[#94A3B8] uppercase tracking-wider pb-1 sm:pb-0">
            <span>How the Pieces Fit Together</span>
            <span className="text-xs sm:text-sm text-[#94A3B8]">
              <span className="sm:hidden">Tap a card or icon to see where I use it</span>
              <span className="hidden sm:inline">Click a card or icon to see where I use it</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* client layer */}
            <PipelineNodeLayer
              layerId="client"
              stepNumber="01"
              title="Client, Web & Mobile"
              subtitle="UI &amp; App"
              roleDescription="Modern web and mobile interface development, API integration, and responsive experiences."
              techItems={clientTech}
              activeDomain={activeDomain}
              selectedTech={selectedTech}
              onSelectTech={handleSelectTech}
              onSelectLayer={handleSelectLayer}
              isLayerSelected={selectedLayer === 'client'}
            />

            {/* backend layer */}
            <PipelineNodeLayer
              layerId="backend"
              stepNumber="02"
              title="Backend"
              subtitle="Server & API"
              roleDescription="Server development, REST APIs, and backend integration with Go, Rust, Bun, and FastAPI."
              techItems={backendTech}
              activeDomain={activeDomain}
              selectedTech={selectedTech}
              onSelectTech={handleSelectTech}
              onSelectLayer={handleSelectLayer}
              isLayerSelected={selectedLayer === 'backend'}
            />

            {/* database layer */}
            <PipelineNodeLayer
              layerId="database"
              stepNumber="03"
              title="Database"
              subtitle="Data & Storage"
              roleDescription="Relational, document, and managed cloud database management."
              techItems={databaseTech}
              activeDomain={activeDomain}
              selectedTech={selectedTech}
              onSelectTech={handleSelectTech}
              onSelectLayer={handleSelectLayer}
              isLayerSelected={selectedLayer === 'database'}
            />

            {/* devops layer */}
            <PipelineNodeLayer
              layerId="devops"
              stepNumber="04"
              title="DevOps & Tools"
              subtitle="Environment"
              roleDescription="Linux operating systems, Docker containers, and deployment."
              techItems={devopsTech}
              activeDomain={activeDomain}
              selectedTech={selectedTech}
              onSelectTech={handleSelectTech}
              onSelectLayer={handleSelectLayer}
              isLayerSelected={selectedLayer === 'devops'}
            />
          </div>
        </div>

        {/* inspector deep dive panel */}
        <div className="mt-10">
          <PipelineInspector
            selectedTech={selectedTech}
            selectedLayer={selectedLayer}
            activeDomain={activeDomain}
            onClearTechSelection={() => setSelectedTech(null)}
            onSelectProject={handleSelectProject}
          />
        </div>
      </div>
    </section>
  );
};
