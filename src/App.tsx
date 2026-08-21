import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { EditorialStatement } from './components/EditorialStatement';
import { SelectedWork } from './components/SelectedWork';
import { CaseStudyModal } from './components/CaseStudyModal';
import { AiUxLab } from './components/AiUxLab';
import { ThinkingSection } from './components/ThinkingSection';
import { ArticleModal } from './components/ArticleModal';
import { LabSection } from './components/LabSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { DesignModeOverlay } from './components/DesignModeOverlay';
import { PROJECTS } from './data/projects';
import { ARTICLES } from './data/thinking';
import { Project, Article } from './types';

export default function App() {
  // Navigation active section
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Case study modal state
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Article reader modal state
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Design mode easter egg state
  const [designMode, setDesignMode] = useState<boolean>(false);

  // Custom cursor state
  const [cursorText, setCursorText] = useState<string>('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'project' | 'link' | 'explore' | 'drag'>('default');

  const handleCursorChange = (
    text: string,
    variant: 'default' | 'project' | 'link' | 'explore' | 'drag'
  ) => {
    setCursorText(text);
    setCursorVariant(variant);
  };

  // Listen to URL hash routing for direct case study linking (e.g. #work-fastbeetle or /work/fastbeetle)
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('work/')) {
        const slug = hash.replace('work/', '');
        const found = PROJECTS.find((p) => p.slug === slug);
        if (found) setSelectedProject(found);
      } else if (hash.startsWith('article/')) {
        const slug = hash.replace('article/', '');
        const found = ARTICLES.find((a) => a.slug === slug);
        if (found) setSelectedArticle(found);
      }
    };

    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  // Sync scroll position with active navigation link
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'work', 'thinking', 'lab', 'about', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCaseStudy = (project: Project) => {
    setSelectedProject(project);
    window.history.pushState(null, '', `#work/${project.slug}`);
  };

  const handleCloseCaseStudy = () => {
    setSelectedProject(null);
    window.history.pushState(null, '', ' ');
  };

  const handleOpenArticle = (article: Article) => {
    setSelectedArticle(article);
    window.history.pushState(null, '', `#article/${article.slug}`);
  };

  const handleCloseArticle = () => {
    setSelectedArticle(null);
    window.history.pushState(null, '', ' ');
  };

  return (
    <div className={`min-h-screen bg-[#F7F7F5] text-[#111111] relative selection:bg-[#FF5A36] selection:text-white ambient-grid-bg ${designMode ? 'design-grid-overlay' : ''}`}>
      {/* Custom Contextual Cursor (Desktop only) */}
      <CustomCursor cursorText={cursorText} cursorVariant={cursorVariant} />

      {/* Design Mode Overlay (12-Col Grid & Token Inspector) */}
      <DesignModeOverlay isOpen={designMode} onClose={() => setDesignMode(false)} />

      {/* Main Navigation */}
      <Navigation
        activeSection={activeSection}
        onNavigate={handleNavigate}
        designMode={designMode}
        onToggleDesignMode={() => setDesignMode(!designMode)}
        onCursorChange={handleCursorChange}
      />

      {/* Main Page Sections */}
      <main>
        {/* 01: Hero Section with Interactive Process Architecture */}
        <Hero
          onExploreWork={() => handleNavigate('work')}
          onCursorChange={handleCursorChange}
        />

        {/* 02: Introduction Editorial Statement */}
        <EditorialStatement onCursorChange={handleCursorChange} />

        {/* 03: Selected Work (4 Editorial Project Showcases) */}
        <SelectedWork
          projects={PROJECTS}
          onOpenCaseStudy={handleOpenCaseStudy}
          onCursorChange={handleCursorChange}
        />

        {/* 04: Signature Lab Feature: AI × UX (Beyond the Chatbox) */}
        <AiUxLab onCursorChange={handleCursorChange} />

        {/* 05: Thinking & Editorial Notes */}
        <ThinkingSection
          articles={ARTICLES}
          onSelectArticle={handleOpenArticle}
          onCursorChange={handleCursorChange}
        />

        {/* 06: Lab & Experiments Hub */}
        <LabSection onCursorChange={handleCursorChange} />

        {/* 07: About & Beyond Design Reel */}
        <AboutSection onCursorChange={handleCursorChange} />

        {/* 08: Contact & Direct Note Composer */}
        <ContactSection onCursorChange={handleCursorChange} />
      </main>

      {/* Footer with IST Clock and Live Status */}
      <Footer
        onNavigate={handleNavigate}
        onCursorChange={handleCursorChange}
      />

      {/* Full-Screen Case Study Modal with 10-Step Narrative */}
      <CaseStudyModal
        project={selectedProject}
        onClose={handleCloseCaseStudy}
        onCursorChange={handleCursorChange}
      />

      {/* Full-Screen Article Reader Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={handleCloseArticle}
        onCursorChange={handleCursorChange}
      />
    </div>
  );
}
