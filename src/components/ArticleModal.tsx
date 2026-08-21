import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Article } from '../types';
import { X, ArrowLeft, Clock, Calendar, Bookmark, Share2 } from 'lucide-react';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  onCursorChange
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (article) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9500] bg-[#F7F7F5] overflow-y-auto"
        id="article-reader-modal"
      >
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-[9600] bg-[#F7F7F5]/95 backdrop-blur-md border-b border-[#DDDDD8] py-4 px-6 sm:px-10 lg:px-16">
          <div className="max-w-[800px] mx-auto flex items-center justify-between">
            <button
              onClick={onClose}
              onMouseEnter={() => onCursorChange('BACK', 'link')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#111111] hover:text-[#FF5A36] transition-colors"
              id="article-back-btn"
            >
              <ArrowLeft size={15} />
              <span>Back to Thinking</span>
            </button>

            <span className="font-mono text-xs text-[#888888]">ESSAY / NOTES</span>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-[#EAEAE5] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
              aria-label="Close Article"
              id="article-close-btn"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Article Reading Content Container */}
        <article className="max-w-[760px] mx-auto px-6 py-16 sm:py-24 space-y-10">
          
          {/* Metadata */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]"></span>
              <span>{article.category}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-sans font-medium text-[#111111] leading-[1.12]">
              {article.title}
            </h1>

            <p className="text-xl sm:text-2xl text-[#555555] font-serif italic leading-relaxed">
              {article.subtitle}
            </p>

            <div className="flex items-center gap-6 pt-4 border-t border-[#DDDDD8] font-mono text-xs text-[#777777]">
              <span className="flex items-center gap-1.5">
                <Calendar size={13} /> {article.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} /> {article.readTime}
              </span>
              <span>By Abid</span>
            </div>
          </div>

          {/* Key Excerpt */}
          <div className="p-6 bg-[#FFFFFF] border-l-2 border-[#111111] border-y border-r border-[#DDDDD8] text-base sm:text-lg font-serif italic text-[#222222] leading-relaxed">
            {article.excerpt}
          </div>

          {/* Essay Body Paragraphs */}
          <div className="space-y-6 text-base sm:text-lg text-[#333333] leading-[1.75] font-sans">
            {article.content.map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Key Takeaway Card */}
          <div className="p-6 bg-[#FFFFFF] border border-[#DDDDD8] space-y-2">
            <span className="font-mono text-xs text-[#FF5A36] uppercase tracking-wider block font-bold">
              ★ CORE TAKEAWAY
            </span>
            <p className="text-base text-[#111111] font-medium leading-relaxed">
              {article.keyTakeaway}
            </p>
          </div>

          {/* Footer Navigation */}
          <div className="pt-10 border-t border-[#DDDDD8] flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-[#111111] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#FF5A36] transition-colors"
            >
              ← Back to All Articles
            </button>
            <span className="font-mono text-xs text-[#888888]">Abid · Product Designer</span>
          </div>

        </article>
      </motion.div>
    </AnimatePresence>
  );
};
