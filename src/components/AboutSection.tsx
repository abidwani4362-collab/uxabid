import React from 'react';
import { motion } from 'motion/react';
import { PROFILE, BEYOND_DESIGN } from '../data/profile';
import { Camera, Keyboard, Radio, Layers, BookOpen, ArrowUpRight, Check, Sparkles } from 'lucide-react';

interface AboutSectionProps {
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onCursorChange }) => {
  const iconMap: Record<string, React.ElementType> = {
    Camera,
    Keyboard,
    Radio,
    Layers,
    BookOpen
  };

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F7F7F5] border-b border-[#DDDDD8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 sm:pb-16 gap-6 border-b border-[#DDDDD8]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]"></span>
              <span>INDEX // 04</span>
            </div>
            
            <h2 className="editorial-section-title font-sans font-medium text-[#111111]">
              ABOUT & CRAFT
            </h2>
          </div>

          <div className="flex items-center gap-6 font-mono text-xs text-[#777777]">
            <span>6+ YEARS SENIORITY</span>
            <span>·</span>
            <span>20+ SHIPPED INITIATIVES</span>
          </div>
        </div>

        {/* Bio & Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 items-start">
          
          {/* Left Column: Big Lead Statement & Metrics */}
          <div className="lg:col-span-6 space-y-8">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-medium text-[#111111] leading-tight">
              I’m Abid — a product designer who enjoys turning <span className="font-serif italic text-[#FF5A36]">messy problems</span> into clear experiences.
            </h3>

            <div className="space-y-4 text-base sm:text-lg text-[#555555] leading-relaxed font-normal">
              {PROFILE.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Seniority Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#DDDDD8]">
              {PROFILE.stats.map((stat, i) => (
                <div key={i} className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] space-y-1">
                  <div className="text-2xl sm:text-3xl font-sans font-bold text-[#111111]">{stat.value}</div>
                  <div className="text-xs font-semibold text-[#111111]">{stat.label}</div>
                  <div className="text-[10px] font-mono text-[#888888]">{stat.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Core Design Principles */}
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-xs text-[#888888] uppercase tracking-wider block">
              OPERATING PRINCIPLES
            </span>

            <div className="space-y-4">
              {PROFILE.principles.map((principle) => (
                <div key={principle.number} className="p-5 bg-[#FFFFFF] border border-[#DDDDD8] space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-[#111111]">{principle.title}</span>
                    <span className="text-[#FF5A36]">{principle.number}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Download/Resume Strip */}
            <div className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-[#111111] font-semibold">Available for Q3/Q4 Design Engagements</span>
              </div>
              <a
                href="#contact"
                className="text-[#FF5A36] hover:underline flex items-center gap-1"
              >
                Inquire ↗
              </a>
            </div>
          </div>

        </div>

        {/* BEYOND DESIGN: Horizontal Interactive Gallery */}
        <div className="mt-20 sm:mt-28 pt-12 border-t border-[#DDDDD8] space-y-8">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest block">
                INFLUENCES & INTERESTS
              </span>
              <h4 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                Beyond Product Design
              </h4>
            </div>
            <span className="hidden sm:inline-block font-mono text-xs text-[#888888]">
              INTERACTIVE REEL
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BEYOND_DESIGN.map((item) => {
              const Icon = iconMap[item.iconName] || Sparkles;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => onCursorChange('INTEREST', 'default')}
                  onMouseLeave={() => onCursorChange('', 'default')}
                  className="p-5 bg-[#FFFFFF] border border-[#DDDDD8] space-y-3 hover:border-[#111111] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-8 h-8 rounded bg-[#F7F7F5] border border-[#DDDDD8] flex items-center justify-center text-[#111111]">
                      <Icon size={16} />
                    </div>
                    <span className="font-mono text-[10px] text-[#FF5A36] uppercase">
                      {item.category}
                    </span>
                  </div>

                  <div>
                    <h5 className="font-semibold text-sm text-[#111111]">{item.title}</h5>
                    <p className="text-xs text-[#666666] mt-1 leading-relaxed">{item.description}</p>
                  </div>

                  <div className="pt-2 border-t border-[#EBEBE6] font-mono text-[10px] text-[#888888]">
                    {item.detail}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
