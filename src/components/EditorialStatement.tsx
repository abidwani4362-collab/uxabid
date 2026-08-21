import React from 'react';
import { motion } from 'motion/react';

interface EditorialStatementProps {
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const EditorialStatement: React.FC<EditorialStatementProps> = ({ onCursorChange }) => {
  return (
    <section className="py-20 sm:py-28 border-b border-[#DDDDD8] bg-[#F7F7F5] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          
          {/* Statement Left */}
          <div className="lg:col-span-6 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#888888]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]"></span>
              <span>CORE PHILOSOPHY</span>
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              onMouseEnter={() => onCursorChange('PHILOSOPHY', 'default')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className="text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.18] font-medium tracking-tight text-[#111111]"
            >
              Good design isn’t about adding more. It’s about knowing what to <span className="serif italic accent-text">remove.</span>
            </motion.blockquote>

            <p className="text-[#666666] text-sm sm:text-base leading-relaxed max-w-lg font-normal">
              Every unnecessary setting, ambiguous label, or gratuitous animation creates cognitive friction. Senior design is the discipline of protecting user velocity.
            </p>
          </div>

          {/* Minimal Vector System Logic Diagram Right */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row sm:justify-end items-start sm:items-center gap-8 pt-4 lg:pt-0">
            <div className="relative w-64 h-28 flex flex-col items-center justify-center p-4 bg-[#FFFFFF] border border-[#DDDDD8] shadow-xs">
              <svg width="200" height="60" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 30 L190 30" stroke="#DDDDD8" strokeWidth="1" />
                <circle cx="40" cy="30" r="5" fill="#111111" />
                <circle cx="100" cy="30" r="5" stroke="#111111" strokeWidth="1" fill="white" />
                <circle cx="160" cy="30" r="5" stroke="#111111" strokeWidth="1" fill="white" />
                <path d="M40 15 L40 45" stroke="#FF5A36" strokeWidth="1.5" />
              </svg>
              <span className="text-[10px] font-mono tracking-widest text-[#888888] uppercase mt-1">
                System Logic v.01 // Subtractive
              </span>
            </div>

            <div className="font-mono text-xs text-[#777777] space-y-1">
              <div className="text-[#111111] font-semibold">12-COL HARMONY</div>
              <div>Baseline Spacing 8pt</div>
              <div>Perceptual Zero-Latency</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

