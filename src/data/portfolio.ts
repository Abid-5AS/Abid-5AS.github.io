import {
  CameraSettings,
  CapabilityGroup,
  CodeStatement,
  DeskObjectId,
  EducationItem,
  ExperienceItem,
  HighlightMetric,
  LightingPresetId,
  PhotoItem,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Md. Abid Shahriar',
  monogram: 'AS // .me',
  role: 'Software Engineer · Mobile, Web & Applied AI',
  tagline:
    'Software Engineer building mobile apps, web systems, and practical AI — B.Sc. SWE, IUT.',
  aboutParagraphs: [
    "B.Sc. in Software Engineering graduate from Islamic University of Technology (IUT, Batch '21) with enterprise full-stack and mobile internship experience at Central Depository Bangladesh Limited (CDBL).",
    'I enjoy building end-to-end products from scratch—across UI, backend, and data—crafting native-feeling mobile apps with Kotlin Multiplatform, Compose, and SwiftUI, shipping web systems and client storefronts, and fine-tuning practical NLP models like BugSum-Qwen-7B. With AI-assisted workflows, I pick up and adapt to new modern stacks quickly as a project demands.',
    'Open to full-time Junior / Associate Software Engineer roles (Dhaka, remote, or relocation) and selected freelance web or mobile projects with ethical, halal-aligned teams.',
  ],
  email: 'abidshahriar@iut-dhaka.edu',
  phone: '+880 1761-216142',
  githubUrl: 'https://github.com/Abid-5',
  linkedinUrl: 'https://www.linkedin.com/in/md-abid-shahriar',
  portraitSrc: './portrait.jpg',
  cvUrl: './Md_Abid_Shahriar_CV.pdf',
  domain: 'abidshahriar.me',
  location: "Sirajganj, Bangladesh · B.Sc. SWE, IUT (Batch '21)",
};

export const HIGHLIGHT_METRICS: HighlightMetric[] = [
  {
    value: '4 Months',
    label: 'Enterprise Internship',
    detail: 'CDBL · Application Dev & VAS',
  },
  {
    value: '15+',
    label: 'Public Repositories',
    detail: 'github.com/Abid-5',
  },
  {
    value: '192+',
    label: 'Codeforces Solved',
    detail: 'Algorithms & Problem Solving',
  },
  {
    value: '4',
    label: 'Core Disciplines',
    detail: 'KMP · Web · Local AI · Photo',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: '01',
    category: 'ENTERPRISE FULL-STACK & MOBILE',
    role: 'Software Engineering Intern',
    organization: 'Central Depository Bangladesh Limited (CDBL)',
    location: 'Nikunja-2, Dhaka, Bangladesh',
    period: 'Sep 2025 – Jan 2026',
    supervisor: 'Application Development & Value Added Services (VAS)',
    bullets: [
      'Sole intern developer responsible for analyzing official HR leave policies and building an internal Leave Management System (LMS) in Next.js App Router, TypeScript, Tailwind CSS, and Prisma ORM.',
      'Implemented role-based access control, multi-stage approval workflows, policy validation rules, automated leave accrual/lapse jobs, audit logging, and secure document handling.',
      'Prepared cross-platform backend APIs and initiated Android (Jetpack Compose) and iOS (SwiftUI) mobile extensions aligned with the core web workflows.',
    ],
    tags: [
      'Next.js App Router',
      'TypeScript',
      'Prisma ORM',
      'SQL',
      'RBAC & Audit Logs',
      'Compose & SwiftUI',
    ],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: '01',
    title: 'Mobile & Apple Platforms',
    items: [
      'Kotlin Multiplatform',
      'Jetpack Compose',
      'SwiftUI',
      'Material 3 Expressive',
      'Android & iOS Targets',
    ],
  },
  {
    index: '02',
    title: 'Full-Stack Web',
    items: [
      'TypeScript',
      'Next.js (App Router)',
      'React',
      'Node.js & Express',
      'WordPress & WooCommerce',
      'Tailwind CSS',
      'Three.js / R3F',
    ],
  },
  {
    index: '03',
    title: 'Data, Auth & Enterprise',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Prisma ORM',
      'REST APIs',
      'RBAC & Audit Logging',
      'Google OAuth & JWT',
    ],
  },
  {
    index: '04',
    title: 'Applied AI & Engineering',
    items: [
      'Qwen-7B QLoRA / DPO / SimPO',
      'Local NLP & Reranking',
      'Groq & LM Studio',
      'Python & C / C++ / Java / C#',
      'Git & Automated Testing',
      'AI-Assisted Rapid Stack Adoption',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Sc. in Software Engineering (CSE Dept.)',
    institution: 'Islamic University of Technology (IUT), Gazipur',
    period: "Batch '21 · Graduated 2026",
    note: 'SWE 4790 Industrial Internship at CDBL',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Sirajganj Government College',
    period: '2021',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'BL Government High School',
    period: '2019',
  },
];

export const LANGUAGES = [
  { name: 'Bengali', level: 'Native proficiency' },
  { name: 'English', level: 'Fluent working proficiency' },
];

export const DESK_HOTSPOTS: Record<
  DeskObjectId,
  {
    label: string;
    shortLabel: string;
    destination: string;
    category: ProjectCategory;
    accent: string;
    hint: string;
  }
> = {
  smartphone: {
    label: 'Smartphone',
    shortLabel: 'Phone',
    destination: 'KMP & Mobile Apps',
    category: 'kmp',
    accent: '#34d399',
    hint: 'Click to inspect KMP & mobile apps',
  },
  laptop: {
    label: 'MacBook Pro',
    shortLabel: 'Laptop',
    destination: 'Full-Stack Web Apps',
    category: 'web',
    accent: '#38bdf8',
    hint: 'Click to inspect web engineering work',
  },
  pc: {
    label: 'Desktop PC',
    shortLabel: 'PC',
    destination: 'Local AI & Systems',
    category: 'ml',
    accent: '#a78bfa',
    hint: 'Click to inspect AI & NLP systems',
  },
  camera: {
    label: '35mm Camera',
    shortLabel: 'Camera',
    destination: 'Photography',
    category: 'photo',
    accent: '#fb923c',
    hint: 'Click to open Photography Contact Sheet',
  },
};

export const LIGHTING_PRESETS: Record<
  LightingPresetId,
  {
    label: string;
    subtitle: string;
    exposure: number;
    keyIntensity: number;
    warmthKelvin: number;
    ambientColor: string;
    ambientIntensity: number;
    rimColor: string;
    lampIntensity: number;
    bgColor: string;
  }
> = {
  darkroom: {
    label: 'Darkroom',
    subtitle: 'Warm tungsten desk lamp & deep slate shadows',
    exposure: 1.08,
    keyIntensity: 1.5,
    warmthKelvin: 3300,
    ambientColor: '#1e2c27',
    ambientIntensity: 0.72,
    rimColor: '#34d399',
    lampIntensity: 2.9,
    bgColor: '#0b0d0c',
  },
  fajr: {
    label: 'Fajr Dawn',
    subtitle: 'Quiet cool pre-sunrise mist & botanical fill',
    exposure: 1.04,
    keyIntensity: 1.4,
    warmthKelvin: 5600,
    ambientColor: '#1e2c36',
    ambientIntensity: 0.8,
    rimColor: '#6ee7b7',
    lampIntensity: 1.6,
    bgColor: '#090d10',
  },
  asr: {
    label: 'Asr Golden',
    subtitle: 'Slanted golden afternoon sun across walnut grain',
    exposure: 1.15,
    keyIntensity: 1.9,
    warmthKelvin: 2900,
    ambientColor: '#2a2219',
    ambientIntensity: 0.74,
    rimColor: '#f59e0b',
    lampIntensity: 2.1,
    bgColor: '#0d0b09',
  },
  studio: {
    label: 'Studio Neutral',
    subtitle: 'Color-accurate 5200K daylight for crisp grading',
    exposure: 1.2,
    keyIntensity: 2.0,
    warmthKelvin: 5200,
    ambientColor: '#252928',
    ambientIntensity: 0.9,
    rimColor: '#94a3b8',
    lampIntensity: 1.9,
    bgColor: '#0d0f0e',
  },
};

export const DEFAULT_CAMERA_SETTINGS: CameraSettings = {
  focalLength: 35,
  exposure: LIGHTING_PRESETS.darkroom.exposure,
  keyIntensity: LIGHTING_PRESETS.darkroom.keyIntensity,
  warmthKelvin: LIGHTING_PRESETS.darkroom.warmthKelvin,
  cursorFollow: true,
  focusMode: false,
  preset: 'darkroom',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dua-companion',
    index: '01',
    title: 'Dua-Companion · KMP Android & iOS',
    category: 'kmp',
    categoryLabel: 'KMP · Android & iOS',
    tagline:
      'Contextual Dua Companion built with Kotlin Multiplatform for Android (Material 3 Expressive) and iOS (Liquid Glass).',
    summary:
      'Shared Kotlin business logic, contextual categorization, and offline-first storage paired with platform-faithful declarative UI on both Android and iOS.',
    contribution:
      'Architected the shared Kotlin Multiplatform domain/data core and crafted native Material 3 Expressive (Android) and Liquid Glass (iOS) experiences.',
    stack: [
      'Kotlin Multiplatform',
      'Jetpack Compose',
      'SwiftUI',
      'Material 3',
      'Liquid Glass',
    ],
    metrics: [
      { label: 'Targets', value: 'Android + iOS' },
      { label: 'Architecture', value: 'Shared KMP' },
      { label: 'Design', value: 'M3 & Liquid Glass' },
    ],
    highlights: [
      'Contextual invocation matching for daily remembrance without notification spam',
      'Single Kotlin core handling state & data across Android and iOS targets',
      'Platform-idiomatic visuals honoring Material 3 Expressive and iOS Liquid Glass',
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Abid-5/Dua-Companion',
        kind: 'github',
      },
    ],
    spanClass: 'col-span-12',
    anchor3D: [4.05, 0.82, -0.35],
    accentHex: '#34d399',
    featured: true,
    showcaseVariant: 'mobile',
    screens: [
      {
        label: 'Home',
        src: './projects/dua-companion/home.webp',
        alt: 'Dua-Companion home dashboard with Evening Remembrance card and everyday activities',
      },
      {
        label: 'Library',
        src: './projects/dua-companion/library.webp',
        alt: 'Dua-Companion searchable Dua library screen',
      },
      {
        label: 'Detail',
        src: './projects/dua-companion/detail.webp',
        alt: 'Dua-Companion full Arabic, transliteration, and translation reader',
      },
    ],
  },
  {
    id: 'cdbl-lms',
    index: '02',
    title: 'CDBL Leave Management System (LMS)',
    category: 'web',
    categoryLabel: 'Enterprise Web · Internship',
    tagline:
      'Internal HR leave, approval-chain, and policy validation platform engineered during CDBL internship.',
    summary:
      'Built in a regulated financial infrastructure environment to digitize leave applications, multi-stage approvals, accrual/lapse automation, audit trails, and secure document handling—with Android & iOS extensions initiated.',
    contribution:
      'Sole intern developer: gathered HR policy rules directly from stakeholders, modeled relational schemas in Prisma, implemented RBAC & approval workflows, and exposed cross-platform APIs.',
    stack: [
      'Next.js App Router',
      'TypeScript',
      'Prisma ORM',
      'SQL',
      'Tailwind CSS',
      'RBAC',
    ],
    metrics: [
      { label: 'Org', value: 'CDBL (4 Mos)' },
      { label: 'Role', value: 'Sole Intern Dev' },
      { label: 'Scope', value: 'Web + Mobile API' },
    ],
    highlights: [
      'Translated formal HR leave policy clauses into deterministic state-transition validation',
      'Implemented automated background accrual/lapse calculations, audit logs, and secure uploads',
      'Initiated Jetpack Compose (Android) & SwiftUI (iOS) client extensions on shared APIs',
    ],
    links: [],
    isPrivateRepo: true,
    showcaseVariant: 'browser',
    chromeLabel: 'cdbl-lms.internal',
    screens: [
      {
        label: 'HR Dashboard',
        src: './projects/cdbl-lms/hr-dashboard.webp',
        alt: 'CDBL LMS HR admin dashboard showing pending leave actions and turnaround metrics',
      },
      {
        label: 'Employee View',
        src: './projects/cdbl-lms/employee-dashboard.webp',
        alt: 'CDBL LMS employee leave balance and request status view',
      },
      {
        label: 'Holidays',
        src: './projects/cdbl-lms/holidays.webp',
        alt: 'CDBL LMS organizational holiday calendar view',
      },
    ],
    spanClass: 'col-span-12 lg:col-span-6',
    anchor3D: [5.45, 0.96, -0.45],
    accentHex: '#38bdf8',
  },
  {
    id: 'ar-fashion-sports',
    index: '03',
    title: 'AR Fashion & Sports · Client Storefront',
    category: 'web',
    categoryLabel: 'Client Web · WordPress & WooCommerce',
    badgeLabel: 'Client Project',
    tagline:
      'Client-editable WordPress & WooCommerce fashion and sportswear catalogue with colourway variations and WhatsApp enquiry flows.',
    summary:
      'Designed and delivered a Klothen-inspired fashion & sportswear storefront built on Astra, Elementor, WooCommerce, a lightweight presentation child theme (ar-storefront-native), and a custom WhatsApp enquiry plugin—complete with 37 product/variation records and Bangla/English client handover guides.',
    contribution:
      'Built the entire client site end-to-end: custom Astra child theme styling, WooCommerce product catalogue & colourway variations, Elementor-editable campaign sections, custom enquiry plugin, and full client handover documentation.',
    stack: [
      'WordPress',
      'WooCommerce',
      'Elementor',
      'Astra Child Theme',
      'PHP / CSS',
    ],
    metrics: [
      { label: 'Client', value: 'AR Fashion' },
      { label: 'Catalog', value: '37 Items & Vars' },
      { label: 'Handover', value: 'Editable + Docs' },
    ],
    highlights: [
      'Genuinely editable homepage and sections in Elementor Free + Astra without hardcoded templates',
      'WooCommerce catalogue with 26 parent products, 9 colourway variations, and hover photo swaps',
      'Custom lightweight WhatsApp enquiry plugin plus Bangla & English admin handover guides',
    ],
    links: [],
    showcaseVariant: 'browser',
    chromeLabel: 'ar-fashion-and-sports',
    screens: [
      {
        label: 'Storefront',
        src: './projects/ar-fashion-sports.jpg',
        alt: 'AR Fashion and Sports storefront hero and collections grid',
      },
    ],
    spanClass: 'col-span-12 lg:col-span-6',
    anchor3D: [4.95, 0.72, -0.35],
    accentHex: '#e11d48',
  },
  {
    id: 'sakinah',
    index: '04',
    title: 'Sakinah · Private Spiritual Journal & 99 Names',
    category: 'kmp',
    categoryLabel: 'KMP · Encrypted Mobile',
    tagline:
      'Offline-first Islamic reflection journal, 99 Names knowledge vault, and spaced-repetition learning built for calm daily use.',
    summary:
      'Designed as a privacy-first offline sanctuary combining encrypted on-device journaling, an authentic 99 Names reference library, and SM-2 spaced repetition.',
    contribution:
      'Built the private encrypted journaling flow, structured 99 Names library, and SM-2 spaced-repetition learning module.',
    stack: [
      'Kotlin Multiplatform',
      'SQLCipher',
      'TypeScript',
      'Spaced Repetition',
      'Offline-First',
    ],
    metrics: [
      { label: 'Privacy', value: 'On-Device Only' },
      { label: 'Vault', value: '99 Names' },
      { label: 'Recall', value: 'SM-2 Engine' },
    ],
    highlights: [
      'Encrypted local reflections with zero cloud lock-in or noisy retention mechanics',
      'Curated Asma ul Husna cards paired with structured spaced-repetition practice',
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Abid-5/Sakinah',
        kind: 'github',
      },
    ],
    showcaseVariant: 'mobile',
    screens: [
      {
        label: 'Journal',
        src: './projects/sakinah/sanctuary.webp',
        alt: 'Sakinah private spiritual sanctuary journal entries screen',
      },
      {
        label: '99 Names',
        src: './projects/sakinah/names.webp',
        alt: 'Sakinah 99 Names knowledge vault screen',
      },
      {
        label: 'Learning',
        src: './projects/sakinah/learning.webp',
        alt: 'Sakinah spaced-repetition learning mode screen',
      },
    ],
    spanClass: 'col-span-12 lg:col-span-6',
    anchor3D: [5.85, 0.32, 0.1],
    accentHex: '#10b981',
  },
  {
    id: 'bugsum-qwen',
    index: '05',
    title: 'BugSum-Qwen-7B · Fine-Tuned LLM Suite',
    category: 'ml',
    categoryLabel: 'Trained Models · Thesis NLP',
    tagline:
      'Four QLoRA/DPO/SimPO/Distill adapters trained on Qwen2.5-Coder-7B-Instruct for developer-facing bug-report summarization.',
    summary:
      'Part of B.Sc. thesis research on software-engineering NLP—published on Hugging Face alongside the local-first NeuralTriage pipeline for bug-report evidence extraction and candidate reranking.',
    contribution:
      'Fine-tuned and evaluated four 7B adapters (SFT QLoRA 4-bit NF4, DPO, SimPO, Distill) and built the companion local-first NeuralTriage suite.',
    stack: [
      'Qwen2.5-Coder-7B',
      'QLoRA / PEFT',
      'DPO & SimPO',
      'Hugging Face',
      'Python / NLP',
    ],
    metrics: [
      { label: 'Base', value: 'Qwen2.5-7B' },
      { label: 'Variants', value: '4 Trained Models' },
      { label: 'Task', value: 'Bug Summarization' },
    ],
    highlights: [
      'Published BugSum-Qwen-7B, DPO, SimPO, and Distill adapters on Hugging Face',
      'Pairs with local-first NeuralTriage for private bug-report evidence extraction and reranking',
    ],
    links: [
      {
        label: 'Hugging Face',
        url: 'https://huggingface.co/Abid-Shahriar/BugSum-Qwen-7B',
        kind: 'live',
      },
      {
        label: 'NeuralTriage',
        url: 'https://github.com/Abid-5/NeuralTriage',
        kind: 'github',
      },
    ],
    showcaseVariant: 'browser',
    chromeLabel: 'huggingface.co/Abid-Shahriar',
    screens: [
      {
        label: 'Model Card',
        src: './projects/bugsum-qwen/model-card.webp',
        alt: 'Hugging Face model card for BugSum-Qwen-7B LoRA adapter',
      },
      {
        label: '4 Models Hub',
        src: './projects/bugsum-qwen/models-hub.webp',
        alt: 'Hugging Face profile showing BugSum-Qwen-7B, DPO, SimPO, and Distill models',
      },
    ],
    spanClass: 'col-span-12 lg:col-span-6',
    anchor3D: [4.65, 0.42, -0.2],
    accentHex: '#a78bfa',
  },
  {
    id: 'task-tree',
    index: '06',
    title: 'Task Tree · AI Islamic Productivity Hub',
    category: 'web',
    categoryLabel: 'Full-Stack Web · AI',
    tagline:
      'Full-stack MERN productivity hub uniting Kanban boards, Google Calendar sync, prayer tracking, and AI subtask generation.',
    summary:
      'Built to align daily focus with salah rhythm: drag-and-drop Kanban flows (`dnd-kit`), OAuth + JWT authentication, calendar sync, and Groq / LM Studio AI breakdown & image analysis.',
    contribution:
      'Engineered the full React + Express + MongoDB stack, Passport.js Google OAuth JWT auth, `dnd-kit` Kanban interactions, and dual Groq/LM Studio AI integrations.',
    stack: [
      'React',
      'Node.js & Express',
      'MongoDB',
      'Passport.js JWT',
      'Groq / LM Studio',
      'dnd-kit',
    ],
    metrics: [
      { label: 'Stack', value: 'MERN + OAuth' },
      { label: 'AI', value: 'Groq & Local LLM' },
      { label: 'UI', value: 'Kanban + Salah' },
    ],
    highlights: [
      'AI-assisted subtask generation and image analysis via Groq and local LM Studio',
      'Secure RESTful API with Google OAuth JWT sessions and Google Calendar sync',
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Abid-5/TODO-V2',
        kind: 'github',
      },
    ],
    showcaseVariant: 'browser',
    chromeLabel: 'task-tree.app',
    screens: [
      {
        label: 'Kanban Board',
        src: './projects/task-tree/kanban.webp',
        alt: 'Task Tree Kanban board organizing KMP app milestones',
      },
      {
        label: 'Islamic Home',
        src: './projects/task-tree/islamic-home.webp',
        alt: 'Task Tree Islamic daily planning and prayer tracking view',
      },
      {
        label: 'Analytics',
        src: './projects/task-tree/stats.webp',
        alt: 'Task Tree productivity analytics and completion charts',
      },
    ],
    spanClass: 'col-span-12 lg:col-span-6',
    anchor3D: [5.15, 0.34, -0.1],
    accentHex: '#f59e0b',
  },
  {
    id: 'different-angle',
    index: '07',
    title: 'Different Angle · Photography & Contact Sheet',
    category: 'photo',
    categoryLabel: 'Photography · Interactive Web',
    tagline:
      'Cinematic photography portfolio (React, TypeScript, Tailwind, Framer Motion, GSAP) paired with a live EXIF contact sheet.',
    summary:
      'Built to let quiet natural light and careful framing breathe—combining GSAP/Framer Motion pacing with real EXIF darkroom notes.',
    contribution:
      'Shot, color-graded, and engineered the interactive photography showcase using React, TypeScript, Framer Motion, and GSAP.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
    metrics: [
      { label: 'Motion', value: 'GSAP + Framer' },
      { label: 'Focus', value: 'Natural Light' },
      { label: 'Format', value: 'EXIF Contact Sheet' },
    ],
    highlights: [
      'Click any frame below to inspect camera settings, focal length, and lighting notes',
      'Dedicated repo at Abid-5/different-angle-by-abid',
    ],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/Abid-5/different-angle-by-abid',
        kind: 'github',
      },
    ],
    showcaseVariant: 'browser',
    chromeLabel: 'different-angle.web',
    screens: [
      {
        label: 'Home',
        src: './projects/different-angle/home.webp',
        alt: 'Different Angle photography portfolio hero page',
      },
      {
        label: 'Gallery',
        src: './projects/different-angle/gallery.webp',
        alt: 'Different Angle masonry photography gallery view',
      },
      {
        label: 'Stories',
        src: './projects/different-angle/stories.webp',
        alt: 'Different Angle photo essays and stories page',
      },
    ],
    spanClass: 'col-span-12 lg:col-span-6',
    anchor3D: [6.15, 0.65, -0.55],
    accentHex: '#fb923c',
  },
];

export const CODE_STATEMENTS: CodeStatement[] = [
  {
    id: 'ihsan',
    filename: 'Ihsan.kt',
    language: 'kotlin',
    themeTag: 'halal · craft · integrity',
    accentHex: '#34d399',
    motif: 'star',
    codeLines: [
      'sealed interface Craft {',
      '  val honestByDefault: Boolean get() = true',
      '  val darkPatterns: Nothing? get() = null',
      '  fun serve(user: Human): Peace',
      '}',
    ],
    statementTitle: 'Excellence in what is seen—and what is hidden.',
    statementBody:
      'Ihsan means building with care even in the modules nobody inspects: zero manipulative retention hooks, zero silent tracking, and respectful energy for every person who opens the screen.',
    reflectionNote: 'Clean architecture as an ethical commitment, not just syntax.',
  },
  {
    id: 'aperture',
    filename: 'aperture.ts',
    language: 'typescript',
    themeTag: 'adhd · focus · depth',
    accentHex: '#38bdf8',
    motif: 'aperture',
    codeLines: [
      'export const attention = (noise: Signal[]) =>',
      '  noise',
      '    .filter((s) => s.matters)',
      '    .slice(0, 1) // f/1.8 depth of field',
    ],
    statementTitle: 'ADHD is a fast lens—it just needs intentional framing.',
    statementBody:
      'When your mind captures ten ideas a second, cluttered interfaces feel exhausting. Modular cards, predictable motion, and gentle contrast turn scattered velocity into calm focus.',
    reflectionNote: 'Designed so one tile holds the eye without competing noise.',
  },
  {
    id: 'stillness',
    filename: 'stillness.glsl',
    language: 'glsl',
    themeTag: 'nature · photography · light',
    accentHex: '#f59e0b',
    motif: 'leaf',
    codeLines: [
      'vec3 duskLight(float angle, vec3 shadow) {',
      '  float warmth = smoothstep(0.0, 0.85, angle);',
      '  return mix(shadow, vec3(0.96, 0.62, 0.04), warmth);',
      '}',
    ],
    statementTitle: 'Shadow makes light legible; silence makes rhythm.',
    statementBody:
      'From morning leaves after rain to warm tungsten on a desk, nature never rushes or over-saturates. Good software, like a good photograph, leaves room for air.',
    reflectionNote: 'Every frame needs negative space to stay honest.',
  },
];

export const PHOTOS: PhotoItem[] = [
  {
    id: 'photo-net',
    title: 'At the Net',
    location: 'Bangladesh',
    camera: 'Sony a6700',
    lens: '18-50mm F2.8',
    aperture: 'f/2.8',
    shutter: '1/800s',
    iso: 'ISO 3200',
    mood: 'dawn',
    note: 'Fishermen gather around a net along dark teal water.',
    imageSrc: './photos/DSC00850.webp',
  },
  {
    id: 'photo-bus',
    title: 'Through the Bus Window',
    location: 'Bangladesh',
    camera: 'Sony a6700',
    lens: '18-50mm F2.8',
    aperture: 'f/4.0',
    shutter: '1/2000s',
    iso: 'ISO 100',
    mood: 'dusk',
    note: 'A bridge, water, and passing lines framed by a moving bus window.',
    imageSrc: './photos/DSC01969.webp',
  },
  {
    id: 'photo-visitor',
    title: 'A Small Visitor',
    location: 'Bangladesh',
    camera: 'Sony a6700',
    lens: '18-50mm F2.8',
    aperture: 'f/6.3',
    shutter: '1/125s',
    iso: 'ISO 100',
    mood: 'canopy',
    note: 'An orange butterfly rests among small purple flowers.',
    imageSrc: './photos/DSC02006.webp',
  },
  {
    id: 'photo-river',
    title: 'River Under Cloud',
    location: 'Bangladesh',
    camera: 'Sony a6700',
    lens: '18-50mm F2.8',
    aperture: 'f/9.0',
    shutter: '1/200s',
    iso: 'ISO 100',
    mood: 'rain',
    note: 'A leafy branch reaches across the water beneath a wide sky.',
    imageSrc: './photos/DSC02286.webp',
  },
];
