'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { projectsData } from '@/data/projects';
import { ProjectCategory } from '@/types';
import { ProjectCard } from './ProjectCard';
import { ArrowRight, Sparkles, Layers } from 'lucide-react';

interface ProjectShowcaseProps {
  limitMax6?: boolean;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ limitMax6 = true }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('top');

  const filterTabs: { id: ProjectCategory; label: string; count: number }[] = [
    {
      id: 'top',
      label: 'Top Projects',
      count: projectsData.filter((p) => p.isTopPick).length,
    },
    {
      id: 'automation-ai',
      label: 'Automation & AI',
      count: projectsData.filter((p) => p.category === 'automation-ai').length,
    },
    {
      id: 'data',
      label: 'Data Analytics',
      count: projectsData.filter((p) => p.category === 'data').length,
    },
    {
      id: 'fullstack',
      label: 'Full-Stack Web',
      count: projectsData.filter((p) => p.category === 'fullstack').length,
    },
    {
      id: 'design',
      label: 'Design & UI/UX',
      count: projectsData.filter((p) => p.category === 'design').length,
    },
  ];

  const categoryProjects =
    activeCategory === 'top'
      ? projectsData.filter((p) => p.isTopPick)
      : activeCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  const displayedProjects = limitMax6 ? categoryProjects.slice(0, 6) : categoryProjects;

  return (
    <section id="projects" className="section-cv py-14 sm:py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-brand-teal/10 text-brand-teal text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{'// FEATURED WORK & PORTFOLIO'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-brand-text leading-tight">
              Top Highlighted <span className="text-brand-teal">Projects</span>
            </h2>
          </div>
          <p className="text-brand-muted text-xs sm:text-sm max-w-md mt-3 md:mt-0 leading-relaxed">
            Preview my top 6 featured automation systems, data engines, and web platforms. Explore the full catalog below.
          </p>
        </div>

        {/* Filter Navigation Tabs - Horizontal Scrollable on Mobile */}
        <div className="overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 mb-8 sm:mb-10 pb-3 border-b border-brand-border/60">
          <div className="flex items-center gap-2 min-w-max">
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 ${
                    isActive
                      ? 'bg-brand-teal text-brand-bg font-semibold shadow-lg'
                      : 'text-brand-muted hover:text-brand-text hover:bg-brand-surface'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-brand-bg/20 text-brand-bg' : 'bg-brand-bg text-brand-muted'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Project Grid (Max 6 items displayed) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {displayedProjects.map((project) => (
            <div key={project.id} className="animate-fade-in-up">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* Bottom CTA to Open All Projects Page */}
        {limitMax6 && (
          <div className="mt-12 sm:mt-16 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-brand-surface border border-brand-border hover:border-brand-teal text-brand-text hover:text-brand-teal font-heading font-bold text-sm sm:text-base transition-colors shadow-xl hover:shadow-brand-teal/10 group active:scale-[0.98]"
            >
              <Layers className="w-5 h-5 text-brand-teal group-hover:rotate-12 transition-transform" />
              <span>Explore All {projectsData.length} Projects</span>
              <ArrowRight className="w-4 h-4 text-brand-teal group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
