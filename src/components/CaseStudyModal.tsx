import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { ProjectPreview } from './ProjectPreviews';
import { 
  X, ArrowLeft, ArrowUpRight, Check, AlertCircle, 
  GitPullRequest, Sliders, Layers, Sparkles, Quote, 
  Cpu, ArrowDown
} from 'lucide-react';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onCursorChange
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>('context');
  const [activeButtonState, setActiveButtonState] = useState<'default' | 'hover' | 'pressed' | 'disabled'>('default');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { story } = project;

  const sections = [
    { id: 'context', label: '01 · Context' },
    { id: 'problem', label: '02 · Problem' },
    { id: 'research', label: '03 · Research' },
    { id: 'opportunity', label: '04 · Opportunity' },
    { id: 'exploration', label: '05 · Exploration' },
    { id: 'solution', label: '06 · Solution' },
    { id: 'interaction', label: '07 · Interaction' },
    { id: 'system', label: '08 · System' },
    { id: 'outcome', label: '09 · Outcome' },
    { id: 'reflection', label: '10 · Reflection' }
  ];

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(`cs-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9500] bg-[#F7F7F5] overflow-y-auto"
        id="case-study-modal-container"
      >
        {/* Sticky Header Nav */}
        <header className="sticky top-0 z-[9600] bg-[#F7F7F5]/95 backdrop-blur-md border-b border-[#DDDDD8] py-4 px-6 sm:px-10 lg:px-16">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            <button
              onClick={onClose}
              onMouseEnter={() => onCursorChange('BACK', 'link')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#111111] hover:text-[#FF5A36] transition-colors"
              id="case-study-back-btn"
            >
              <ArrowLeft size={15} />
              <span>Back to Selected Work</span>
            </button>

            <div className="hidden md:flex items-center gap-6 font-mono text-xs text-[#777777]">
              <span>{project.title}</span>
              <span>/</span>
              <span className="text-[#111111] font-semibold">{project.category}</span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-[#EAEAE5] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              aria-label="Close Case Study"
              id="case-study-close-btn"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Case Study Hero */}
        <div className="border-b border-[#DDDDD8] py-16 sm:py-24 bg-[#FFFFFF]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
            
            <div className="max-w-4xl space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-[#FF5A36]"></span>
                <span>CASE STUDY · {project.year}</span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-medium text-[#111111] leading-[1.06]">
                {project.title}
              </h1>

              <p className="text-2xl sm:text-3xl text-[#333333] font-serif italic leading-snug">
                “{project.tagline}”
              </p>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#EBEBE6] font-mono text-xs">
                <div>
                  <span className="text-[#888888] block mb-1">ROLE</span>
                  <span className="text-[#111111] font-semibold">{project.role}</span>
                </div>
                <div>
                  <span className="text-[#888888] block mb-1">TEAM</span>
                  <span className="text-[#111111]">{project.team}</span>
                </div>
                <div>
                  <span className="text-[#888888] block mb-1">TIMELINE</span>
                  <span className="text-[#111111]">{project.timeline}</span>
                </div>
                <div>
                  <span className="text-[#888888] block mb-1">CLIENT</span>
                  <span className="text-[#111111]">{project.client}</span>
                </div>
              </div>
            </div>

            {/* Hero Visual Preview */}
            <div className="mt-12 p-3 sm:p-5 bg-[#F7F7F5] border border-[#DDDDD8] shadow-lg">
              <ProjectPreview type={project.heroVisualType} accentColor={project.accentColor} />
            </div>

          </div>
        </div>

        {/* 10-Step Narrative Layout: Sticky Left Navigation & Right Content Story */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Sticky Table of Contents (Desktop) */}
            <div className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28 space-y-2 p-4 bg-[#FFFFFF] border border-[#DDDDD8] text-xs font-mono">
                <span className="text-[10px] text-[#888888] uppercase tracking-wider block pb-2 border-b border-[#EBEBE6]">
                  NARRATIVE PHASES
                </span>
                {sections.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full text-left py-1.5 px-2 transition-colors flex items-center justify-between ${
                      activeSectionId === sec.id
                        ? 'bg-[#111111] text-white font-semibold'
                        : 'text-[#666666] hover:text-[#111111] hover:bg-[#F7F7F5]'
                    }`}
                  >
                    <span>{sec.label}</span>
                    {activeSectionId === sec.id && <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]"></span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Narrative Content Body */}
            <div className="lg:col-span-9 space-y-20 sm:space-y-28 max-w-3xl">
              
              {/* 01 CONTEXT */}
              <section id="cs-context" className="space-y-6 pt-4 border-t border-[#DDDDD8]">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  01 // CONTEXT
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  What is the product and why does it exist?
                </h2>
                <p className="text-base sm:text-lg text-[#444444] leading-relaxed">
                  {story.context.whyItExists}
                </p>
                <div className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] space-y-2 text-sm">
                  <span className="font-mono text-xs text-[#888888] uppercase block">TARGET USERS & STAKEHOLDERS</span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {story.context.targetUsers.map((user, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-[#F7F7F5] border border-[#DDDDD8] text-xs font-mono text-[#111111]">
                        {user}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* 02 THE PROBLEM */}
              <section id="cs-problem" className="space-y-6 pt-4 border-t border-[#DDDDD8]">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  02 // THE PROBLEM
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  {story.problem.coreIssue}
                </h2>
                
                {/* Pull Quote */}
                <div className="p-6 bg-[#FFFFFF] border-l-2 border-[#FF5A36] border-y border-r border-[#DDDDD8] space-y-3">
                  <Quote size={20} className="text-[#FF5A36]" />
                  <p className="text-lg font-serif italic text-[#111111] leading-snug">
                    “{story.problem.quote}”
                  </p>
                  <span className="font-mono text-xs text-[#777777] block">
                    — {story.problem.quoteAuthor}
                  </span>
                </div>

                <div className="space-y-3">
                  <span className="font-mono text-xs text-[#888888] uppercase block">CRITICAL FRICTION POINTS</span>
                  <ul className="space-y-2.5">
                    {story.problem.frictionPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#444444]">
                        <AlertCircle size={15} className="text-[#FF5A36] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 03 RESEARCH FINDINGS */}
              <section id="cs-research" className="space-y-6 pt-4 border-t border-[#DDDDD8]">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  03 // WHAT WE LEARNED
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  Evidence-based research insights
                </h2>
                <div className="flex flex-wrap gap-4 text-xs font-mono text-[#666666] pb-2">
                  <span>METHODOLOGY: <strong className="text-[#111111]">{story.research.methodology}</strong></span>
                  <span>·</span>
                  <span>SAMPLE: <strong className="text-[#111111]">{story.research.sampleSize}</strong></span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {story.research.keyFindings.map((finding) => (
                    <div key={finding.number} className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] space-y-2">
                      <div className="font-mono text-xs font-bold text-[#FF5A36]">{finding.number}</div>
                      <h4 className="font-semibold text-sm text-[#111111]">{finding.title}</h4>
                      <p className="text-xs text-[#555555] leading-relaxed">{finding.description}</p>
                      <div className="pt-2 border-t border-[#EBEBE6] font-mono text-[10px] text-[#777777]">
                        Evidence: {finding.evidence}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 04 THE OPPORTUNITY */}
              <section id="cs-opportunity" className="space-y-6 pt-4 border-t border-[#DDDDD8]">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  04 // THE OPPORTUNITY
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  Design Thesis & Strategic Principles
                </h2>
                <p className="text-lg font-serif italic text-[#111111] leading-relaxed p-4 bg-[#FFFFFF] border border-[#DDDDD8]">
                  “{story.opportunity.thesis}”
                </p>
                <div className="space-y-2.5">
                  {story.opportunity.principles.map((principle, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-[#F7F7F5] border border-[#DDDDD8] text-xs font-mono text-[#222222]">
                      <Check size={14} className="text-[#FF5A36] shrink-0" />
                      <span>{principle}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 05 EXPLORATION & DISCARDED CONCEPTS */}
              <section id="cs-exploration" className="space-y-6 pt-4 border-t border-[#DDDDD8]">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  05 // EXPLORATION & REJECTED PATHS
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  Showing discarded directions and why they failed
                </h2>
                <p className="text-sm text-[#555555]">
                  Maturity means understanding why certain seemingly intuitive paths fail in production conditions.
                </p>

                <div className="space-y-4">
                  {story.exploration.discardedConcepts.map((concept, idx) => (
                    <div key={idx} className="p-4 bg-[#FFF8F6] border border-[#FFDDD5] space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-bold text-[#111111]">{concept.name}</span>
                        <span className="text-[#FF5A36] font-semibold">[ DISCARDED ]</span>
                      </div>
                      <p className="text-xs text-[#444444] font-medium">Concept: {concept.concept}</p>
                      <p className="text-xs text-[#773322] leading-relaxed">
                        <strong>Why Rejected:</strong> {concept.reasonRejected}
                      </p>
                    </div>
                  ))}

                  <div className="p-4 bg-[#FFFFFF] border border-[#111111] space-y-1.5">
                    <span className="font-mono text-xs text-[#FF5A36] font-bold block">★ BREAKTHROUGH INSIGHT</span>
                    <p className="text-sm text-[#111111] font-medium">{story.exploration.breakthroughInsight}</p>
                  </div>
                </div>
              </section>

              {/* 06 THE SOLUTION */}
              <section id="cs-solution" className="space-y-6 pt-4 border-t border-[#DDDDD8]">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  06 // THE SHIPPED SOLUTION
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  Unified Experience Architecture
                </h2>
                <p className="text-base text-[#444444] leading-relaxed">{story.solution.summary}</p>

                <div className="space-y-4 pt-2">
                  {story.solution.coreFeatures.map((feat, idx) => (
                    <div key={idx} className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-bold text-[#111111]">{feat.title}</span>
                        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">{feat.impactDetail}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">{feat.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 07 INTERACTION DESIGN */}
              <section id="cs-interaction" className="space-y-6 pt-4 border-t border-[#DDDDD8]">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  07 // INTERACTION & MICRO-STATES
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  Tactile Ergonomics & Micro-interactions
                </h2>
                <p className="text-sm sm:text-base text-[#444444] leading-relaxed">{story.interaction.flowDescription}</p>

                <div className="space-y-2.5">
                  {story.interaction.microInteractions.map((micro, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-[#FFFFFF] border border-[#DDDDD8] text-xs font-mono text-[#333333]">
                      <Sliders size={14} className="text-[#FF5A36] shrink-0" />
                      <span>{micro}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 08 DESIGN SYSTEM */}
              <section id="cs-system" className="space-y-6 pt-4 border-t border-[#DDDDD8]">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  08 // SYSTEM & TOKENS
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  Component Architecture & Tokens
                </h2>

                {/* Token Table */}
                <div className="overflow-x-auto border border-[#DDDDD8] bg-[#FFFFFF]">
                  <table className="w-full text-left font-mono text-xs">
                    <thead className="bg-[#F7F7F5] border-b border-[#DDDDD8] text-[#888888]">
                      <tr>
                        <th className="p-3">TOKEN DOMAIN</th>
                        <th className="p-3">SPECIFICATION</th>
                        <th className="p-3">RATIONALE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EBEBE6]">
                      {story.designSystem.tokens.map((tok, idx) => (
                        <tr key={idx} className="hover:bg-[#FBFBFA]">
                          <td className="p-3 font-semibold text-[#111111]">{tok.type}</td>
                          <td className="p-3 text-[#FF5A36]">{tok.spec}</td>
                          <td className="p-3 text-[#666666]">{tok.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Interactive Component State Inspector */}
                <div className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] space-y-3">
                  <span className="font-mono text-xs text-[#888888] uppercase block">
                    INTERACTIVE COMPONENT STATE TESTER
                  </span>
                  
                  <div className="flex items-center gap-2 pb-2">
                    {(['default', 'hover', 'pressed', 'disabled'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => setActiveButtonState(st)}
                        className={`px-2.5 py-1 text-xs font-mono uppercase transition-colors border ${
                          activeButtonState === st
                            ? 'bg-[#111111] text-white border-[#111111]'
                            : 'bg-[#F7F7F5] text-[#666666] border-[#DDDDD8]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <div className="p-6 bg-[#F7F7F5] border border-[#DDDDD8] flex items-center justify-center min-h-[100px]">
                    <button
                      disabled={activeButtonState === 'disabled'}
                      className={`px-4 py-2 text-xs font-mono font-medium transition-all ${
                        activeButtonState === 'default'
                          ? 'bg-[#111111] text-white'
                          : activeButtonState === 'hover'
                          ? 'bg-[#FF5A36] text-white translate-y-[-1px] shadow-sm'
                          : activeButtonState === 'pressed'
                          ? 'bg-[#E04825] text-white translate-y-[1px] scale-98'
                          : 'bg-[#DDDDD8] text-[#888888] cursor-not-allowed'
                      }`}
                    >
                      <span>Action Component ({activeButtonState})</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* 09 OUTCOME & IMPACT */}
              <section id="cs-outcome" className="space-y-6 pt-4 border-t border-[#DDDDD8]">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  09 // MEASURABLE OUTCOME
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  Quantitative & Qualitative Impact
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {story.outcome.metrics.map((metric, idx) => (
                    <div key={idx} className="p-5 bg-[#FFFFFF] border border-[#DDDDD8] space-y-1 text-center">
                      <div className="text-3xl sm:text-4xl font-sans font-bold text-[#111111]">
                        {metric.value}
                      </div>
                      <div className="font-semibold text-xs text-[#111111]">{metric.label}</div>
                      {metric.sublabel && (
                        <div className="text-[11px] font-mono text-[#888888]">{metric.sublabel}</div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] space-y-2">
                  <span className="font-mono text-xs text-[#888888] uppercase block">ORGANIZATIONAL RECEPTION</span>
                  <ul className="space-y-2 text-xs text-[#444444]">
                    {story.outcome.qualitativeFeedback.map((fb, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <Check size={13} className="text-emerald-600 shrink-0" />
                        <span>{fb}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 10 REFLECTION */}
              <section id="cs-reflection" className="space-y-6 pt-4 border-t border-[#DDDDD8] pb-12">
                <div className="font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
                  10 // REFLECTION & LEARNINGS
                </div>
                <h2 className="text-2xl sm:text-3xl font-sans font-medium text-[#111111]">
                  What I would change in the next iteration
                </h2>

                <div className="p-5 bg-[#FFFFFF] border border-[#DDDDD8] space-y-3">
                  <span className="font-mono text-xs text-[#888888] uppercase block">KEY TAKEAWAYS</span>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#444444]">
                    {story.reflection.learnings.map((lrn, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#FF5A36] font-mono">→</span>
                        <span>{lrn}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-[#EBEBE6] text-xs font-mono text-[#666666]">
                    <strong className="text-[#111111]">NEXT TIME:</strong> {story.reflection.whatIWouldChange}
                  </div>
                </div>

                {/* Bottom Close / Return Button */}
                <div className="pt-6 flex justify-between items-center">
                  <button
                    onClick={onClose}
                    className="px-6 py-3 bg-[#111111] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#FF5A36] transition-colors"
                  >
                    Close Case Study
                  </button>
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="text-xs font-mono text-[#777777] hover:text-[#111111] flex items-center gap-1"
                  >
                    <span>Back to Top</span>
                    <ArrowDown size={12} className="rotate-180" />
                  </button>
                </div>
              </section>

            </div>
          </div>
        </div>

      </motion.div>
    </AnimatePresence>
  );
};
