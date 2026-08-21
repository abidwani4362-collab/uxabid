import React from 'react';
import { motion } from 'motion/react';
import { Article } from '../types';
import { ArrowUpRight, Clock, Calendar } from 'lucide-react';

interface ThinkingSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onCursorChange: (text: string, variant: 'default' | 'project' | 'link' | 'explore' | 'drag') => void;
}

export const ThinkingSection: React.FC<ThinkingSectionProps> = ({
  articles,
  onSelectArticle,
  onCursorChange
}) => {
  return (
    <section id="thinking" className="py-24 sm:py-32 bg-[#F7F7F5] border-b border-[#DDDDD8]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-12 sm:pb-16 gap-6 border-b border-[#DDDDD8]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-[#FF5A36] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]"></span>
              <span>INDEX // 02</span>
            </div>
            
            <h2 className="editorial-section-title font-sans font-medium text-[#111111]">
              THINKING
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#555555] max-w-md leading-relaxed font-normal">
            Notes, essays, and critiques from designing digital products, systems architecture, and human interfaces.
          </p>
        </div>

        {/* Editorial Articles Stream */}
        <div className="divide-y divide-[#DDDDD8]">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => onSelectArticle(article)}
              onMouseEnter={() => onCursorChange('READ', 'link')}
              onMouseLeave={() => onCursorChange('', 'default')}
              className="py-10 sm:py-14 group cursor-pointer transition-colors"
              id={`article-item-${article.slug}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-baseline">
                
                {/* Meta Left */}
                <div className="lg:col-span-3 space-y-1 font-mono text-xs text-[#777777]">
                  <div className="text-[#FF5A36] font-semibold">0{index + 1} // {article.category}</div>
                  <div className="flex items-center gap-3 text-[11px] text-[#999999]">
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>

                {/* Title & Excerpt Center */}
                <div className="lg:col-span-8 space-y-3">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-medium text-[#111111] group-hover:text-[#FF5A36] transition-colors leading-tight">
                    {article.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#666666] leading-relaxed max-w-2xl">
                    {article.excerpt}
                  </p>
                </div>

                {/* Arrow Right */}
                <div className="lg:col-span-1 flex justify-end">
                  <div className="w-10 h-10 rounded-full border border-[#DDDDD8] flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-white group-hover:border-[#111111] transition-all">
                    <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};
