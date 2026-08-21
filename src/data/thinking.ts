import { Article } from '../types';

export const ARTICLES: Article[] = [
  {
    id: 'dashboards-harder-than-needed',
    slug: 'dashboards-harder-than-needed',
    title: 'Why most dashboards are harder than they need to be.',
    subtitle: 'The epidemic of data dumping, metric vanity, and the lost art of decision architecture.',
    category: 'Product Design · Information Architecture',
    readTime: '4 min read',
    date: 'July 2025',
    excerpt: 'We design dashboards as if users exist to admire our charts. In reality, operators open dashboards to answer a single question: "Is something broken, and what do I do next?"',
    content: [
      'Look at ninety percent of enterprise analytics products and you will notice a common failure: they confuse data availability with decision utility. A screen crammed with sixteen colorful line charts, seven donut rings, and twenty badge counters is not an analytics tool — it is an abdication of editorial design responsibility.',
      'When designers refuse to decide which metric matters most, they push the cognitive burden of synthesis entirely onto the user. But human working memory cannot comfortably cross-reference eight multi-variable sparklines in a high-pressure triage situation.',
      'Great dashboards are not reporting ledgers. They are decision engines. The best interface is one that stays quiet when everything is operating within nominal thresholds, and surfaces high-contrast, context-rich recommendations the moment an anomaly is detected.',
      'Next time you design an operations screen, challenge yourself: what if you were only allowed to show three numbers? Which ones would allow an operator to sleep soundly at night? Start there, and make everything else accessible only on demand through progressive disclosure.'
    ],
    keyTakeaway: 'Good dashboard design is not about displaying everything you know; it is about surfacing what the user needs to decide right now.'
  },
  {
    id: 'designing-ai-beyond-chatbot',
    slug: 'designing-ai-beyond-chatbot',
    title: 'Designing AI products beyond the chatbot.',
    subtitle: 'Why text boxes are the command-line interface of the machine learning era, and how adaptive GUI transforms user agency.',
    category: 'AI × UX · Interaction Design',
    readTime: '6 min read',
    date: 'November 2025',
    excerpt: 'The single chat input box is an interim crutch. As intelligence becomes ambient, UI must shift from conversational back-and-forth to proactive, canvas-native contextual tools.',
    content: [
      'In 1970, interacting with a computer meant typing cryptic terminal commands into a blank prompt. The breakthrough of the GUI was not faster typing; it was direct manipulation — seeing objects on a screen, clicking them, and dragging them with immediate visual feedback.',
      'Today, the AI industry has regressed into a text box. We ask users to become "prompt engineers," guessing magical incantations in a blank textarea to get the layout, summary, or calculation they need. This is the command line all over again.',
      'The future of AI-native software is not a chat bubble in the bottom right corner. It is adaptive interfaces that continuously observe user intent, reconfigure toolbars, propose inline diffs, and generate tailored UI widgets on the fly directly inside the user’s workflow canvas.',
      'When the interface can predict the next logical transformation — offering a slider, a structured diff table, or an interactive preview instead of a wall of conversational text — intelligence ceases to be a gimmick and becomes an invisible cognitive multiplier.'
    ],
    keyTakeaway: 'Do not make users explain what they want in prose when a contextual UI control can accomplish it in a single tactile gesture.'
  },
  {
    id: 'interface-is-becoming-conversation',
    slug: 'interface-is-becoming-conversation',
    title: 'The interface is becoming the conversation.',
    subtitle: 'Exploring fluidity, state preservation, and the dissolution of rigid page hierarchies.',
    category: 'Systems Thinking · Digital Strategy',
    readTime: '5 min read',
    date: 'January 2026',
    excerpt: 'Modern software is transitioning from static destination pages into continuous, stateful dialogues between human intent and system capability.',
    content: [
      'For thirty years, web design has been bound to the metaphor of the document: URLs, pages, headers, and navigation menus. But high-performance software is no longer a collection of documents; it is a live collaborative workspace.',
      'When an interface preserves context across modalities — allowing a user to transition from searching to filtering, to editing, to sharing without full-page reloads or mental resets — the software feels less like a tool and more like an extension of thought.',
      'Designing for this fluidity requires rethinking component encapsulation. Components must be state-aware, capable of morphing between compact pills, dense table rows, and rich canvas inspectors without jarring page jumps.',
      'The highest compliments a product can receive are not "what a beautiful website," but rather "I did not even notice the software — I just got my work done."'
    ],
    keyTakeaway: 'The smoothest user experiences are not divided into rigid pages; they flow across states with continuous context.'
  },
  {
    id: 'good-ux-means-removing-features',
    slug: 'good-ux-means-removing-features',
    title: 'Good UX often means removing features.',
    subtitle: 'The discipline of subtraction, resisting scope creep, and protecting product clarity over time.',
    category: 'Product Strategy · Design Leadership',
    readTime: '3 min read',
    date: 'February 2026',
    excerpt: 'Feature accumulation is the natural entropy of software. Great design leadership is the courageous defense of simplicity against unmeasured accretion.',
    content: [
      'Every feature added to a product begins with good intentions. A customer requested it in an enterprise sales call. A competitor launched a half-baked version. An engineer built a weekend prototype.',
      'Yet each toggle switch, sub-menu item, and configuration setting increases the visual surface area, documentation debt, test matrix complexity, and cognitive load for every single newcomer.',
      'Senior designers are not distinguished by how quickly they can wireframe a new settings tab. They are distinguished by their ability to identify which four existing settings can be safely deprecated and replaced with intelligent default behaviors.',
      'When you remove a feature that only 1% of users touched, you improve the product for the remaining 99%. Subtraction is not laziness; it is the ultimate expression of craftsmanship.'
    ],
    keyTakeaway: 'Every new button is a tax paid by every user. Always calculate whether the value exceeds the cost before you ship.'
  }
];
