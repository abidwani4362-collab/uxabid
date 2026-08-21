import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EXPERIMENTS } from '../data/experiments';
import { Sparkles, Sliders, Box, Layers, Play, Check } from 'lucide-react';

interface LabSectionProps {
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const LabSection: React.FC<LabSectionProps> = ({ onCursorChange }) => {
  // Motion physics interactive state
  const [stiffness, setStiffness] = useState<number>(300);
  const [damping, setDamping] = useState<number>(20);
  const [motionBoxTrigger, setMotionBoxTrigger] = useState<boolean>(false);

  // Spatial 3D hover angles
  const [spatialAngle, setSpatialAngle] = useState({ x: 12, y: -15 });

  // Token switcher state
  const [activeBrandTheme, setActiveBrandTheme] = useState<'swiss' | 'monochrome' | 'solar'>('swiss');

  return (
    <section id="lab" className="py-24 sm:py-32 bg-[#FFFFFF] border-b border-[#DDDDD8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 sm:pb-16 gap-6 border-b border-[#DDDDD8]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]"></span>
              <span>INDEX // 03</span>
            </div>
            
            <h2 className="editorial-section-title font-sans font-medium text-[#111111]">
              LAB & EXPERIMENTS
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#555555] max-w-md leading-relaxed font-normal">
            Things I’m currently building, breaking, and figuring out across AI ergonomics, physics-based motion, and design token engineering.
          </p>
        </div>

        {/* 4 Interactive Lab Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
          
          {/* LAB 01: AI × UX Adaptive Canvas */}
          <div className="p-6 sm:p-8 bg-[#F7F7F5] border border-[#DDDDD8] space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#888888]">
                <span className="text-[#FF5A36] font-semibold">01 · AI × UX</span>
                <span>PROTOTYPE</span>
              </div>
              <h3 className="text-2xl font-sans font-medium text-[#111111]">
                Contextual Prompt Dissolution
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Replacing conversational AI text prompts with instantaneous parametric GUI controllers tuned to user workflow states.
              </p>
            </div>

            <div className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-[11px] text-[#777777]">
                <span>INTENT: BULK PARCEL TRIAGE</span>
                <span className="text-emerald-600">AUTO-RESOLVED</span>
              </div>
              <div className="w-full bg-[#F7F7F5] h-2 rounded overflow-hidden">
                <div className="bg-[#FF5A36] h-full w-4/5"></div>
              </div>
              <span className="text-[10px] text-[#888888] block">
                Saved 18 conversational round-trips per operator shift.
              </span>
            </div>
          </div>

          {/* LAB 02: Motion Physics Tester */}
          <div className="p-6 sm:p-8 bg-[#F7F7F5] border border-[#DDDDD8] space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#888888]">
                <span className="text-[#FF5A36] font-semibold">02 · KINETIC MOTION</span>
                <span>SPRING LAB</span>
              </div>
              <h3 className="text-2xl font-sans font-medium text-[#111111]">
                State Micro-Dynamics Engine
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Calibrating perceptual completion latency so transitions communicate state without blocking user velocity.
              </p>
            </div>

            {/* Interactive Spring Box */}
            <div className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span>STIFFNESS: {stiffness}</span>
                <span>DAMPING: {damping}</span>
              </div>
              <div className="flex gap-2">
                <input
                  type="range"
                  min="100"
                  max="600"
                  value={stiffness}
                  onChange={(e) => setStiffness(Number(e.target.value))}
                  className="w-1/2 accent-[#111111]"
                  title="Stiffness"
                />
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={damping}
                  onChange={(e) => setDamping(Number(e.target.value))}
                  className="w-1/2 accent-[#FF5A36]"
                  title="Damping"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => setMotionBoxTrigger(!motionBoxTrigger)}
                  className="px-3 py-1 bg-[#111111] text-white text-[11px] flex items-center gap-1 hover:bg-[#FF5A36] transition-colors"
                >
                  <Play size={10} /> Test Spring Impulse
                </button>
                <motion.div
                  animate={{
                    x: motionBoxTrigger ? 40 : 0,
                    rotate: motionBoxTrigger ? 180 : 0
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: stiffness,
                    damping: damping
                  }}
                  className="w-6 h-6 bg-[#FF5A36] rounded-xs shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* LAB 03: Spatial Layering & Depth */}
          <div className="p-6 sm:p-8 bg-[#F7F7F5] border border-[#DDDDD8] space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#888888]">
                <span className="text-[#FF5A36] font-semibold">03 · SPATIAL UI</span>
                <span>DEPTH ENGINE</span>
              </div>
              <h3 className="text-2xl font-sans font-medium text-[#111111]">
                Multi-Plane Elevation Hierarchy
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Investigating how isometric perspective layering clarifies parent-child telemetry trees in control rooms.
              </p>
            </div>

            {/* Interactive 3D Perspective Card */}
            <div
              className="p-6 bg-[#FFFFFF] border border-[#DDDDD8] flex items-center justify-center min-h-[140px] cursor-pointer"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
                const y = -((e.clientX - rect.left) / rect.width - 0.5) * 30;
                setSpatialAngle({ x, y });
              }}
              onMouseLeave={() => setSpatialAngle({ x: 12, y: -15 })}
            >
              <div
                className="w-48 p-3 bg-[#111111] text-white rounded border border-[#444444] shadow-xl text-xs font-mono transition-transform duration-150 ease-out"
                style={{
                  transform: `perspective(600px) rotateX(${spatialAngle.x}deg) rotateY(${spatialAngle.y}deg) translateZ(20px)`
                }}
              >
                <div className="text-[10px] text-[#FF5A36]">LAYER 03 // ELEVATION</div>
                <div className="font-bold mt-1">Spatial Node HUD</div>
                <div className="text-[9px] text-[#AAAAAA] mt-1">Z-Axis Depth Tracking</div>
              </div>
            </div>
          </div>

          {/* LAB 04: Token Architecture */}
          <div className="p-6 sm:p-8 bg-[#F7F7F5] border border-[#DDDDD8] space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#888888]">
                <span className="text-[#FF5A36] font-semibold">04 · DESIGN SYSTEMS</span>
                <span>TOKEN MATRIX</span>
              </div>
              <h3 className="text-2xl font-sans font-medium text-[#111111]">
                Multi-Brand Semantic Tokens
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Architecting unified token hierarchies where brand variables compile cleanly into production CSS and React native tokens.
              </p>
            </div>

            {/* Interactive Token Brand Selector */}
            <div className="p-4 bg-[#FFFFFF] border border-[#DDDDD8] space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#888888]">ACTIVE PALETTE TOKEN:</span>
                <span className="font-semibold text-[#111111] uppercase">{activeBrandTheme}</span>
              </div>
              <div className="flex gap-2">
                {[
                  { id: 'swiss', name: 'Swiss Editorial', bg: '#F7F7F5', text: '#111111', acc: '#FF5A36' },
                  { id: 'monochrome', name: 'Zinc Slate', bg: '#18181B', text: '#F4F4F5', acc: '#38BDF8' },
                  { id: 'solar', name: 'Solar Warm', bg: '#FFFDF9', text: '#292524', acc: '#D97706' }
                ].map((th) => (
                  <button
                    key={th.id}
                    onClick={() => setActiveBrandTheme(th.id as any)}
                    className={`flex-1 py-1.5 px-2 border text-[10px] transition-colors ${
                      activeBrandTheme === th.id
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-[#F7F7F5] text-[#555555] border-[#DDDDD8]'
                    }`}
                  >
                    {th.name}
                  </button>
                ))}
              </div>
              <div className="text-[10px] text-[#777777] flex items-center justify-between pt-1">
                <span>Tokens mapped: 142 variables</span>
                <span className="text-emerald-600 font-semibold">W3C Compliant</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
