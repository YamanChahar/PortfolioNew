// Featured and archive projects for Yaman Chahar.
// Replace repository/live URLs with your live links when ready.

export const projects = [
  {
    slug: 'trace',
    title: 'TRACE — Transaction Risk & Fraud Analytics',
    role: 'Full-Stack Engineering, Risk Visualization',
    year: '2026',
    featured: true,
    accent: '#ffd98e',
    mockupType: 'trace',
    summary:
      'Real-time transaction risk dashboard, fraud anomaly detection, and multi-signal risk scoring visualization for high-throughput payment streams.',
    overview:
      'TRACE monitors payment events in real time, scoring each transaction across velocity rules, device fingerprinting, and behavioral anomalies while giving analysts an instant drill-down investigation console.',
    highlights: [
      'Live risk scoring pipeline surfacing flagged transactions with sub-second UI updates.',
      'Interactive fraud analytics breakdown across velocity spikes, geo-mismatch, and card-testing patterns.',
      'Modular rule engine and audit trail designed for transparent analyst review.',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'WebSockets'],
    repoUrl: 'https://github.com/your-github-placeholder/trace',
    liveUrl: '',
  },
  {
    slug: 'medistock',
    title: 'MediStock — Pharmacy Inventory Management',
    role: 'Full-Stack Web App, Inventory Architecture',
    year: '2025',
    featured: true,
    accent: '#8ef0c8',
    mockupType: 'medistock',
    summary:
      'Smart pharmacy inventory management interface tracking medicine batches, expiry alerts, supplier reorders, and stock velocity.',
    overview:
      'MediStock streamlines day-to-day pharmacy operations by combining batch-level expiry tracking, automated low-stock thresholds, and fast counter-side search in one clean interface.',
    highlights: [
      'Batch & FEFO (First-Expired, First-Out) inventory tracking with 30/60/90-day expiry warnings.',
      'Automated reorder threshold indicators and supplier purchase-order status.',
      'Transactional stock updates preventing negative inventory during concurrent billing.',
    ],
    techStack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL'],
    repoUrl: 'https://github.com/your-github-placeholder/medistock',
    liveUrl: '',
  },
  {
    slug: 'agriyield',
    title: 'AgriYield — Agricultural Intelligence & Analytics',
    role: 'Full-Stack Engineering, Data Visualization',
    year: '2025',
    featured: true,
    accent: '#a7e387',
    mockupType: 'agriyield',
    summary:
      'Agricultural intelligence and analytics platform combining crop yield forecasting, soil telemetry, and seasonal planning insights.',
    overview:
      'AgriYield transforms field sensor readings, rainfall trends, and soil health metrics into actionable yield forecasts and irrigation recommendations.',
    highlights: [
      'Interactive crop yield prediction cards with seasonal comparison and confidence bands.',
      'Soil moisture, pH, and NPK telemetry monitoring across multiple farm zones.',
      'Responsive analytics layout built for both desktop planners and mobile field checks.',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'REST API'],
    repoUrl: 'https://github.com/your-github-placeholder/agriyield',
    liveUrl: '',
  },
  {
    slug: 'pulsedocs-studio',
    title: 'PulseDocs — Collaborative Markdown Workspace',
    role: 'Frontend Architecture, Real-Time Sync',
    year: '2025',
    featured: true,
    accent: '#a7c7ff',
    mockupType: 'pulsedocs',
    summary:
      'Distraction-free collaborative documentation studio with live multi-user editing, command palette navigation, and version snapshots.',
    overview:
      'Built for engineering teams that prefer keyboard-first markdown workflows with instant search, structured outlines, and clean dark-mode typography.',
    highlights: [
      'Optimistic UI updates with WebSocket state synchronization.',
      'Command palette (Ctrl/Cmd + K) for instant document switching.',
      'Clean semantic HTML/Markdown export with syntax-highlighted code blocks.',
    ],
    techStack: ['React', 'TypeScript', 'WebSockets', 'Node.js', 'SQLite'],
    repoUrl: 'https://github.com/your-github-placeholder/pulsedocs',
    liveUrl: '',
  },
  {
    slug: 'edgegate-proxy',
    title: 'EdgeGate — API Gateway & Rate Limiter',
    role: 'Systems & Backend Engineering',
    year: '2024',
    featured: true,
    accent: '#c5b8ff',
    mockupType: 'edgegate',
    summary:
      'Lightweight reverse proxy and token-bucket rate limiter with configurable route quotas and live request telemetry.',
    overview:
      'Engineered an API gateway layer that protects upstream microservices from traffic bursts while exposing latency percentiles and quota utilization.',
    highlights: [
      'Sliding-window and token-bucket rate limiting backed by Redis atomic counters.',
      'Structured JSON request logging with p50/p95/p99 latency tracking.',
      'Containerized local benchmarking setup with Docker.',
    ],
    techStack: ['Node.js', 'TypeScript', 'Redis', 'Docker', 'Nginx'],
    repoUrl: 'https://github.com/your-github-placeholder/edgegate',
    liveUrl: '',
  },
  {
    slug: 'campus-os',
    title: 'CampusOS — B.Tech Academic & Resource Portal',
    role: 'Full-Stack Engineering, Database Design',
    year: '2024',
    featured: true,
    accent: '#f5b8d5',
    mockupType: 'campusos',
    summary:
      'Centralized academic companion for B.Tech CSE coursework, semester schedules, lab submissions, and peer study resources.',
    overview:
      'Designed to organize semester timetables, syllabus trackers, and shared engineering notes into a fast, mobile-ready web application.',
    highlights: [
      'Normalized relational schema for courses, semesters, and shared resources.',
      'Fast client-side filtering and offline-friendly schedule views.',
      'Accessible keyboard-navigable interface tested across desktop and mobile.',
    ],
    techStack: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
    repoUrl: 'https://github.com/your-github-placeholder/campus-os',
    liveUrl: '',
  },
  {
    slug: 'aether-ui-kit',
    title: 'AetherUI — Accessible Component Library',
    role: 'Frontend Engineering, Design Systems',
    year: '2024',
    featured: true,
    accent: '#9ee6ff',
    mockupType: 'aetherui',
    summary:
      'Zero-bloat React UI primitive library featuring WAI-ARIA keyboard support, CSS custom property tokens, and strict TypeScript types.',
    overview:
      'Authored a reusable component kit focused on focus management, predictable state primitives, and consistent dark/light theme tokens.',
    highlights: [
      'Full keyboard navigation and ARIA roles for dialogs, menus, and tabs.',
      'Tree-shakeable ESM build powered by Vite.',
      'Zero external runtime dependencies.',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'CSS Tokens', 'ARIA'],
    repoUrl: 'https://github.com/your-github-placeholder/aether-ui',
    liveUrl: '',
  },
];
