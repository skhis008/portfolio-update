import type { ProfileData, Project, TechItem, ExperienceItem } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Alif Fahri Octavianto',
  tagline: 'Fullstack & AI Engineer • Cyber Security',
  education: 'Informatics Engineer • Universitas Dian Nuswantoro',
  status: 'Open to projects, learning, and good conversations',
  bio: 'Fullstack developer & AI Engineer from Kendal who enjoys turning rough ideas into working software. I spend most of my time with Go, Rust, and modern web tools on Linux, focusing on keeping things fast, readable, and secure.',
  experienceStart: 'Building since 2022',
  avatarUrl: '/foro.jpeg',
  interests: [
    'AI Engineering',
    'Backend Systems',
    'Cyber Security',
    'Web Interfaces',
    'Linux Workflows'
  ],
  contact: {
    email: 'aliffahrioctavianto@gmail.com',
    github: 'https://github.com/skhis008',
    linkedin: 'https://www.linkedin.com/in/alif-fahri-octavianto-bb25a1432',
    location: 'Kendal, Indonesia'
  }
};

export const techStackData: TechItem[] = [
  {
    name: 'Flutter',
    category: 'mobile',
    layer: 'client',
    iconKey: 'flutter',
    color: '#47C5FB',
    roleTag: 'Cross-Platform UI',
    usageContext: 'Cross-platform mobile apps for Android and iOS with reactive UI and REST API integration.',
    projectLinks: []
  },
  {
    name: 'Next.js',
    category: 'frontend',
    layer: 'client',
    iconKey: 'nextdotjs',
    color: '#E2E8F0',
    roleTag: 'React Framework',
    usageContext: 'Fullstack React apps with structured routing, SSR, and clean project conventions.',
    projectLinks: ['doscom-university']
  },
  {
    name: 'Nuxt.js',
    category: 'frontend',
    layer: 'client',
    iconKey: 'nuxt',
    color: '#00DC82',
    roleTag: 'Vue Framework',
    usageContext: 'Vue applications with file-based routing and predictable rendering workflows.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'SvelteKit',
    category: 'frontend',
    layer: 'client',
    iconKey: 'svelte',
    color: '#FF3E00',
    roleTag: 'Reactive Web',
    usageContext: 'Fast, lightweight web interfaces with minimal boilerplate and smooth transitions.',
    projectLinks: ['sveltekit-streaming']
  },
  {
    name: 'Vue',
    category: 'frontend',
    layer: 'client',
    iconKey: 'vue',
    color: '#4FC08D',
    roleTag: 'Frontend Framework',
    usageContext: 'Component-driven interfaces and interactive dashboards.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'React',
    category: 'frontend',
    layer: 'client',
    iconKey: 'react',
    color: '#61DAFB',
    roleTag: 'Component UI',
    usageContext: 'Reusable UI components, state management, and client-side web apps.',
    projectLinks: ['doscom-university']
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    layer: 'client',
    iconKey: 'typescript',
    color: '#3178C6',
    roleTag: 'Type Contracts',
    usageContext: 'End-to-end type safety to catch bugs early before they hit runtime.',
    projectLinks: ['smartresto-ai', 'sveltekit-streaming', 'doscom-university']
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    layer: 'client',
    iconKey: 'tailwindcss',
    color: '#38BDF8',
    roleTag: 'Design Tokens',
    usageContext: 'Rapid UI styling, consistent spacing tokens, and responsive layouts.',
    projectLinks: ['smartresto-ai', 'sveltekit-streaming', 'doscom-university']
  },
  {
    name: 'Go',
    category: 'backend',
    layer: 'backend',
    iconKey: 'go',
    color: '#00ADD8',
    roleTag: 'Backend Language',
    usageContext: 'My go-to language for REST APIs, CRUD backends, and fast concurrent services.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'Rust',
    category: 'backend',
    layer: 'backend',
    iconKey: 'rust',
    color: '#F97316',
    roleTag: 'Systems Language',
    usageContext: 'Exploring memory-safe systems tooling and high-throughput backend services.',
    projectLinks: []
  },
  {
    name: 'FastAPI',
    category: 'backend',
    layer: 'backend',
    iconKey: 'fastapi',
    color: '#009688',
    roleTag: 'Async API',
    usageContext: 'Wrapping Python AI models and validation logic into clean, typed REST endpoints.',
    projectLinks: ['fastapi-ai-service']
  },
  {
    name: 'Gin',
    category: 'backend',
    layer: 'backend',
    iconKey: 'gin',
    color: '#008ECF',
    roleTag: 'Go Web Framework',
    usageContext: 'Lightweight routing, middleware, and JSON handlers for Go APIs.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'Laravel',
    category: 'backend',
    layer: 'backend',
    iconKey: 'laravel',
    color: '#FF2D20',
    roleTag: 'PHP Framework',
    usageContext: 'Fullstack MVC apps, built-in authentication, and relational CRUD systems.',
    projectLinks: []
  },
  {
    name: 'Bun',
    category: 'backend',
    layer: 'backend',
    iconKey: 'bun',
    color: '#FBF0DF',
    roleTag: 'JS Runtime',
    usageContext: 'Fast package management, scripting, and running TypeScript tooling without extra setup.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'PostgreSQL',
    category: 'backend',
    layer: 'database',
    iconKey: 'postgresql',
    color: '#4169E1',
    roleTag: 'Relational Core',
    usageContext: 'Primary relational database for structured schemas, indexing, and reliable transactions.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service']
  },
  {
    name: 'MySQL',
    category: 'backend',
    layer: 'database',
    iconKey: 'mysql',
    color: '#4479A1',
    roleTag: 'Transactional DB',
    usageContext: 'Standard relational storage for web applications and CRUD backends.',
    projectLinks: []
  },
  {
    name: 'MongoDB',
    category: 'backend',
    layer: 'database',
    iconKey: 'mongodb',
    color: '#47A248',
    roleTag: 'Document DB',
    usageContext: 'Document-based storage when data shapes need room to change quickly.',
    projectLinks: []
  },
  {
    name: 'NeonDB',
    category: 'backend',
    layer: 'database',
    iconKey: 'neon',
    color: '#00E599',
    roleTag: 'Serverless Postgres',
    usageContext: 'Cloud-hosted Postgres for quick deployments and branchable databases.',
    projectLinks: []
  },
  {
    name: 'Supabase',
    category: 'backend',
    layer: 'database',
    iconKey: 'supabase',
    color: '#3FCF8E',
    roleTag: 'Cloud Postgres',
    usageContext: 'Managed Postgres and auth when I want to ship a prototype fast.',
    projectLinks: ['smartresto-ai']
  },
  {
    name: 'Linux',
    category: 'tools',
    layer: 'devops',
    iconKey: 'linux',
    color: '#FCC624',
    roleTag: 'System OS',
    usageContext: 'My daily driver for coding, shell scripting, and managing deployment servers.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service']
  },
  {
    name: 'Docker',
    category: 'tools',
    layer: 'devops',
    iconKey: 'docker',
    color: '#2496ED',
    roleTag: 'Containerization',
    usageContext: 'Packaging backend services into containers so they run the same everywhere.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service']
  },
  {
    name: 'Git',
    category: 'tools',
    layer: 'devops',
    iconKey: 'git',
    color: '#F05032',
    roleTag: 'Version Control',
    usageContext: 'Version history, feature branching, and keeping project iterations organized.',
    projectLinks: ['smartresto-ai', 'fastapi-ai-service', 'sveltekit-streaming', 'doscom-university']
  },
  {
    name: 'Vercel',
    category: 'tools',
    layer: 'devops',
    iconKey: 'vercel',
    color: '#E2E8F0',
    roleTag: 'Edge Deployment',
    usageContext: 'Zero-config frontend hosting with instant preview builds on every push.',
    projectLinks: ['smartresto-ai', 'sveltekit-streaming']
  }
];

export const projectsData: Project[] = [
  {
    id: 'smartresto-ai',
    title: 'SmartResto AI',
    subtitle: 'Full-stack QR self-order & AI-assisted restaurant management system',
    category: 'fullstack',
    summary: 'An end-to-end restaurant ordering and kitchen/cashier platform built with Go (Gin), Nuxt 4, PostgreSQL, and Google Gemini AI.',
    description: 'Customers scan table QR codes or place takeaway orders, track kitchen progress live, and chat with a grounded AI waiter for menu recommendations and real-time cart upsells. On the operations side, staff use role-based dashboards (Admin, Cashier, Kitchen) with an AI menu copywriter and downloadable table QR codes.',
    architecture: [
      'RESTful Go (Gin + GORM) backend with JWT & role-based access control (Admin, Cashier, Kitchen)',
      'Nuxt 4 (Vue 3, TypeScript, Tailwind CSS v4) frontend with live order tracking and QR code scanning',
      'Google GenAI SDK integration with multi-model fallback, prompt sanitization, and local graceful fallback',
      'PostgreSQL (Supabase) persistence with Swagger API documentation and multi-stage Docker setup'
    ],
    stack: ['Go', 'Gin', 'Nuxt.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Gemini AI', 'Docker'],
    highlights: [
      'QR code table & takeaway self-ordering with live status tracking',
      'Grounded AI menu assistant, automated cart upselling, and AI copywriter for staff',
      'Resilient multi-model Gemini fallback so customer flows stay responsive under API spikes'
    ],
    challenges: 'Keeping AI recommendations strictly grounded in live database inventory while preventing API rate limits or transient 503 spikes from interrupting customer checkout.',
    role: 'Full-Stack & AI Engineer',
    githubUrl: 'https://github.com/skhis008/web-resto-with-ai',
    demoUrl: 'https://smartresto-ai.vercel.app',
    imageUrl: '',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Stack', value: 'Go + Nuxt 4' },
      { label: 'AI Engine', value: 'Gemini SDK' },
      { label: 'Status', value: 'Live Demo' }
    ]
  },
  {
    id: 'fastapi-ai-service',
    title: 'FastAPI AI Service',
    subtitle: 'A lightweight Python API wrapper for AI features',
    category: 'fullstack',
    summary: 'A FastAPI service that turns raw AI model calls into clean, validated REST endpoints ready for any frontend.',
    description: 'I built this to practice wrapping AI workflows in a reliable Python backend. FastAPI handles strict input/output validation and routing, while the model inference logic stays decoupled so it is easy to swap models, test locally, or deploy in Docker.',
    architecture: [
      'Dedicated FastAPI endpoints per AI task',
      'Strict request and response schemas using Pydantic',
      'Model configuration isolated from HTTP route handlers',
      'Container-ready setup for consistent local or cloud runs'
    ],
    stack: ['Python', 'FastAPI', 'AI Service', 'REST API', 'PostgreSQL', 'Docker'],
    highlights: [
      'Typed request and response validation with FastAPI',
      'Decoupled AI logic for easier testing and model swapping',
      'Ready to plug into web or mobile clients'
    ],
    challenges: 'Keeping the AI inference code separate from the HTTP layer so I could tweak prompts or swap models without breaking API contracts.',
    role: 'AI & Backend Engineer',
    githubUrl: 'https://github.com/skhis008/fast-api-with-ai',
    imageUrl: '/projects/fast-api-with-ai.webp',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Runtime', value: 'Python' },
      { label: 'Framework', value: 'FastAPI' },
      { label: 'Focus', value: 'AI Endpoints' }
    ]
  },
  {
    id: 'sveltekit-streaming',
    title: 'SvelteKit Streaming UI',
    subtitle: 'A fast, media-focused web interface built with SvelteKit',
    category: 'fullstack',
    summary: 'A streaming-inspired web app built with SvelteKit to explore snappy navigation, clean component structure, and responsive layouts.',
    description: 'I used this project to push my SvelteKit skills further combining file-based routing, reusable media cards, and smooth layout transitions while keeping the code readable. Most of the focus went into UI responsiveness and state organization.',
    architecture: [
      'File-based routing and layouts powered by SvelteKit',
      'Modular UI components for media grids and navigation',
      'Mobile-first responsive design with Tailwind CSS',
      'Structured data layer ready to connect to a live media API'
    ],
    stack: ['SvelteKit', 'Svelte', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Snappy page transitions and modular Svelte components',
      'Responsive grid layout tuned for desktop and mobile',
      'Clean TypeScript interfaces across UI components'
    ],
    challenges: 'Designing a dense, media-heavy interface without making the component tree bloated or hard to follow.',
    role: 'Frontend Engineer',
    githubUrl: 'https://github.com/skhis008/dummy-web-streaming-sveltekit',
    demoUrl: 'https://dummy-web-streaming-sveltekit.vercel.app/',
    imageUrl: '',
    imageFit: 'cover',
    featured: true,
    metrics: [
      { label: 'Framework', value: 'SvelteKit' },
      { label: 'Language', value: 'TypeScript' },
      { label: 'Focus', value: 'Streaming UI' }
    ]
  },
  {
    id: 'doscom-university',
    title: 'Doscom University',
    subtitle: 'Open-source learning platform by Dian Nuswantoro Computer Club',
    category: 'frontend',
    summary: 'Contributed to the frontend of Doscom University by implementing loading skeletons and resolving UI bugs reported during team QA.',
    description: 'Working in a collaborative community codebase, I focused on improving perceived loading performance and visual consistency across pages. The goal was to keep the interface responsive and clean during data transitions without disrupting existing flows.',
    architecture: [
      'Component-based frontend built with Next.js and React',
      'Reusable loading skeleton states for smoother data transitions',
      'Git/GitHub branch and pull request workflow tied to QA bug reports'
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Git'],
    highlights: [
      'Implemented loading skeletons to improve UX during data fetching',
      'Fixed UI bugs flagged by the team QA process',
      'Collaborated via Git/GitHub on a live community platform'
    ],
    challenges: 'Fixing UI issues inside an existing team codebase without introducing regressions or breaking responsive layouts.',
    role: 'Frontend Developer Contributor',
    demoUrl: 'https://d-kelas.doscom.org',
    imageUrl: '/projects/doscom-university.webp',
    imageFit: 'cover',
    featured: false,
    metrics: [
      { label: 'Framework', value: 'Next.js' },
      { label: 'Focus', value: 'UI & Skeleton' },
      { label: 'Type', value: 'Contribution' }
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'edu-smk-rpl',
    period: '2022 – 2025',
    role: 'SMK — Software Engineering',
    organization: 'SMKS BINA UTAMA KENDAL',
    badge: 'Formal Education',
    category: 'education',
    description:
      'This is where I wrote my first lines of code, algorithms, HTML/CSS, PHP, and simple websites. The assignments were small, but they made me realize I wanted to keep building for the web.',
    highlights: [
      'Algorithm and programming logic fundamentals',
      'HTML, CSS, PHP, and simple web pages',
      'Early database and backend logic with PHP'
    ],
    tech: ['Algorithms', 'HTML', 'CSS', 'PHP', 'Web Basics']
  },
  {
    id: 'exp-pkl-panda-komputer',
    period: '2023 – 2024',
    role: 'Internship — Computer Technician',
    organization: 'Panda Komputer',
    badge: 'Internship',
    category: 'work',
    description:
      'Worked hands-on assembling and repairing PCs, installing operating systems, setting up basic networks, and helping customers troubleshoot daily issues. It taught me how to diagnose problems methodically instead of guessing.',
    highlights: [
      'PC hardware assembly, diagnostics, and repair',
      'OS installation and system configuration',
      'Basic local networking and direct customer support'
    ],
    tech: ['Hardware', 'OS Installation', 'Basic Networking', 'Troubleshooting']
  },
  {
    id: 'edu-lulus-smk',
    period: '2025',
    role: 'High School Graduate & Self-Paced Bridge',
    organization: 'High School → University',
    badge: 'Transition',
    category: 'project',
    description:
      'Used the gap between high school and university to level up my fullstack fundamentals, diving deeper into modern JavaScript, Go backends, and relational databases.',
    highlights: [
      'Modern frontend workflows with React, Vue, and TypeScript',
      'Building REST APIs with Go and relational databases',
      'Preparing for computer science coursework'
    ],
    tech: ['JavaScript', 'React', 'Vue', 'Bun', 'Golang', 'Database']
  },
  {
    id: 'edu-udinus',
    period: '2026 – Present',
    role: 'Undergraduate Informatics Student',
    organization: 'Universitas Dian Nuswantoro, Semarang',
    badge: 'Formal Education',
    category: 'education',
    description:
      'Currently studying Informatics at UDINUS, covering calculus, algorithms, and data structures. Outside lectures, I spend my time shipping real projects so the theory sticks.',
    highlights: [
      'Calculus and core programming fundamentals',
      'Data structures and algorithmic problem solving',
      'Building practical fullstack & AI side projects'
    ],
    tech: ['Calculus', 'Programming', 'Data Structures', 'Computer Science']
  },
  {
    id: 'org-doscom-university',
    period: 'Nov 2026 – Present',
    role: 'Frontend Developer Contributor',
    organization: 'DOSCOM — Doscom University',
    badge: 'Contribution',
    category: 'project',
    description:
      'Contributing to the frontend of Doscom University (d-kelas.doscom.org) using Next.js. Focused on implementing loading skeletons and fixing UI bugs reported during team QA.',
    highlights: [
      'Implemented loading skeleton components for smoother data transitions',
      'Fixed UI bugs flagged by team QA to keep layouts consistent and responsive',
      'Collaborated via Git/GitHub branch and pull request workflow'
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Git']
  }
];
