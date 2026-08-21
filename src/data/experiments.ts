import { Experiment } from '../types';

export const EXPERIMENTS: Experiment[] = [
  {
    id: 'ai-ux',
    title: 'AI × Adaptive Canvas',
    subtitle: 'Exploring interfaces for AI-native workflows beyond conversational chatbots.',
    tag: '01 · AI × UX',
    description: 'A dynamic interface concept where UI components auto-generate based on semantic intent, replacing traditional prompt textareas with tactile interactive widgets.',
    type: 'ai-ux',
    metrics: 'Active Prototype'
  },
  {
    id: 'motion',
    title: 'Kinetic State Engine',
    subtitle: 'Micro-interactions that communicate state changes without decorative latency.',
    tag: '02 · Motion Design',
    description: 'A physics-based spring model tester visualizing damping, stiffness, and perceptual completion thresholds for critical UI transitions.',
    type: 'motion',
    metrics: '60fps GPU'
  },
  {
    id: 'spatial',
    title: 'Spatial HUD & Depth',
    subtitle: 'Exploring multi-plane depth layering for complex analytical interfaces.',
    tag: '03 · Spatial / 3D',
    description: 'A cursor-tracking 3D surface inspector demonstrating how isometric elevation can clarify hierarchical relationships in complex data trees.',
    type: 'spatial',
    metrics: 'WebGL & CSS 3D'
  },
  {
    id: 'tokens',
    title: 'Design System Token Architecture',
    subtitle: 'Scalable multi-brand token structures engineered from first principles.',
    tag: '04 · Systems',
    description: 'Interactive token explorer mapping semantic color aliases, type scale multipliers, and density matrices for enterprise scale.',
    type: 'tokens',
    metrics: 'W3C Standard'
  }
];
