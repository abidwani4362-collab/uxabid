import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/profile';
import { ArrowUpRight, Copy, Check, Send, Mail } from 'lucide-react';

interface ContactSectionProps {
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onCursorChange }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquiryText, setInquiryText] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('abid.design@work.io');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryText.trim()) return;
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setInquiryText('');
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 sm:py-36 bg-[#FFFFFF] border-b border-[#DDDDD8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        
        <div className="max-w-4xl space-y-10">
          
          <div className="flex items-center gap-2 font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]"></span>
            <span>GET IN TOUCH</span>
          </div>

          <h2 className="editorial-section-title font-sans font-medium text-[#111111] leading-tight">
            Have a problem worth <span className="font-serif italic font-normal text-[#FF5A36]">designing?</span>
          </h2>

          <p className="text-lg sm:text-xl text-[#555555] leading-relaxed max-w-2xl font-normal">
            Whether you’re architecting an enterprise telemetry system, redefining an AI interaction paradigm, or launching a new product from zero to one — let’s build something obvious together.
          </p>

          {/* Primary Action Row: Direct Email + 1-Click Copy */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <a
              href="mailto:abid.design@work.io"
              onMouseEnter={() => onCursorChange('MAIL', 'link')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className="group inline-flex items-center gap-3 px-6 py-4 bg-[#111111] text-[#F7F7F5] text-sm font-medium hover:bg-[#FF5A36] transition-colors"
              id="contact-email-cta-btn"
            >
              <Mail size={16} />
              <span>LET’S TALK</span>
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              onClick={handleCopyEmail}
              onMouseEnter={() => onCursorChange('COPY', 'default')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className="inline-flex items-center gap-2 px-5 py-4 bg-[#F7F7F5] border border-[#DDDDD8] text-[#111111] text-xs font-mono hover:border-[#111111] transition-colors"
              id="contact-copy-email-btn"
            >
              {copiedEmail ? (
                <>
                  <Check size={14} className="text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">COPIED TO CLIPBOARD</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>COPY EMAIL (abid.design@work.io)</span>
                </>
              )}
            </button>
          </div>

          {/* Minimal Direct Note / Project Brief Composer */}
          <div className="pt-8 border-t border-[#EBEBE6] max-w-xl">
            <form onSubmit={handleSendInquiry} className="space-y-3">
              <span className="font-mono text-xs text-[#888888] uppercase block">
                LEAVE A DIRECT NOTE
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inquiryText}
                  onChange={(e) => setInquiryText(e.target.value)}
                  placeholder="Share a brief overview of your product or challenge..."
                  className="flex-1 px-4 py-2.5 bg-[#F7F7F5] border border-[#DDDDD8] text-xs font-sans text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#111111]"
                />
                <button
                  type="submit"
                  disabled={inquirySent || !inquiryText.trim()}
                  className="px-4 py-2.5 bg-[#111111] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#FF5A36] disabled:opacity-50 transition-colors shrink-0 flex items-center gap-1.5"
                >
                  {inquirySent ? (
                    <>
                      <Check size={13} className="text-emerald-400" />
                      <span>SENT</span>
                    </>
                  ) : (
                    <>
                      <Send size={12} />
                      <span>TRANSMIT</span>
                    </>
                  )}
                </button>
              </div>
              {inquirySent && (
                <p className="font-mono text-[11px] text-emerald-700">
                  ✓ Note captured. I will get back to your inquiry promptly.
                </p>
              )}
            </form>
          </div>

          {/* Social Links List */}
          <div className="pt-8 border-t border-[#DDDDD8] flex flex-wrap items-center gap-6 font-mono text-xs">
            {PROFILE.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => onCursorChange('OPEN', 'link')}
                onMouseLeave={() => onCursorChange('', 'default')}
                className="text-[#555555] hover:text-[#111111] transition-colors flex items-center gap-1 group"
              >
                <span>{social.name}</span>
                <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
