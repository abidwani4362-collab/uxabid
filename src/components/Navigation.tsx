import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Grid } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  designMode: boolean;
  onToggleDesignMode: () => void;
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeSection,
  onNavigate,
  designMode,
  onToggleDesignMode,
  onCursorChange
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Work', target: 'work' },
    { label: 'Thinking', target: 'thinking' },
    { label: 'Lab', target: 'lab' },
    { label: 'About', target: 'about' }
  ];

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[900] transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F7F7F5]/90 backdrop-blur-md border-b border-[#DDDDD8] py-3.5'
            : 'bg-transparent py-6'
        }`}
        id="main-navigation"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <button
            onClick={() => handleLinkClick('hero')}
            onMouseEnter={() => onCursorChange('HOME', 'link')}
            onMouseLeave={() => onCursorChange('', 'default')}
            className="group flex items-baseline gap-2.5 text-left focus:outline-none"
            id="brand-logo-btn"
          >
            <span className="text-[15px] font-semibold tracking-tight text-[#111111] group-hover:text-[#FF5A36] transition-colors">
              ABID
            </span>
          </button>

          {/* Desktop Center Links */}
          <nav className="hidden md:flex items-center gap-10 text-[14px] text-[#666666]">
            {navLinks.map((link) => {
              const isActive = activeSection === link.target;
              return (
                <button
                  key={link.target}
                  onClick={() => handleLinkClick(link.target)}
                  onMouseEnter={() => onCursorChange(link.label.toUpperCase(), 'link')}
                  onMouseLeave={() => onCursorChange('', 'default')}
                  className={`relative py-1 transition-colors hover:text-[#111111] ${
                    isActive ? 'text-[#111111] font-medium' : 'text-[#666666]'
                  }`}
                  id={`nav-link-${link.target}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[#FF5A36]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right CTA & Design Mode Switch */}
          <div className="hidden md:flex items-center gap-6">
            {/* Design Mode Toggle Button */}
            <button
              onClick={onToggleDesignMode}
              onMouseEnter={() => onCursorChange('GRID', 'default')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono transition-all border ${
                designMode
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-transparent text-[#777777] border-[#DDDDD8] hover:border-[#111111] hover:text-[#111111]'
              }`}
              title="Toggle Systematic Grid & Specs"
              id="nav-design-mode-toggle"
            >
              <Grid size={12} className={designMode ? 'text-[#FF5A36]' : ''} />
              <span>GRID // SPEC</span>
            </button>

            {/* Let's Talk CTA */}
            <button
              onClick={() => handleLinkClick('contact')}
              onMouseEnter={() => onCursorChange('TALK', 'link')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className="text-[14px] font-normal text-[#111111] hover:text-[#FF5A36] transition-colors py-1 group flex items-center gap-1"
              id="nav-contact-btn"
            >
              <span>Let's talk</span>
              <span className="accent-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={onToggleDesignMode}
              className={`p-1.5 rounded text-xs font-mono border ${
                designMode ? 'bg-[#111111] text-white' : 'text-[#777777] border-[#DDDDD8]'
              }`}
              id="mobile-design-mode-toggle"
            >
              <Grid size={14} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#111111] focus:outline-none"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[850] bg-[#F7F7F5] flex flex-col justify-between p-6 sm:p-10 pt-28 md:hidden"
            id="mobile-fullscreen-menu"
          >
            <div className="space-y-6">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#888888] block">
                Navigation
              </span>
              <nav className="flex flex-col space-y-5">
                {navLinks.map((link) => (
                  <button
                    key={link.target}
                    onClick={() => handleLinkClick(link.target)}
                    className="text-3xl font-serif text-left text-[#111111] hover:text-[#FF5A36] transition-colors flex items-center justify-between group"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#999999] group-hover:text-[#FF5A36]">
                      / 0{navLinks.indexOf(link) + 1}
                    </span>
                  </button>
                ))}
                <button
                  onClick={() => handleLinkClick('contact')}
                  className="text-3xl font-serif text-left text-[#FF5A36] pt-4 flex items-center gap-2"
                >
                  <span>Let's talk</span>
                  <ArrowUpRight size={26} />
                </button>
              </nav>
            </div>

            {/* Mobile Menu Footer Info */}
            <div className="border-t border-[#DDDDD8] pt-6 space-y-2 text-xs text-[#666666]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="font-medium text-[#111111]">Available for selected projects</span>
              </div>
              <p className="font-mono text-[11px]">Based in India · Working globally</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
