import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onCursorChange }) => {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      setCurrentTime(new Intl.DateTimeFormat('en-GB', options).format(new Date()));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 sm:py-20 bg-[#F7F7F5] border-t border-[#DDDDD8] text-[#111111] font-sans text-xs">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#DDDDD8]">
          
          {/* Left Column: Brand & Role */}
          <div className="md:col-span-4 space-y-2">
            <span className="font-semibold text-lg tracking-tight block text-[#111111]">
              ABID
            </span>
            <p className="text-[#666666] font-mono text-[11px]">
              Senior Product Designer · UX Architecture & Systems
            </p>
            <p className="text-[#888888] text-xs max-w-xs pt-2">
              Turning high-complexity operational and consumer domains into clear, obvious products.
            </p>
          </div>

          {/* Center Column: Section Links */}
          <div className="md:col-span-4 flex flex-col space-y-2.5 font-mono text-xs text-[#555555]">
            <span className="text-[10px] text-[#888888] uppercase tracking-wider block mb-1">
              INDEX DIRECTORY
            </span>
            {[
              { label: 'Selected Work', target: 'work' },
              { label: 'Thinking & Notes', target: 'thinking' },
              { label: 'Signature Lab (AI × UX)', target: 'ai-ux-lab' },
              { label: 'Experiments & Prototypes', target: 'lab' },
              { label: 'About & Operating Principles', target: 'about' },
              { label: 'Get in Touch', target: 'contact' }
            ].map((link) => (
              <button
                key={link.target}
                onClick={() => onNavigate(link.target)}
                onMouseEnter={() => onCursorChange(link.label.toUpperCase(), 'link')}
                onMouseLeave={() => onCursorChange('', 'default')}
                className="text-left hover:text-[#FF5A36] transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Column: Time, Location & Status */}
          <div className="md:col-span-4 space-y-3 font-mono text-xs">
            <span className="text-[10px] text-[#888888] uppercase tracking-wider block">
              LOCATION & TELEMETRY
            </span>
            <div className="flex items-center gap-2 text-[#111111]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Available for selected projects</span>
            </div>
            <div className="text-[#666666]">
              Based in India · Working Globally
            </div>
            <div className="p-2.5 bg-[#FFFFFF] border border-[#DDDDD8] inline-block text-[11px] text-[#333333]">
              LOCAL TIME: <strong className="text-[#111111]">{currentTime || '12:30:00'} IST (UTC+5:30)</strong>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#888888]">
          <div>
            © 2026 Abid. Built with curiosity & systematic discipline.
          </div>

          <div className="flex items-center gap-6">
            <span>SWISS EDITORIAL SYSTEM</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#111111] hover:text-[#FF5A36] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
