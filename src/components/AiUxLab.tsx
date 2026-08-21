import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Sliders, ArrowRight, Wand2, Eye, Filter, Check, RefreshCcw, Layers, Terminal } from 'lucide-react';

interface AiUxLabProps {
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const AiUxLab: React.FC<AiUxLabProps> = ({ onCursorChange }) => {
  // Active intent mode
  const [activeIntent, setActiveIntent] = useState<'financial-anomaly' | 'dispatch-surge' | 'health-bio'>('financial-anomaly');
  const [filterThreshold, setFilterThreshold] = useState<number>(75);
  const [isAutomatedApplied, setIsAutomatedApplied] = useState<boolean>(false);

  const intentScenarios = [
    {
      id: 'financial-anomaly',
      title: 'Triage 400 Vendor Invoices',
      label: 'Financial Anomaly Detection',
      context: 'User is reviewing Q4 vendor reconciliations with $1.4M pending approval.',
      proactiveUi: 'Dual-pane diff inspector with auto-highlighted variance threshold',
      traditionalChatPrompt: '“Show me which invoices differ from last quarter by more than 15% and prepare a summary email...”'
    },
    {
      id: 'dispatch-surge',
      title: 'Snowstorm Delay Mitigation',
      label: 'Logistics Route Optimization',
      context: 'Mountain route Highway 1A closed due to heavy blizzard conditions.',
      proactiveUi: 'Dynamic corridor capacity slider with auto-grouped fleet reassignments',
      traditionalChatPrompt: '“List all trucks passing through zone 4 and tell me how to reroute them to zone 2...”'
    },
    {
      id: 'health-bio',
      title: 'Biomarker Vitamin Calibration',
      label: 'Nutritional Intake Tuning',
      context: 'Patient blood test indicates ferritin level at 22 ng/mL (low reference range).',
      proactiveUi: 'Micro-encapsulated iron chelate dosage slider with gastro-sensitivity switch',
      traditionalChatPrompt: '“What should I take if my iron is low but normal iron supplements upset my stomach?...”'
    }
  ];

  const currentScenario = intentScenarios.find((s) => s.id === activeIntent)!;

  return (
    <section id="ai-ux-lab" className="py-24 sm:py-32 bg-[#111111] text-[#F7F7F5] border-b border-[#2A2A2A]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="flex items-center gap-2 font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36] animate-pulse"></span>
            <span>SIGNATURE LAB EXPLORATION // AI × UX</span>
          </div>

          <h2 className="editorial-section-title font-sans font-medium text-white leading-tight">
            AI doesn’t need another <span className="font-serif italic font-normal text-[#FF5A36]">chat box.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#999999] leading-relaxed font-normal">
            Exploring what happens when the interface becomes adaptive instead of conversational. Why force users to write text prompts when a context-aware GUI can resolve decisions in a single gesture?
          </p>
        </div>

        {/* Interactive Comparison & Prototype Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Intent Selectors & Philosophy */}
          <div className="lg:col-span-4 space-y-4">
            <span className="font-mono text-xs text-[#777777] uppercase tracking-wider block">
              SELECT WORKFLOW INTENT
            </span>

            <div className="space-y-2.5">
              {intentScenarios.map((scenario) => {
                const isSelected = activeIntent === scenario.id;
                return (
                  <div
                    key={scenario.id}
                    onClick={() => {
                      setActiveIntent(scenario.id as any);
                      setIsAutomatedApplied(false);
                    }}
                    onMouseEnter={() => onCursorChange('INTENT', 'default')}
                    onMouseLeave={() => onCursorChange('', 'default')}
                    className={`p-4 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#1C1C1E] border-[#FF5A36] translate-x-1'
                        : 'bg-[#161618] border-[#2A2A2A] hover:border-[#444444]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-1">
                      <span className="text-[#888888]">{scenario.label}</span>
                      {isSelected && <span className="text-[#FF5A36] text-[10px]">● ACTIVE INTENT</span>}
                    </div>
                    <div className="font-semibold text-sm text-white">{scenario.title}</div>
                    <p className="text-xs text-[#888888] mt-1 line-clamp-2">{scenario.context}</p>
                  </div>
                );
              })}
            </div>

            {/* Subtractive Comparison Callout */}
            <div className="p-4 bg-[#18181B] border border-[#2A2A2A] text-xs font-mono space-y-2 text-[#888888]">
              <div className="text-[#FF5A36] font-semibold flex items-center gap-1.5">
                <Terminal size={13} /> The Chatbot Anti-Pattern
              </div>
              <p className="text-[#777777] italic bg-[#111111] p-2.5 border border-[#27272A] rounded text-[11px]">
                {currentScenario.traditionalChatPrompt}
              </p>
              <div className="text-[10px] text-[#555555]">
                ↑ Requires 24 words of typing, context guessing, and token latency.
              </div>
            </div>
          </div>

          {/* Right: The Dynamic Adaptive Surface */}
          <div className="lg:col-span-8 bg-[#18181A] border border-[#2A2A2E] p-5 sm:p-7 shadow-2xl relative">
            
            {/* Stage Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-[#2A2A2E] mb-5 text-xs font-mono">
              <div className="flex items-center gap-2">
                <Wand2 size={15} className="text-[#FF5A36]" />
                <span className="text-white font-semibold">ADAPTIVE WORKFLOW SURFACE</span>
                <span className="text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2 py-0.5 rounded text-[10px]">
                  PROACTIVE RESOLVER
                </span>
              </div>
              <span className="text-[#777777] text-[11px]">LATENCY: 12ms</span>
            </div>

            {/* Generated Contextual UI based on Active Intent */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIntent}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                {/* Intent Context Card */}
                <div className="p-3.5 bg-[#121214] border border-[#2A2A2E] flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-[#888888] uppercase block">ACTIVE SYSTEM INTENT</span>
                    <span className="text-sm font-semibold text-white">{currentScenario.title}</span>
                  </div>
                  <span className="font-mono text-xs text-[#FF5A36]">{currentScenario.proactiveUi}</span>
                </div>

                {/* Scenario 1: Financial Anomaly Triage */}
                {activeIntent === 'financial-anomaly' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[#AAAAAA]">VARIANCE SENSITIVITY THRESHOLD:</span>
                      <span className="text-white font-bold">{filterThreshold}% ($12,000+ Delta)</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={filterThreshold}
                      onChange={(e) => setFilterThreshold(Number(e.target.value))}
                      className="w-full accent-[#FF5A36] h-2 bg-[#2A2A2E] rounded cursor-pointer"
                    />

                    <div className="p-3 bg-[#121214] border border-[#2A2A2E] space-y-2">
                      <div className="flex justify-between text-[11px] pb-1.5 border-b border-[#222226] text-[#777777]">
                        <span>VENDOR / INVOICE ID</span>
                        <span>VARIANCE</span>
                        <span>ACTION</span>
                      </div>
                      {[
                        { vendor: 'Acme Cloud Services (INV-9921)', diff: '+38.4%', cost: '$48,200', flagged: true },
                        { vendor: 'Global Logistics Hub (INV-8411)', diff: '+18.2%', cost: '$21,400', flagged: true },
                        { vendor: 'Silicon Foundry Fab 3 (INV-1209)', diff: '-2.1%', cost: '$140,000', flagged: false }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-xs py-1">
                          <span className="text-white">{item.vendor}</span>
                          <span className={item.flagged ? 'text-[#FF5A36] font-bold' : 'text-emerald-400'}>
                            {item.diff} ({item.cost})
                          </span>
                          <span className="text-[#888888]">{item.flagged ? 'Needs Sign-off' : 'Auto-Cleared'}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Scenario 2: Dispatch Surge */}
                {activeIntent === 'dispatch-surge' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="p-3 bg-[#121214] border border-[#2A2A2E] space-y-2">
                      <div className="flex justify-between text-white font-medium">
                        <span>CORRIDOR 1A: SNOW BLIZZARD</span>
                        <span className="text-[#FF5A36]">32 TRUCKS BLOCKED</span>
                      </div>
                      <p className="text-[#888888] text-[11px]">
                        AI detected viable alternate bypass through South Valley with only +18m transit delta.
                      </p>
                      <div className="w-full bg-[#2A2A2E] h-2 rounded overflow-hidden">
                        <div className="bg-[#FF5A36] h-full w-3/4"></div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Scenario 3: Health Biomarker */}
                {activeIntent === 'health-bio' && (
                  <div className="space-y-4 font-mono text-xs">
                    <div className="p-3 bg-[#121214] border border-[#2A2A2E] space-y-2">
                      <div className="flex justify-between text-white font-medium">
                        <span>LOW FERRITIN (22 ng/mL)</span>
                        <span className="text-emerald-400">98% ABSORPTION MATCH</span>
                      </div>
                      <p className="text-[#888888] text-[11px]">
                        Recommended: Micro-encapsulated Iron Bisglycinate (25mg) combined with 50mg Ascorbic Acid for non-heme uptake.
                      </p>
                    </div>
                  </div>
                )}

                {/* Automated Execution Button */}
                <div className="pt-3 border-t border-[#2A2A2E] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#777777]">1-Stroke Intent Execution</span>
                  <button
                    onClick={() => setIsAutomatedApplied(!isAutomatedApplied)}
                    onMouseEnter={() => onCursorChange('EXECUTE', 'default')}
                    onMouseLeave={() => onCursorChange('', 'default')}
                    className={`px-4 py-2 text-xs font-mono font-semibold transition-colors flex items-center gap-2 ${
                      isAutomatedApplied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#FF5A36] text-white hover:bg-[#E04825]'
                    }`}
                  >
                    {isAutomatedApplied ? (
                      <>
                        <Check size={14} />
                        <span>WORKFLOW EXECUTED & COMMITTED</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={14} />
                        <span>RESOLVE INTENT DIRECTLY IN 1-CLICK</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
};
