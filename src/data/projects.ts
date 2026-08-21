import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'fastbeetle',
    slug: 'fastbeetle',
    title: 'FASTBEETLE',
    client: 'Fastbeetle Logistics Network',
    tagline: 'Making complex logistics feel effortless.',
    category: 'Product Design · UX Research · Strategy',
    year: '2025',
    role: 'Lead Product Designer',
    team: '1 PM · 4 Engineers · 1 Ops Lead',
    timeline: '6 Months',
    contributions: ['User Research', 'Information Architecture', 'Design System', 'Telemetry UI', 'Prototyping'],
    description: 'Reworking a complicated logistics experience into a clearer product journey that helps users understand what to do next.',
    heroVisualType: 'logistics-dispatch',
    accentColor: '#FF5A36',
    badge: 'Enterprise & Operations',
    story: {
      context: {
        client: 'Fastbeetle Logistics',
        product: 'Next-Generation Freight & Last-Mile Dispatch Console',
        whyItExists: 'Regional logistics hub managers were juggling 8 disparate browser tabs, Excel macros, and phone calls to coordinate 1,400+ daily multi-leg consignments across challenging topography.',
        targetUsers: ['Hub Operations Managers', 'Fleet Dispatchers', 'Enterprise Shippers'],
        marketChallenge: 'Traditional logistics software treats logistics as database tables rather than high-velocity spatial time-critical decisions.'
      },
      problem: {
        coreIssue: 'The problem was not logistics tracking latency — it was operational cognitive overload and decision uncertainty.',
        frictionPoints: [
          'Dispatchers spent 4.2 minutes per parcel resolving exceptions due to scattered consignment histories.',
          'Critical SLA breach warnings were buried in tabular text rows with identical visual hierarchy.',
          'Mobile fleet couriers received contradictory reroute signals when hubs updated handover points.'
        ],
        quote: "When 40 shipments are delayed by a mountain pass landslide, I don't need 40 red error rows. I need the system to suggest the 2 viable bypass corridors and batch-reassign the drivers in one click.",
        quoteAuthor: 'Tariq A., Regional Hub Operations Director'
      },
      research: {
        methodology: 'Contextual Inquiries, Shadowing Hub Operators (48 hrs), Heuristic Log Audits',
        sampleSize: '24 Dispatchers across 6 Regional Sort Centers',
        keyFindings: [
          {
            number: '01',
            title: 'Spatial vs Tabular Mismatch',
            description: '88% of dispatch errors happened because operators could not visualize vehicle proximity while editing text spreadsheets.',
            evidence: 'Operators frequently drew paper maps next to their dual-monitor setups.'
          },
          {
            number: '02',
            title: 'Alert Fatigue Caused Missed SLAs',
            description: 'Over 2,100 automated status notifications were generated daily; 94% were dismissed without reading.',
            evidence: 'Key priority parcel exceptions were lost among trivial checkpoint scans.'
          },
          {
            number: '03',
            title: 'Friction in Exception Resolution',
            description: 'Resolving a single damaged/re-routed package required 7 distinct modal steps and 3 confirmation popups.',
            evidence: 'Observed operators skipping formal status updates to save time during rush hours.'
          }
        ]
      },
      opportunity: {
        thesis: 'Transform logistics from passive record-keeping into a proactive, decision-centric cockpit with progressive disclosure.',
        principles: [
          'Action over State: Highlight what needs attention now, suppress healthy flows.',
          'Spatial Telemetry: Merge live geo-tracking with consignment batch manifests.',
          'One-Stroke Batch Remediation: Group similar exceptions and resolve them simultaneously.'
        ]
      },
      exploration: {
        discardedConcepts: [
          {
            name: 'Direction A: Pure Map-First View',
            concept: 'A full-screen 3D satellite map with floating parcel pins.',
            reasonRejected: 'Tested poorly in low-bandwidth hub terminals; caused GPU lag and hid crucial SLA timestamps needed for regulatory manifests.'
          },
          {
            name: 'Direction B: Chatbot Operations Assistant',
            concept: 'Conversational natural language interface to query package statuses.',
            reasonRejected: 'Dispatchers found typing natural queries significantly slower than keyboard shortcuts (J/K navigation) and direct cursor selections.'
          }
        ],
        breakthroughInsight: 'A dual-pane split console with a synchronized "Decision Deck": left pane highlights pending actions sorted by SLA risk; right pane adapts contextually based on the active queue item.'
      },
      solution: {
        summary: 'Designed an end-to-end unified dispatch environment combining adaptive timeline queues, real-time spatial node graph, and single-click automated rerouting.',
        coreFeatures: [
          {
            title: 'Predictive Exception Queue',
            description: 'Surfaces only consignments projected to breach delivery thresholds within 45 minutes, with calculated confidence scores.',
            impactDetail: 'Eliminated 92% of irrelevant background alerts.',
            uiType: 'dispatch'
          },
          {
            title: 'Unified Spatial Hub Graph',
            description: 'Visualizes transfer hubs as dynamic nodes showing capacity bottlenecks, weather impact buffers, and driver densities.',
            impactDetail: 'Gave operators instant macro clarity without drilling through 15 sub-pages.',
            uiType: 'dispatch'
          },
          {
            title: 'Batch Remediation Command Bar',
            description: 'Quick action modal accessible via ⌘K to reroute entire truck manifests to alternate distribution centers.',
            impactDetail: 'Reduced reroute time from 14 minutes to 38 seconds.',
            uiType: 'dispatch'
          }
        ]
      },
      interaction: {
        flowDescription: 'Designed a keyboard-first triage flow allowing dispatchers to process 100+ incoming hub manifests without leaving the home row.',
        microInteractions: [
          'Progressive expansion of parcel history cards on cursor proximity.',
          'Subtle haptic-style visual pulse on route nodes when real-time telemetry updates.',
          'Dynamic drag-and-drop batch reassignment with calculated fuel/time deltas before drop.'
        ]
      },
      designSystem: {
        tokens: [
          { type: 'Status Scale', spec: 'Emerald (Nominal), Amber (SLA Warning <60m), Ruby (Critical Exception)', description: 'Calibrated for high ambient light in sort warehouses' },
          { type: 'Spatial Density', spec: 'Compact 28px row height default / 44px touch mode for tablet terminals', description: 'Supports both precision mouse and rugged touchscreens' },
          { type: 'Type Rhythm', spec: 'Inter Tabular Numerals for tracking numbers & coordinates', description: 'Ensures strict alignment across tabular ledger streams' }
        ],
        components: ['TelemetryCard', 'SlaProgressBar', 'BatchActionButton', 'DispatchGraphNode', 'ExceptionTriageDrawer']
      },
      outcome: {
        metrics: [
          { value: '+38%', label: 'Dispatch Velocity', sublabel: 'Parcels routed per operator per hour', isPositive: true },
          { value: '-64%', label: 'SLA Breach Rate', sublabel: 'Down from 8.2% to 2.9% across hubs', isPositive: true },
          { value: '4.2m → 38s', label: 'Triage Resolution', sublabel: 'Average time spent per shipment exception', isPositive: true }
        ],
        qualitativeFeedback: [
          'Hub staff training time dropped from 3 weeks to 2 days due to self-evident UI paths.',
          'Enterprise clients reported 40% fewer status inquiry support tickets.'
        ]
      },
      reflection: {
        learnings: [
          'Real-world operational ergonomics are defined by speed under stress, not decorative animations.',
          'Providing explicit keyboard shortcuts elevated user satisfaction more than automated AI magic.'
        ],
        whatIWouldChange: 'In the next iteration, I would invest earlier in offline-first caching for remote mountain transfer stations with intermittent 2G connectivity.'
      }
    }
  },
  {
    id: 'travellio',
    slug: 'travellio',
    title: 'TRAVELLIO',
    client: 'Travellio Global Explorer',
    tagline: 'Planning the journey before the journey begins.',
    category: 'Product Design · UX · Interaction',
    year: '2024',
    role: 'Principal Interaction Designer',
    team: '2 Designers · 6 Engineers · 1 Content Strategist',
    timeline: '4 Months',
    contributions: ['Multimodal Itinerary UI', 'Spatial Timeline Engine', 'Micro-Interactions', 'Offline Map Architecture'],
    description: 'A cinematic travel planning application combining dynamic timeline scheduling, live collaborative mapping, and distraction-free offline navigation.',
    heroVisualType: 'travel-itinerary',
    accentColor: '#FF5A36',
    badge: 'Consumer & Spatial UX',
    story: {
      context: {
        client: 'Travellio Consumer Products',
        product: 'Seamless Cross-Platform Travel Companion',
        whyItExists: 'Travelers spend an average of 34 hours researching across 12 different tools (Google Maps, spreadsheets, booking emails, WhatsApp group chats) only for plans to disintegrate on the ground.',
        targetUsers: ['Solo Explorers', 'Group Trip Organizers', 'Digital Nomads'],
        marketChallenge: 'Existing apps either feel like rigid corporate calendars or cluttered tourist advertisement directories.'
      },
      problem: {
        coreIssue: 'Itinerary tools failed because they treated travel days as static slots rather than flexible, continuous spatial journeys.',
        frictionPoints: [
          'Users struggled to calculate transit feasibility between consecutive points of interest.',
          'Group collaboration created conflicts when multiple friends edited booking timestamps without version history.',
          'Flight gate and delay updates were disconnected from downstream ground transport bookings.'
        ],
        quote: "We don't live our vacations in 30-minute Outlook calendar blocks. We walk, we stop for coffee, we improvise — we need our itinerary to breathe with us.",
        quoteAuthor: 'Elena M., User Study Participant'
      },
      research: {
        methodology: 'Diary Studies over 18 Active Trips, Remote Usability Testing, Travel Flow Card Sorting',
        sampleSize: '36 Travelers across 9 International Time Zones',
        keyFindings: [
          {
            number: '01',
            title: 'The Transit Blindspot',
            description: '74% of missed reservations were caused by ignoring walking/subway transfer buffer times between attractions.',
            evidence: 'Users booked back-to-back museum slots on opposite sides of Tokyo.'
          },
          {
            number: '02',
            title: 'Offline Anxiety',
            description: '91% of travelers feared landing in roaming deadzones with inaccessible cloud PDFs.',
            evidence: 'Users kept manual screenshots of confirmation codes on their camera roll.'
          },
          {
            number: '03',
            title: 'Dynamic Weather Fragility',
            description: 'A single rainy afternoon dismantled entire outdoor itineraries with no automatic indoor alternatives.',
            evidence: 'Observed travelers sitting in hotel lobbies researching indoor activities on rainy days.'
          }
        ]
      },
      opportunity: {
        thesis: 'Build an elastic timeline where spatial transit is a first-class citizen, paired with ambient weather adaptability and rock-solid offline caching.',
        principles: [
          'Elastic Time: Auto-calculate and visualize transit buffers between every card.',
          'Ambient Offline Mode: Instant vector map caching with 100% feature parity offline.',
          'Living Itinerary: Real-time conflict resolution for collaborative group planning.'
        ]
      },
      exploration: {
        discardedConcepts: [
          {
            name: 'Direction A: Chatbot Concierge Interface',
            concept: 'A conversational bot that builds your entire trip through text prompts.',
            reasonRejected: 'Users felt detached and lacked spatial mental model of where their hotels were located relative to transit hubs.'
          },
          {
            name: 'Direction B: Endless Horizontal Gantt Chart',
            concept: 'Full-bleed desktop horizontal Gantt visualization.',
            reasonRejected: 'Failed completely on mobile viewports while walking streets with one hand.'
          }
        ],
        breakthroughInsight: 'A vertical dynamic "Spine" where time expands or compresses based on walking distance, with seamless map synchronization.'
      },
      solution: {
        summary: 'Engineered a unified itinerary ecosystem featuring an elastic timeline spine, synchronized vector map preview, and instant group voting cards.',
        coreFeatures: [
          {
            title: 'Elastic Time Spine',
            description: 'Timeline items fluidly adjust distance based on real-time transit APIs; walking segments show step elevation and weather forecast.',
            impactDetail: 'Reduced scheduling conflicts by 78%.',
            uiType: 'timeline'
          },
          {
            title: 'Instant Offline Vector Cache',
            description: 'Automatically downloads route geometries, offline search index, and reservation barcodes onto device storage.',
            impactDetail: 'Zero load-time delays in underground metro systems.',
            uiType: 'timeline'
          },
          {
            title: 'Group Decision Pulse',
            description: 'Low-friction thumbs-up/veto cards directly inside shared itineraries to reach consensus in seconds.',
            impactDetail: 'Group trip finalization time dropped from 8 days to 24 hours.',
            uiType: 'timeline'
          }
        ]
      },
      interaction: {
        flowDescription: 'Designed natural gesture interactions: flick to reorder days, pinch to adjust transit buffers, swipe to view offline boarding passes.',
        microInteractions: [
          'Smooth morphing of flight boarding card into full-screen QR pass on tilt.',
          'Subtle elevation changes on map pins as the user scrubs through day timeline.',
          'Ambient gradient shift reflecting local sunrise/sunset conditions at destination.'
        ]
      },
      designSystem: {
        tokens: [
          { type: 'Typography', spec: 'Inter Display 32px for destination titles / Inter 14px Mono for flight codes', description: 'High contrast legibility in direct sunlight' },
          { type: 'Surface Colors', spec: 'Clean warm canvas #F7F7F5 with crisp ivory cards #FFFFFF and terracotta accents', description: 'Inviting, editorial, and calm' },
          { type: 'Elevation', spec: 'Ultra-subtle 1px border (#DDDDD8) with 4px soft offset for active cards', description: 'Zero heavy shadows' }
        ],
        components: ['ItinerarySpine', 'TransitBufferPill', 'FlightPassMorph', 'WeatherPuck', 'CollaborativeAvatarGroup']
      },
      outcome: {
        metrics: [
          { value: '4.9★', label: 'App Store Rating', sublabel: 'From 12,000+ active beta reviews', isPositive: true },
          { value: '-72%', label: 'Trip Rescheduling Time', sublabel: 'Average time spent fixing itinerary delays', isPositive: true },
          { value: '88%', label: 'Offline Usage Retention', sublabel: 'Travelers active during international trips', isPositive: true }
        ],
        qualitativeFeedback: [
          'Featured in Apple Design Showcase as Best Travel Experience 2024.',
          'Over 450,000 itineraries generated in the first quarter of launch.'
        ]
      },
      reflection: {
        learnings: [
          'Designing for mobile under stress (bright sunlight, heavy luggage, poor signal) requires stripping away 70% of standard UI fluff.',
          'Haptic feedback provided crucial reassurance when confirming offline saves.'
        ],
        whatIWouldChange: 'I would integrate direct train ticketing APIs in the first release instead of relying on external confirmation scrapers.'
      }
    }
  },
  {
    id: 'factory-system',
    slug: 'factory-system',
    title: 'FACTORY SYSTEM',
    client: 'Apex Industrial Automation',
    tagline: 'Turning operational complexity into a system people can navigate.',
    category: 'Enterprise UX · Design Systems · Product Design',
    year: '2024',
    role: 'Staff Product Designer',
    team: '3 PMs · 8 Systems Engineers · 2 Safety Compliance Officers',
    timeline: '8 Months',
    contributions: ['SCADA Modernization', 'Complex Data Tables', 'Safety Critical Workflows', 'Multi-Monitor Control Room UI'],
    description: 'Transforming dense industrial manufacturing telemetry and PLC recipe configurations into an intuitive, safety-critical control room interface.',
    heroVisualType: 'scada-telemetry',
    accentColor: '#FF5A36',
    badge: 'Industrial Systems & Data',
    story: {
      context: {
        client: 'Apex Industrial Manufacturing Systems',
        product: 'Next-Gen SCADA & Production Line Operations Cockpit',
        whyItExists: 'Manufacturing line supervisors monitored 140+ real-time telemetry sensors (pressure, torque, thermals, throughput) using legacy Windows 98-era software with over 400 cryptic error codes.',
        targetUsers: ['Plant Shift Supervisors', 'Quality Assurance Technicians', 'Line Maintenance Engineers'],
        marketChallenge: 'Safety-critical enterprise systems are notoriously resistant to UX changes due to high-risk downtime costs ($45,000/minute).'
      },
      problem: {
        coreIssue: 'Information density without hierarchy caused critical anomaly detection delays and operator fatigue during 12-hour factory shifts.',
        frictionPoints: [
          'Operators had to cross-reference 3 separate physical PLC consoles to trace a conveyor belt thermal spike.',
          'Recipe batch reconfigurations took 45 minutes of manual numeric entry with high human error risk.',
          'Color usage violated ISO safety standards: neon green and yellow were used arbitrarily for non-critical telemetry.'
        ],
        quote: "In our line of work, a missed alarm isn't a bad user review — it's millions in scrapped silicon wafers or a dangerous hydraulic blowout.",
        quoteAuthor: 'Vikram S., Senior Plant Reliability Engineer'
      },
      research: {
        methodology: 'On-site Factory Floor Ethnography (3 Plant Visits), Ergonomic Visual Audits, Cognitive Task Analysis',
        sampleSize: '18 Plant Supervisors across Semiconductor & Automotive Assembly Lines',
        keyFindings: [
          {
            number: '01',
            title: 'Distance Legibility Failure',
            description: 'Operators needed to read machine statuses from 10 feet away while walking the physical assembly floor.',
            evidence: 'Standard 12px software fonts forced operators to constantly walk back to the desk terminal.'
          },
          {
            number: '02',
            title: 'Diagnostic Isolation',
            description: 'When a motor failed, the software displayed the symptom (Vibration Error #4012) but obscured the root cause upstream.',
            evidence: 'Maintenance teams spent 80% of downtime diagnosing rather than repairing.'
          },
          {
            number: '03',
            title: 'Alarm Desensitization',
            description: 'Over 600 false positive low-priority alarms sounded per shift, leading operators to mute the terminal horn.',
            evidence: 'Critical safety warnings went unnoticed for up to 14 minutes.'
          }
        ]
      },
      opportunity: {
        thesis: 'Design an ergonomic, high-density industrial design system with strict ISA-101 high-performance HMI standards.',
        principles: [
          'Restrained Color Palette: Gray-scale baseline; color reserved strictly for abnormal states.',
          'Root-Cause Lineage: Interactive dependency graph tracing mechanical upstream dependencies.',
          '10-Foot Glanceability: Bold typographic states identifiable across the factory floor.'
        ]
      },
      exploration: {
        discardedConcepts: [
          {
            name: 'Direction A: Photorealistic 3D CAD Twin',
            concept: 'Rendering the entire factory floor in photorealistic rotating 3D meshes.',
            reasonRejected: 'Extremely slow load times; visually noisy; 3D perspective occluded hidden sensors and hindered fast keyboard triage.'
          },
          {
            name: 'Direction B: Purely Minimalist Consumer UI',
            concept: 'Hiding all numeric sensor values behind accordion drill-downs.',
            reasonRejected: 'Engineers rejected hiding raw metrics; they required instant side-by-side comparison of 20 temperature probes simultaneously.'
          }
        ],
        breakthroughInsight: 'A high-density tabular matrix with integrated sparklines and micro-visualizers: raw data stays immediately visible without sacrificing structural clarity.'
      },
      solution: {
        summary: 'Created a comprehensive enterprise HMI suite with unified telemetry grids, single-click recipe switching, and visual diagnostic causality trees.',
        coreFeatures: [
          {
            title: 'High-Density Telemetry Matrix',
            description: 'Real-time 60fps streaming grid with embedded sparklines, delta calculations, and instant threshold bounds.',
            impactDetail: 'Supervisors can monitor 120 sensors at a glance without scrolling.',
            uiType: 'scada'
          },
          {
            title: 'Causality Diagnostics Graph',
            description: 'Visual root-cause tree mapping motor telemetry directly to downstream pneumatic valves.',
            impactDetail: 'Mean time to diagnose (MTTD) dropped by 61%.',
            uiType: 'scada'
          },
          {
            title: 'Safe Recipe Deployment Bar',
            description: 'Two-stage biometric authorization workflow with automated dry-run simulation checking.',
            impactDetail: 'Zero batch configuration errors reported in 12 months of deployment.',
            uiType: 'scada'
          }
        ]
      },
      interaction: {
        flowDescription: 'Designed for rugged physical trackballs and industrial touchscreen gloves with high-contrast tactile feedback.',
        microInteractions: [
          'Instant sparkline time-scrubbing with keyboard arrow keys.',
          'Dynamic threshold drag handles on live sensor graphs with immediate safety envelope calculations.',
          'Calm, progressive escalation visual cues for warnings before audible alarms trigger.'
        ]
      },
      designSystem: {
        tokens: [
          { type: 'Color Architecture', spec: 'ISA-101 Compliant: Neutral zinc #27272A base, alert red #EF4444, caution orange #F97316', description: 'Zero gratuitous decorative colors' },
          { type: 'Typography Scale', spec: 'JetBrains Mono for precision telemetry & Inter Display for macro statuses', description: 'Guaranteed zero digit jitter on high-frequency 60Hz updates' },
          { type: 'Grid System', spec: 'Strict 8pt density with 12px sub-dividers for multi-screen 4K arrays', description: 'Seamless span across 3-monitor control walls' }
        ],
        components: ['SensorSparklineRow', 'CausalityNode', 'SafetyInterlockSwitch', 'HighDensityDataTable', 'RecipeDiffViewer']
      },
      outcome: {
        metrics: [
          { value: '-61%', label: 'Mean Time to Diagnose', sublabel: 'From 26 minutes to 10 minutes per incident', isPositive: true },
          { value: '$2.4M', label: 'Annual Downtime Savings', sublabel: 'Estimated across 4 manufacturing facilities', isPositive: true },
          { value: '0', label: 'Safety Violations', sublabel: 'Zero configuration accidents in 12 months post-rollout', isPositive: true }
        ],
        qualitativeFeedback: [
          'Shift supervisors reported significantly lower cognitive exhaustion at the end of 12-hour rotations.',
          'Selected as standard corporate HMI design blueprint across 22 global plants.'
        ]
      },
      reflection: {
        learnings: [
          'Enterprise design excellence is measured by clarity in high-pressure scenarios, not trendy aesthetic novelty.',
          'Spending time directly on the noisy factory floor was the single most valuable design research decision.'
        ],
        whatIWouldChange: 'I would design mobile tablet companion views sooner for floor technicians carrying tools on ladders.'
      }
    }
  },
  {
    id: 'multivitamin',
    slug: 'multivitamin',
    title: 'MULTIVITAMIN',
    client: 'Aura Biomarkers & Health',
    tagline: 'Designing a clearer digital experience for a health-focused brand.',
    category: 'Digital Product · UI · Development',
    year: '2023',
    role: 'Lead Digital Product Designer',
    team: '1 PM · 2 Brand Designers · 3 Fullstack Engineers',
    timeline: '3 Months',
    contributions: ['Interactive Formulation Quiz', 'Nutrient Breakdown Visuals', 'Subscription Portal', 'Design Tokens'],
    description: 'An editorial digital product experience translating complex clinical biomarker testing and nutritional science into an approachable, transparent customer journey.',
    heroVisualType: 'health-config',
    accentColor: '#FF5A36',
    badge: 'HealthTech & Editorial UI',
    story: {
      context: {
        client: 'Aura Health & Micronutrition',
        product: 'Personalized Daily Micronutrient Diagnostic & Delivery Platform',
        whyItExists: 'Consumers are bewildered by opaque supplement aisles, pseudoscience claims, and generic one-size-fits-all daily vitamins.',
        targetUsers: ['Health-Conscious Professionals', 'Endurance Athletes', 'Preventative Wellness Seekers'],
        marketChallenge: 'Balancing rigorous clinical credibility with warm, inviting, lifestyle-oriented digital storytelling.'
      },
      problem: {
        coreIssue: 'Customers abandoned the onboarding intake quiz because it felt like a cold medical questionnaire rather than an empowering personal discovery.',
        frictionPoints: [
          'Diagnostic intake quiz suffered 58% drop-off at question 7 due to confusing medical terminology.',
          'Ingredient transparency was hidden inside dense accordion PDF links that nobody read.',
          'Managing monthly recurring subscription shipments felt locked and distrustful.'
        ],
        quote: "I want to know why my body needs Vitamin D3 + K2 specifically, without having to read a 14-page clinical study.",
        quoteAuthor: 'Sarah K., Alpha Tester'
      },
      research: {
        methodology: 'Unmoderated Clickstream Analytics, Card Sorting of Clinical Terms, 1-on-1 User Interviews',
        sampleSize: '40 Consumers aged 25–45 interested in preventative wellness',
        keyFindings: [
          {
            number: '01',
            title: 'Transparency Builds Conversion',
            description: 'Users who viewed full clinical sourcing origins converted 3.2× higher than those who saw generic claims.',
            evidence: 'Interactive nutrient breakdown cards received the highest dwell time.'
          },
          {
            number: '02',
            title: 'Quiz Fatigue Threshold',
            description: 'Drop-off accelerated dramatically when quizzes exceeded 3 minutes with no visible progress context.',
            evidence: 'Replacing a 22-step form with a 7-step adaptive flow cut abandonment in half.'
          },
          {
            number: '03',
            title: 'Subscription Flexibility Fear',
            description: '64% of non-buyers cited fear of difficult cancellation policies as their primary barrier.',
            evidence: 'Prominently featuring "Pause or Skip anytime with 1 click" doubled checkout initiation.'
          }
        ]
      },
      opportunity: {
        thesis: 'Elevate nutritional science into an editorial, transparent journey where every ingredient has a clear, understandable purpose.',
        principles: [
          'Clarity over Chemistry: Explain exact metabolic benefits in plain, dignified language.',
          'Adaptive Diagnostic: Dynamic question branching that skips irrelevant queries.',
          'Complete Customer Autonomy: Transparent self-service subscription management.'
        ]
      },
      exploration: {
        discardedConcepts: [
          {
            name: 'Direction A: Generic E-commerce Storefront',
            concept: 'Standard 3-column product grid with "Add to Cart" badges.',
            reasonRejected: 'Undermined the clinical personalization premise; felt like an ordinary pharmacy shop.'
          },
          {
            name: 'Direction B: Gamified Vitamin Builder',
            concept: 'Drag-and-drop 3D pill capsule builder with floating cartoon vitamins.',
            reasonRejected: 'Felt childish and eroded trust with healthcare professionals and serious wellness buyers.'
          }
        ],
        breakthroughInsight: 'A warm editorial layout pairing Swiss typography with interactive nutrient bioavailability breakdown charts.'
      },
      solution: {
        summary: 'Designed an editorial-grade web experience integrating an adaptive 3-minute biomarker quiz, transparent ingredient breakdown visualizers, and seamless subscription dashboard.',
        coreFeatures: [
          {
            title: 'Adaptive Biomarker Diagnostic',
            description: 'Intelligent multi-step assessment that dynamically calibrates questions based on lifestyle and dietary constraints.',
            impactDetail: 'Quiz completion rate increased from 42% to 81%.',
            uiType: 'configurator'
          },
          {
            title: 'Interactive Nutrient Breakdown',
            description: 'Visual spectrum breakdown displaying dosage, bioavailability mechanism, and clinical study citations.',
            impactDetail: 'Customer trust index scored 94/100 in post-purchase surveys.',
            uiType: 'configurator'
          },
          {
            title: 'Frictionless Customer Portal',
            description: 'One-click delivery date adjusters, easy formulation tweaks, and instant pause controls.',
            impactDetail: 'Decreased churn rate by 31% over 6-month cohorts.',
            uiType: 'configurator'
          }
        ]
      },
      interaction: {
        flowDescription: 'Smooth layout animations transitioning the customer effortlessly from diagnostic answers directly to their custom personalized formulation.',
        microInteractions: [
          'Delightful interactive nutrient percentage ring filling as questions are answered.',
          'Hover reveal on ingredients showing regional sourcing coordinates and purity certificates.',
          'Tactile toggle switches for adding targeted booster compounds (Omega-3, CoQ10).'
        ]
      },
      designSystem: {
        tokens: [
          { type: 'Color Palette', spec: 'Warm editorial cream #F7F7F5 with botanical forest deep ink and terracotta #FF5A36 accents', description: 'Evokes natural purity and scientific precision' },
          { type: 'Typography', spec: 'Instrument Serif for editorial titles paired with Inter for clear nutritional metrics', description: 'Editorial sophistication meets digital clarity' },
          { type: 'Component Radii', spec: 'Clean 8px / 12px subtle curves with thin 1px borders', description: 'Restrained, modern, and uncluttered' }
        ],
        components: ['NutrientBreakdownRing', 'BiomarkerStepCard', 'FormulationPill', 'TransparencyDrawer', 'SubscriptionCalendar']
      },
      outcome: {
        metrics: [
          { value: '+81%', label: 'Diagnostic Completion', sublabel: 'Up from 42% on previous intake flow', isPositive: true },
          { value: '+47%', label: 'Checkout Conversion', sublabel: 'From quiz completion to active subscriber', isPositive: true },
          { value: '-31%', label: 'Monthly Subscriber Churn', sublabel: 'Attributed to flexible portal controls', isPositive: true }
        ],
        qualitativeFeedback: [
          'Praised by leading nutritionists for radical ingredient sourcing transparency.',
          'Achieved 4.8/5.0 customer satisfaction score across 8,000+ monthly subscribers.'
        ]
      },
      reflection: {
        learnings: [
          'Health products succeed when they treat consumers with intellectual respect rather than sensationalist marketing.',
          'Editorial typography and whitespace build subconscious clinical trust faster than badge overload.'
        ],
        whatIWouldChange: 'I would implement a bloodwork biomarker PDF upload feature with automated OCR extraction in the next iteration.'
      }
    }
  }
];
