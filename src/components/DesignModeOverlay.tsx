import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Layers, Grid, Type, Cpu } from 'lucide-react';

interface DesignModeOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignModeOverlay: React.FC<DesignModeOverlayProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 pointer-events-none z-[9900]"
          id="design-mode-overlay"
        >
          {/* 12-Column Grid Lines */}
          <div className="max-w-[1440px] mx-auto h-full px-6 sm:px-10 lg:px-16 grid grid-cols-12 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="h-full bg-[#FF5A36]/[0.035] border-x border-[#FF5A36]/[0.15] relative flex flex-col justify-between py-4"
              >
                <span className="font-mono text-[10px] text-[#FF5A36]/60 px-1 select-none">
                  COL {i + 1}
                </span>
                <span className="font-mono text-[9px] text-[#FF5A36]/40 px-1 select-none">
                  1/12
                </span>
              </div>
            ))}
          </div>

          {/* Floating Design System HUD Panel (Pointer events enabled for this panel only) */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-6 right-6 pointer-events-auto bg-[#111111] text-[#F7F7F5] p-5 rounded-lg border border-[#333333] shadow-2xl z-[9950] max-w-sm w-full font-mono text-xs"
            id="design-mode-hud"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#2A2A2A] mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5A36] animate-pulse"></span>
                <span className="font-semibold text-white tracking-wider">SYSTEM INSPECTOR</span>
              </div>
              <button
                onClick={onClose}
                className="text-[#888888] hover:text-white transition-colors p-1"
                title="Close Design Mode"
                id="close-design-mode-btn"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-2.5 text-[11px] text-[#AAAAAA]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#DDDDD8]"><Grid size={12} className="text-[#FF5A36]" /> Grid System</span>
                <span className="text-white font-medium">12-Col · 1440px Max · 24px Gap</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#DDDDD8]"><Layers size={12} className="text-[#FF5A36]" /> Spacing Base</span>
                <span className="text-white font-medium">8pt Spatial Baseline Scale</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#DDDDD8]"><Type size={12} className="text-[#FF5A36]" /> Typography</span>
                <span className="text-white font-medium">Inter + Instrument Serif</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[#DDDDD8]"><Cpu size={12} className="text-[#FF5A36]" /> Core Palette</span>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full bg-[#F7F7F5] border border-gray-400" title="#F7F7F5 Canvas"></span>
                  <span className="w-3 h-3 rounded-full bg-[#111111]" title="#111111 Dark"></span>
                  <span className="w-3 h-3 rounded-full bg-[#FF5A36]" title="#FF5A36 Accent"></span>
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-[#2A2A2A] text-[10px] text-[#777777] flex items-center justify-between">
              <span>Press <kbd className="bg-[#222222] px-1.5 py-0.5 rounded text-white border border-[#444444]">ESC</kbd> or toggle button to exit</span>
              <span className="text-[#FF5A36]">Active</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
