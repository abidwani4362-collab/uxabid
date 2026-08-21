export interface ProjectMetric {
  value: string;
  label: string;
  sublabel?: string;
  isPositive?: boolean;
}

export interface CaseStudyStory {
  context: {
    client: string;
    product: string;
    whyItExists: string;
    targetUsers: string[];
    marketChallenge: string;
  };
  problem: {
    coreIssue: string;
    frictionPoints: string[];
    quote: string;
    quoteAuthor: string;
  };
  research: {
    methodology: string;
    sampleSize: string;
    keyFindings: {
      number: string;
      title: string;
      description: string;
      evidence: string;
    }[];
  };
  opportunity: {
    thesis: string;
    principles: string[];
  };
  exploration: {
    discardedConcepts: {
      name: string;
      concept: string;
      reasonRejected: string;
    }[];
    breakthroughInsight: string;
  };
  solution: {
    summary: string;
    coreFeatures: {
      title: string;
      description: string;
      impactDetail: string;
      uiType: 'dispatch' | 'timeline' | 'scada' | 'configurator';
    }[];
  };
  interaction: {
    flowDescription: string;
    microInteractions: string[];
  };
  designSystem: {
    tokens: {
      type: string;
      spec: string;
      description: string;
    }[];
    components: string[];
  };
  outcome: {
    metrics: ProjectMetric[];
    qualitativeFeedback: string[];
  };
  reflection: {
    learnings: string[];
    whatIWouldChange: string;
  };
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  team: string;
  timeline: string;
  contributions: string[];
  description: string;
  heroVisualType: 'logistics-dispatch' | 'travel-itinerary' | 'scada-telemetry' | 'health-config';
  accentColor: string;
  badge: string;
  story: CaseStudyStory;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
  keyTakeaway: string;
}

export interface Experiment {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  type: 'ai-ux' | 'motion' | 'spatial' | 'tokens';
  metrics?: string;
}

export interface BeyondDesignItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconName: string;
  detail: string;
}
