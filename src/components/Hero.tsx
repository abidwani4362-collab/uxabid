import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Layers, Sparkles, Sliders, GitBranch, ArrowRight } from 'lucide-react';

interface HeroProps {
  onExploreWork: () => void;
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onCursorChange }) => {
  const [activeNode, setActiveNode] = useState<number>(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const processNodes = [
    {
      id: 0,
      title: 'Problem Deconstruction',
      label: '01 · ANALYSIS',
      description: 'Isolate root friction from symptomatic operational noise.',
      icon: GitBranch,
      spec: 'Cognitive Task Audits',
      status: 'Validated'
    },
    {
      id: 1,
      title: 'Context Resolver',
      label: '02 · ARCHITECTURE',
      description: 'Structure information hierarchy around immediate decision needs.',
      icon: Layers,
      spec: 'Progressive Disclosure',
      status: 'Active'
    },
    {
      id: 2,
      title: 'System Synthesis',
      label: '03 · SYSTEM',
      description: 'Transform verified flows into reusable, scalable tokenized UI.',
      icon: Sliders,
      spec: '8pt Token Matrix',
      status: 'Scaled'
    },
    {
      id: 3,
      title: 'Production Polish',
      label: '04 · SHIP',
      description: 'Refine micro-interactions, responsive states, and edge cases.',
      icon: Sparkles,
      spec: '60fps Micro-States',
      status: 'Shipped'
    }
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePos({ x, y });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-36 pb-12 overflow-hidden border-b border-[#DDDDD8]"
    >
      <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 flex-1 flex flex-col justify-between">
        
        {/* Top Editorial Metadata */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DDDDD8] text-xs font-mono text-[#666666]"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#FF5A36]"></span>
            <span className="text-[12px] tracking-[0.1em] text-[#666666] font-medium uppercase">
              PRODUCT DESIGNER · BASED IN INDIA
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="tracking-widest uppercase text-[#888888] text-[11px]">
              WORKING GLOBALLY
            </span>
            <span className="hidden sm:inline-block text-[#DDDDD8]">|</span>
            <span className="hidden sm:inline-block text-[#666666] text-[11px]">
              6+ YRS SENIORITY
            </span>
          </div>
        </motion.div>

        {/* Center Grid: Left Statement & Right Interactive Process Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 py-12 lg:py-16 items-start">
          
          {/* Left Column: Bold Clean Editorial Positioning */}
          <div className="lg:col-span-8 flex flex-col justify-center space-y-6 sm:space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="editorial-hero-title font-sans font-medium text-[#111111] tracking-[-0.03em]"
            >
              Making complex <br className="hidden sm:inline" />
              products feel <span className="serif font-normal text-[#111111]">obvious.</span>
            </motion.h1>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-2 items-center">
              <div className="sm:col-span-8">
                <div className="flex flex-col gap-3">
                  <div className="h-[1px] w-full bg-[#DDDDD8]"></div>
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-[16px] leading-relaxed text-[#666666] font-normal"
                  >
                    I design digital products, systems and experiences that turn complicated problems into clear, useful interactions.
                  </motion.p>
                </div>
              </div>

              <div className="sm:col-span-4 flex sm:justify-end">
                <button
                  onClick={onExploreWork}
                  onMouseEnter={() => onCursorChange('EXPLORE', 'link')}
                  onMouseLeave={() => onCursorChange('', 'default')}
                  className="text-[13px] font-medium tracking-tight border-b border-[#111111] pb-1 hover:text-[#FF5A36] hover:border-[#FF5A36] transition-colors cursor-pointer inline-flex items-center gap-2"
                  id="hero-explore-work-btn"
                >
                  <span>Explore selected work</span>
                  <ArrowDown size={14} className="text-[#111111]" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Clean System Logic & Process Blueprint */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            onMouseMove={handleMouseMove}
            className="lg:col-span-4 relative"
            id="hero-interactive-process-blueprint"
          >
            <div
              className="relative p-6 sm:p-7 bg-[#FFFFFF] border border-[#DDDDD8] shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition-transform duration-200 ease-out"
              style={{
                transform: `perspective(1000px) rotateX(${-mousePos.y * 0.4}deg) rotateY(${mousePos.x * 0.4}deg)`
              }}
            >
              {/* Blueprint Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#EBEBE6]">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#111111]"></div>
                  <span className="font-mono text-[11px] font-semibold text-[#111111] tracking-wider uppercase">
                    PROCESS BLUEPRINT
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#FF5A36] bg-[#FF5A36]/10 px-2 py-0.5 rounded">
                  INTERACTIVE NODES
                </span>
              </div>

              {/* Node List with Connector Lines */}
              <div className="space-y-3 relative">
                {/* Visual Connector Line */}
                <div className="absolute left-[18px] top-4 bottom-4 w-[1px] bg-[#E5E5DF] z-0" />

                {processNodes.map((node) => {
                  const Icon = node.icon;
                  const isSelected = activeNode === node.id;

                  return (
                    <motion.div
                      key={node.id}
                      onClick={() => setActiveNode(node.id)}
                      onMouseEnter={() => onCursorChange('SELECT', 'default')}
                      onMouseLeave={() => onCursorChange('', 'default')}
                      className={`relative z-10 p-3 sm:p-3.5 transition-all duration-200 cursor-pointer border ${
                        isSelected
                          ? 'bg-[#F7F7F5] border-[#111111] shadow-xs translate-x-1'
                          : 'bg-white border-[#EBEBE6] hover:border-[#CCCCCC]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-7 h-7 rounded flex items-center justify-center text-xs transition-colors ${
                              isSelected
                                ? 'bg-[#111111] text-white'
                                : 'bg-[#EFEFEA] text-[#555555]'
                            }`}
                          >
                            <Icon size={14} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] text-[#888888]">
                                {node.label}
                              </span>
                              <span className="font-medium text-xs text-[#111111]">
                                {node.title}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#666666] mt-0.5 line-clamp-1">
                              {node.description}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`font-mono text-[9px] px-1.5 py-0.5 rounded shrink-0 ${
                            isSelected
                              ? 'bg-[#FF5A36] text-white'
                              : 'bg-[#EFEFEA] text-[#777777]'
                          }`}
                        >
                          {node.spec}
                        </span>
                      </div>

                      {/* Expanded Details on Active Node */}
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-2.5 pt-2 border-t border-[#DDDDD8] flex items-center justify-between text-[10px] font-mono text-[#555555]"
                        >
                          <span>STATUS: <strong className="text-[#111111]">{node.status}</strong></span>
                          <span className="text-[#FF5A36] flex items-center gap-1">
                            Applied in Case Studies <ArrowRight size={10} />
                          </span>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Blueprint Footer Specs */}
              <div className="mt-4 pt-3 border-t border-[#EBEBE6] flex items-center justify-between font-mono text-[10px] text-[#888888]">
                <span>METHODOLOGY // SUBTRACTIVE</span>
                <span className="text-[#111111] font-medium">DISCIPLINE OVER NOISE</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Bottom Bar: Live Capabilities & Client Focus */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-6 border-t border-[#DDDDD8]/60 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#777777]"
        >
          <div className="flex items-center gap-6">
            <span>CORE FOCUS:</span>
            <span className="text-[#111111] font-medium">ENTERPRISE LOGISTICS</span>
            <span className="text-[#111111] font-medium">SPATIAL & TRAVEL UX</span>
            <span className="text-[#111111] font-medium">INDUSTRIAL SCADA</span>
            <span className="text-[#111111] font-medium">AI × ADAPTIVE SYSTEMS</span>
          </div>
          <div className="text-[#888888]">
            SWISS GRID · 8PT SYSTEM
          </div>
        </motion.div>

      </div>
    </section>
  );
};
