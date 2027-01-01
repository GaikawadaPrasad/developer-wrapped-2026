export interface CoreProject {
  id: string;
  rank: string;
  name: string;
  role: string;
  month: string;
  badge?: 'Client' | 'Final year project';
  stack: string[];
  summary: string;
  highlights: string[];
  source: string;
  note?: string;
}

export interface SlideConfig {
  id: string;
  label: string;
  bg: string;
  ink: string;
  muted: string;
  hairline: string;
  surface: string;
  accent: string;
  accentInk: string;
  isDark: boolean;
}

export const PROFILE = {
  name: 'Prasad Gaikawada',
  fullName: 'Gaikawada Venkata Durga Prasad',
  education: 'B.Tech CSE (IoT), June 2026',
  company: 'VPD Technologies',
  companyProjectsLabel: '4 projects at VPD Technologies',
  archetype: 'Full-Stack Systems Builder',
  clientSummary: 'Signal&Ko · GymBook · MuscleUP Café · Sri Sri Associates',
};

// Eleven flat, color-blocked poster slides inspired by Spotify Wrapped & YouTube Recap
export const SLIDES: SlideConfig[] = [
  {
    id: 'intro',
    label: 'Intro',
    bg: '#111111',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.68)',
    hairline: 'rgba(255,255,255,0.14)',
    surface: 'rgba(255,255,255,0.08)',
    accent: '#1DB954',
    accentInk: '#0B0B0B',
    isDark: true,
  },
  {
    id: 'headline-stat',
    label: 'Summary',
    bg: '#1DB954',
    ink: '#0B0B0B',
    muted: 'rgba(11,11,11,0.74)',
    hairline: 'rgba(11,11,11,0.16)',
    surface: 'rgba(11,11,11,0.09)',
    accent: '#0B0B0B',
    accentInk: '#1DB954',
    isDark: false,
  },
  {
    id: 'comparison',
    label: '2025 vs 2026',
    bg: '#F4F3EF',
    ink: '#111111',
    muted: 'rgba(17,17,17,0.64)',
    hairline: 'rgba(17,17,17,0.14)',
    surface: 'rgba(17,17,17,0.05)',
    accent: '#1DB954',
    accentInk: '#0B0B0B',
    isDark: false,
  },
  {
    id: 'rhythm',
    label: 'Peak month',
    bg: '#141414',
    ink: '#F5F5F2',
    muted: 'rgba(245,245,242,0.66)',
    hairline: 'rgba(255,255,255,0.12)',
    surface: 'rgba(255,255,255,0.06)',
    accent: '#FF5C00',
    accentInk: '#0B0B0B',
    isDark: true,
  },
  {
    id: 'languages',
    label: 'Top languages',
    bg: '#1D4ED8',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.76)',
    hairline: 'rgba(255,255,255,0.18)',
    surface: 'rgba(255,255,255,0.12)',
    accent: '#FFD600',
    accentInk: '#0B0B0B',
    isDark: true,
  },
  {
    id: 'projects',
    label: 'Top 6 builds',
    bg: '#F4F3EF',
    ink: '#111111',
    muted: 'rgba(17,17,17,0.66)',
    hairline: 'rgba(17,17,17,0.12)',
    surface: 'rgba(17,17,17,0.05)',
    accent: '#111111',
    accentInk: '#F4F3EF',
    isDark: false,
  },
  {
    id: 'more-projects',
    label: 'More builds',
    bg: '#111111',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.66)',
    hairline: 'rgba(255,255,255,0.14)',
    surface: 'rgba(255,255,255,0.07)',
    accent: '#1DB954',
    accentInk: '#0B0B0B',
    isDark: true,
  },
  {
    id: 'stack',
    label: 'Core stack',
    bg: '#E11D48',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.8)',
    hairline: 'rgba(255,255,255,0.2)',
    surface: 'rgba(255,255,255,0.12)',
    accent: '#FFFFFF',
    accentInk: '#E11D48',
    isDark: true,
  },
  {
    id: 'identity',
    label: 'How you build',
    bg: '#FFD600',
    ink: '#0B0B0B',
    muted: 'rgba(11,11,11,0.72)',
    hairline: 'rgba(11,11,11,0.16)',
    surface: 'rgba(11,11,11,0.08)',
    accent: '#0B0B0B',
    accentInk: '#FFD600',
    isDark: false,
  },
  {
    id: 'next-year',
    label: '2027',
    bg: '#0E0E0E',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.68)',
    hairline: 'rgba(255,255,255,0.14)',
    surface: 'rgba(255,255,255,0.06)',
    accent: '#FF5C00',
    accentInk: '#0B0B0B',
    isDark: true,
  },
  {
    id: 'card',
    label: 'Share card',
    bg: '#141414',
    ink: '#FFFFFF',
    muted: 'rgba(255,255,255,0.68)',
    hairline: 'rgba(255,255,255,0.14)',
    surface: 'rgba(255,255,255,0.07)',
    accent: '#1DB954',
    accentInk: '#0B0B0B',
    isDark: true,
  },
];

// Primary 6 shareable builds (final year project, 4 client projects, flagship AI)
export const TOP_PROJECTS: CoreProject[] = [
  {
    id: 'intellisense-iot',
    rank: '01',
    name: 'IntelliSense IoT',
    role: 'Predictive maintenance system',
    month: 'Apr 2026',
    badge: 'Final year project',
    stack: ['ESP32', 'Python', 'Scikit-learn', 'React'],
    summary:
      'Final-year B.Tech CSE (IoT) project linking hardware sensors to Firebase, trained Random Forest and time-series models, and an Android app.',
    highlights: [
      'DS18B20 temperature, voltage, vibration, and flow telemetry with 3-channel relay control',
      'Wrapped with Capacitor for Android local and push notifications',
    ],
    source: 'D:\\Project\\Final Year Project',
  },
  {
    id: 'signal-ko',
    rank: '02',
    name: 'Signal&Ko',
    role: 'Creator and brand campaign platform',
    month: 'Dec 2026',
    badge: 'Client',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind'],
    summary:
      'Client platform pairing a public campaign site with creator applications, brand inquiries, and a protected admin portal.',
    highlights: [
      'App Router API routes for inquiries, applications, shortlist, and admin overview',
      'Supabase SSR session middleware protection',
    ],
    source: 'D:\\All HTML\\projects\\single&Ko',
    note: 'Ongoing client build, last updated Dec 31, 2026.',
  },
  {
    id: 'gymbook',
    rank: '03',
    name: 'GymBook',
    role: 'Full-stack gym management app',
    month: 'Nov 2026',
    badge: 'Client',
    stack: ['React', 'TypeScript', 'Express', 'SQLite'],
    summary:
      'Client operations app managing members, plans, attendance, billing, expenses, and dashboard summaries.',
    highlights: [
      'Relational SQLite schema (better-sqlite3) in WAL mode with seed scripts',
      'Backend integration tests with Vitest and Supertest',
    ],
    source: 'D:\\Project\\Gym appp',
  },
  {
    id: 'muscleup-cafe',
    rank: '04',
    name: 'MuscleUP Café',
    role: 'MERN POS billing and sales system',
    month: 'Jul 2026',
    badge: 'Client',
    stack: ['React', 'Node.js', 'MongoDB', 'jsPDF'],
    summary:
      'Mobile-first billing and daily sales app for café and supplement staff, built for fast checkouts and PDF reports.',
    highlights: [
      'Fast checkout layout for phones and tablets with Chart.js dashboards',
      'Automated daily PDF exports using jsPDF and AutoTable',
    ],
    source: 'D:\\Project\\MuscleUP Cafe',
  },
  {
    id: 'sri-sri-associates',
    rank: '05',
    name: 'Sri Sri Associates',
    role: 'Lead and document consulting platform',
    month: 'Jan 2026',
    badge: 'Client',
    stack: ['React', 'Express', 'MongoDB', 'Cloudinary'],
    summary:
      'Business web app for a financial consulting office handling customer leads, document uploads, and attendance tracking.',
    highlights: [
      'JWT-protected client API with Multer and Cloudinary storage',
      'Responsive React interface with Framer Motion transitions',
    ],
    source: 'D:\\Project\\SRI SRI ASSOCIATES',
  },
  {
    id: 'thinksearch-ai',
    rank: '06',
    name: 'ThinkSearch AI',
    role: 'Reasoning search assistant',
    month: 'Nov 2026',
    stack: ['FastAPI', 'Gemini API', 'SQLite', 'Docker'],
    summary:
      'Search engine that decomposes questions, checks local SQLite memory, runs parallel web lookups, and stores JSONL feedback datasets.',
    highlights: [
      'Evidence-filtered synthesis backed by pytest and httpx tests',
      'Dockerized FastAPI backend with React and Nginx frontend',
    ],
    source: 'D:\\All HTML\\Bot React\\start\\test AI',
  },
];

// Second tier: standout personal real-time, creative, AI & mapping builds
export const MORE_PROJECTS: CoreProject[] = [
  {
    id: 'novaos',
    rank: '07',
    name: 'NovaOS',
    role: 'Browser-based desktop environment',
    month: 'Nov 2026',
    stack: ['React', 'TypeScript', 'Zustand', 'Vitest'],
    summary:
      'Windows 11-inspired workstation running in the browser with draggable windows, virtual files, and a command terminal.',
    highlights: [
      'Window focus management with react-rnd and Zustand',
      'Virtual filesystem and PowerShell-style terminal emulator',
    ],
    source: 'D:\\All HTML\\Bot React\\start\\BrowserOS',
  },
  {
    id: 'whiteboard-2',
    rank: '08',
    name: 'WhiteBoard 2.0',
    role: 'Collaborative CRDT drawing canvas',
    month: 'Jun 2026',
    stack: ['React', 'Yjs', 'React Flow', 'IndexedDB'],
    summary:
      'Real-time upgrade from a 2025 Rough.js sketchpad into a multiplayer canvas with conflict-free sync and node graphs.',
    highlights: [
      'Multiplayer sync via Yjs and y-websocket',
      'Offline-ready local state using Dexie (IndexedDB)',
    ],
    source: 'D:\\All HTML\\Bot React\\start\\WhiteBoard',
  },
  {
    id: 'chat-karo-2',
    rank: '09',
    name: 'Chat Karo 2.0',
    role: 'Real-time MERN messaging app',
    month: 'Feb 2026',
    stack: ['React', 'Socket.IO', 'MongoDB', 'Cloudinary'],
    summary:
      'Evolved from basic Socket.IO rooms into a full authenticated chat platform with persistent history and image sharing.',
    highlights: [
      'JWT auth, bcrypt hashing, and live bidirectional messaging',
      'Media uploads powered by Cloudinary',
    ],
    source: 'D:\\All HTML\\Bot React\\start\\chat Kara 2.o',
  },
  {
    id: 'workoutmate',
    rank: '10',
    name: 'WorkoutMate',
    role: 'Fitness and diet platform with Gemini API',
    month: 'Nov 2026',
    stack: ['React', 'Express', 'MongoDB', 'Gemini API'],
    summary:
      'MERN fitness app covering workouts, diet plans, progress charts, and Gemini-powered coaching endpoints.',
    highlights: [
      'Structured routes for auth, workouts, diet, progress, AI, and admin',
      'Joi validation and Recharts progress tracking',
    ],
    source: 'D:\\All HTML\\Bot React\\start\\WorkoutMate',
  },
  {
    id: 'navos-map',
    rank: '11',
    name: 'NavOS Map',
    role: 'Offline-capable navigation web app',
    month: 'Aug 2026',
    stack: ['React 19', 'MapLibre GL', 'Flask', 'PostgreSQL'],
    summary:
      'Open-source navigation app with OSRM routing, Nominatim geocoding, Flask blueprints, and IndexedDB offline caching.',
    highlights: [
      'Alembic migrations targeting SQLite dev and PostgreSQL prod',
      'JWT-protected routes and PWA offline storage',
    ],
    source: 'D:\\All HTML\\Flask\\Map',
  },
  {
    id: 'ben10-3d',
    rank: '12',
    name: '3D Ben 10 Ultimatrix',
    role: 'Interactive 3D web gadget',
    month: 'Nov 2026',
    stack: ['Three.js', 'TypeScript', 'Vite', 'Web Audio'],
    summary:
      'Playable 3D watch simulator with raycast dial rotation, alien cycling, Ultimate evolution effects, and synthesized audio.',
    highlights: [
      'Direct scroll-wheel dial control and procedural animations',
      'Real-time synthesized sound via Web Audio API and Vitest tests',
    ],
    source: 'D:\\All HTML\\Bot React\\start\\3D\\Ben10 Watch',
  },
];

// Honest scope/stack/career comparison without naming internal company projects
export const YEAR_COMPARE = [
  {
    topic: 'Career',
    y2025: 'College student building solo projects',
    y2026: 'Graduated B.Tech & joined VPD Technologies (4 projects done)',
  },
  {
    topic: 'Scope',
    y2025: 'FitTrack, Gaming Hub, Image Editor & demos',
    y2026: 'Final year project, 4 client apps & full-stack AI tools',
  },
  {
    topic: 'Stack',
    y2025: 'HTML/CSS/JS, React, Firebase & basic Node',
    y2026: 'TypeScript, Next.js, Django 5.2, FastAPI, Postgres & Docker',
  },
  {
    topic: 'AI and IoT',
    y2025: 'Serial LED commands & early Flask/CV labs',
    y2026: 'ESP32 + Random Forest ML & Gemini reasoning search',
  },
  {
    topic: 'Quality',
    y2025: 'Manual checks in the browser',
    y2026: 'Vitest, Playwright, pytest & Supertest automation',
  },
];

// Curated: only the 5 core languages that matter most
export const TOP_LANGUAGES = [
  { rank: '1', name: 'TypeScript and JavaScript', use: 'React, Next.js, Node.js, Express', pct: 100 },
  { rank: '2', name: 'Python', use: 'Django, FastAPI, ML, automation', pct: 76 },
  { rank: '3', name: 'SQL', use: 'PostgreSQL, SQLite, Supabase', pct: 58 },
  { rank: '4', name: 'C++ (Arduino)', use: 'ESP32 firmware and sensors', pct: 34 },
  { rank: '5', name: 'Dart', use: 'Flutter mobile apps', pct: 24 },
];

// Tight 4-group stack — only the essentials
export const CORE_STACK = [
  { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'] },
  { group: 'Backend', items: ['Django 5.2', 'FastAPI', 'Node.js', 'Express'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'SQLite', 'Firebase'] },
  { group: 'Tools and AI', items: ['Docker', 'ESP32', 'Scikit-learn', 'Gemini API'] },
];

// Verified deduplicated active project folders touched each month in 2026 (from file timestamps)
export const MONTHLY_BUILDS = [
  { month: 'Jan', count: 5 },
  { month: 'Feb', count: 5 },
  { month: 'Mar', count: 3 },
  { month: 'Apr', count: 6 },
  { month: 'May', count: 10 },
  { month: 'Jun', count: 12 },
  { month: 'Jul', count: 7 },
  { month: 'Aug', count: 11 },
  { month: 'Sep', count: 7 },
  { month: 'Oct', count: 4 },
  { month: 'Nov', count: 13 },
  { month: 'Dec', count: 4 },
];

export const ITERATION_PAIRS = [
  { from: 'Chat Karo v1', to: 'Chat Karo 2.0 (MERN + Socket.IO)' },
  { from: 'WhiteBoard v1', to: 'WhiteBoard 2.0 (Yjs real-time CRDT)' },
  { from: 'FitTrack', to: 'WorkoutMate (MERN + Gemini API)' },
  { from: 'ESP32 sensor demo', to: 'IntelliSense IoT final year project' },
];

export const GOALS_2027 = [
  {
    num: '01',
    title: 'Launch real products',
    detail: 'Spend less time starting fresh folders and more time shipping to actual users.',
  },
  {
    num: '02',
    title: 'Go deeper on backend scale',
    detail: 'Focus on PostgreSQL tuning, Redis caching, Docker CI/CD, and clean API tests.',
  },
  {
    num: '03',
    title: 'Build with a founder mindset',
    detail: 'Pick one sharp problem — retail billing, fitness, or dev tooling — and stay on it.',
  },
];
