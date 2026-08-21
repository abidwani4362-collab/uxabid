import { BeyondDesignItem } from '../types';

export const PROFILE = {
  name: 'Abid',
  title: 'PRODUCT DESIGNER',
  location: 'India · Working Globally',
  availability: 'Available for selected product leadership & design roles',
  positioning: 'Making complex products feel obvious.',
  supportingStatement: 'I design digital products, systems and experiences that turn complicated problems into clear, useful interactions.',
  editorialQuote: 'Good design isn’t about adding more. It’s about knowing what to remove.',
  bio: [
    'I’m Abid — a product designer with 6+ years of experience leading UX/UI design, systems architecture, and research across enterprise software, developer tools, and high-velocity consumer applications.',
    'My work focuses on untangling high-complexity operational domains: logistics telemetry, multi-modal travel networks, industrial manufacturing lines, and AI-native workflows. I believe the most elegant software is the kind that stays out of your way while amplifying what you can accomplish.',
    'I collaborate closely with engineering, product, and leadership teams to bridge the gap between abstract strategy, robust design tokens, and production-shipped pixel-precise code.'
  ],
  stats: [
    { value: '6+', label: 'Years Experience', detail: 'Designing digital products & design systems' },
    { value: '20+', label: 'Shipped Projects', detail: 'From seed-stage MVPs to enterprise platforms' },
    { value: '4', label: 'Core Disciplines', detail: 'Product UX, Interaction, Systems & Code' }
  ],
  principles: [
    {
      number: '01',
      title: 'Clarity over Cleverness',
      description: 'An interface that requires explanation is an interface that is not yet finished. We prioritize unmistakable affordances over visual tricks.'
    },
    {
      number: '02',
      title: 'Action over State',
      description: 'Do not just report what is happening. Surface the next best decision with the lowest possible friction.'
    },
    {
      number: '03',
      title: 'Subtractive Craft',
      description: 'Every added button, border, or label costs cognitive attention. We test what we can remove before deciding what to keep.'
    },
    {
      number: '04',
      title: 'Systematic Integrity',
      description: 'Great interfaces are not collections of bespoke pages; they are expressions of coherent mathematical tokens and reusable logic.'
    }
  ],
  socials: [
    { name: 'Email', handle: 'abid.design@work.io', url: 'mailto:abid.design@work.io', isPrimary: true },
    { name: 'LinkedIn', handle: 'linkedin.com/in/abid-designer', url: 'https://linkedin.com' },
    { name: 'ReadCV', handle: 'read.cv/abid', url: 'https://read.cv' },
    { name: 'GitHub', handle: 'github.com/abid-ux', url: 'https://github.com' },
    { name: 'Dribbble', handle: 'dribbble.com/abid', url: 'https://dribbble.com' }
  ]
};

export const BEYOND_DESIGN: BeyondDesignItem[] = [
  {
    id: '1',
    title: 'Analog & Street Photography',
    category: 'Visual Geometry',
    description: 'Documenting architectural shadows, negative space, and candid urban rhythms with 35mm film.',
    iconName: 'Camera',
    detail: 'Leica M6 · Kodak Tri-X 400'
  },
  {
    id: '2',
    title: 'Mechanical Keyboards & Tactility',
    category: 'Ergonomic Craft',
    description: 'Custom soldering tactile switches with lubed stabilizers for optimal typing acoustics and hand posture.',
    iconName: 'Keyboard',
    detail: 'Gasket-mounted 65% custom builds'
  },
  {
    id: '3',
    title: 'Generative Audio & Modular Synths',
    category: 'Sound Design',
    description: 'Synthesizing ambient low-frequency drones and polyrhythmic sequences for deep focus sessions.',
    iconName: 'Radio',
    detail: 'Eurorack & PureData patches'
  },
  {
    id: '4',
    title: 'Spatial UI & AR Exploration',
    category: 'Emerging Interfaces',
    description: 'Prototyping spatial depth cues, eye-tracking precision, and micro-gestural interfaces.',
    iconName: 'Layers',
    detail: 'VisionOS & WebXR shaders'
  },
  {
    id: '5',
    title: 'Typeface Specimen Archiving',
    category: 'Typography',
    description: 'Collecting mid-century Swiss typography catalogs, specimen books, and grotesque foundry revivals.',
    iconName: 'BookOpen',
    detail: 'Josef Müller-Brockmann archives'
  }
];
