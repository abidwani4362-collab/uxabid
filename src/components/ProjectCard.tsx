import React from 'react';
import { motion } from 'motion/react';
import { Project } from '../types';
import { ProjectPreview } from './ProjectPreviews';
import { ArrowRight, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenCaseStudy: (project: Project) => void;
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onOpenCaseStudy,
  onCursorChange
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="py-16 sm:py-24 border-b border-[#DDDDD8] first:border-t"
      id={`project-card-${project.slug}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        
        {/* Left Column: Project Information & Story Lead */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          
          {/* Metadata Badges */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#666666] uppercase tracking-widest">
                Project 0{index + 1}
              </span>
              <span className="font-mono text-xs text-[#888888]">{project.year}</span>
            </div>
            
            <h3
              onClick={() => onOpenCaseStudy(project)}
              onMouseEnter={() => onCursorChange('CASE STUDY', 'project')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className="text-[28px] sm:text-[36px] lg:text-[42px] font-sans font-medium text-[#111111] hover:text-[#FF5A36] transition-colors cursor-pointer leading-[1.08] tracking-[-0.02em]"
            >
              {project.title}
            </h3>

            <p className="text-[14px] text-[#666666]">
              {project.category}
            </p>
          </div>

          {/* Tagline Statement */}
          <div className="space-y-2">
            <p className="text-base sm:text-lg text-[#333333] font-serif italic leading-snug">
              “{project.tagline}”
            </p>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-[15px] text-[#555555] leading-relaxed">
            {project.description}
          </p>

          {/* Core Highlights & Role Pills */}
          <div className="pt-2 border-t border-[#EBEBE6] space-y-3 text-xs font-mono">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#888888]">ROLE:</span>
              <span className="text-[#111111] font-semibold">{project.role}</span>
              <span className="text-[#CCCCCC]">·</span>
              <span className="text-[#888888]">TEAM:</span>
              <span className="text-[#111111]">{project.team}</span>
            </div>

            {/* Impact metric teaser */}
            <div className="flex items-center gap-2 text-[#111111] bg-[#FFFFFF] p-2.5 border border-[#DDDDD8]">
              <Sparkles size={13} className="text-[#FF5A36] shrink-0" />
              <span className="text-[11px] font-medium font-sans">
                Impact: <strong>{project.story.outcome.metrics[0].value}</strong> {project.story.outcome.metrics[0].label} ({project.story.outcome.metrics[0].sublabel})
              </span>
            </div>
          </div>

          {/* View Case Study CTA Button */}
          <div className="pt-2">
            <button
              onClick={() => onOpenCaseStudy(project)}
              onMouseEnter={() => onCursorChange('READ', 'project')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className="group inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-[#111111] hover:text-[#FF5A36] transition-colors py-2 border-b border-[#111111] hover:border-[#FF5A36]"
              id={`view-case-study-btn-${project.slug}`}
            >
              <span>VIEW CASE STUDY</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>

        </div>

        {/* Right Column: High-Craft Interactive Product Interface */}
        <div
          onClick={() => onOpenCaseStudy(project)}
          onMouseEnter={() => onCursorChange('EXPAND', 'project')}
          onMouseLeave={() => onCursorChange('', 'default')}
          className="lg:col-span-7 relative group cursor-pointer transition-transform duration-300 hover:scale-[1.015]"
        >
          {/* Subtle Ambient Frame */}
          <div className="relative p-2 sm:p-3 bg-[#EAEAE5] border border-[#DDDDD8] shadow-md transition-shadow group-hover:shadow-xl">
            
            {/* Top Device Bar */}
            <div className="flex items-center justify-between px-3 py-2 bg-[#F2F2ED] border-b border-[#DDDDD8] mb-2 text-[10px] font-mono text-[#777777]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5A36]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#DDDDD8]"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#DDDDD8]"></span>
                <span className="ml-2 font-medium text-[#444444]">{project.title.toLowerCase()}.system.app</span>
              </div>
              <span className="text-[#FF5A36] group-hover:underline flex items-center gap-1">
                INTERACTIVE PREVIEW ↗
              </span>
            </div>

            {/* Render Domain-Specific Interactive Mockup */}
            <ProjectPreview type={project.heroVisualType} accentColor={project.accentColor} />

            {/* Hover overlay hint badge */}
            <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-[#888888] px-2">
              <span>Click anywhere to explore full 10-step design story</span>
              <span className="text-[#111111] font-medium flex items-center gap-1 group-hover:text-[#FF5A36]">
                Explore Case Study <ArrowRight size={12} />
              </span>
            </div>

          </div>
        </div>

      </div>
    </motion.article>
  );
};
