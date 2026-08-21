import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ProjectCard } from './ProjectCard';

interface SelectedWorkProps {
  projects: Project[];
  onOpenCaseStudy: (project: Project) => void;
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  projects,
  onOpenCaseStudy,
  onCursorChange
}) => {
  return (
    <section id="work" className="py-24 sm:py-32 bg-[#F7F7F5]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 sm:pb-16 gap-6 border-b border-[#DDDDD8]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]"></span>
              <span>INDEX // 01</span>
            </div>
            
            <h2 className="editorial-section-title font-sans font-medium text-[#111111]">
              SELECTED WORK
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#555555] max-w-md leading-relaxed font-normal">
            A selection of products, systems and experiences I’ve designed from problem formulation to shipped production code.
          </p>
        </div>

        {/* Project List */}
        <div className="space-y-0">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenCaseStudy={onOpenCaseStudy}
              onCursorChange={onCursorChange}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
