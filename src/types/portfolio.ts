export type LightingPresetId = 'darkroom' | 'fajr' | 'asr' | 'studio';

export type FocalLength = 24 | 35 | 50 | 85;

export interface CameraSettings {
  focalLength: FocalLength;
  exposure: number;
  keyIntensity: number;
  warmthKelvin: number;
  cursorFollow: boolean;
  focusMode: boolean;
  preset: LightingPresetId;
}

export type ProjectCategory = 'kmp' | 'web' | 'ml' | 'photo';

export type DeskObjectId = 'smartphone' | 'laptop' | 'pc' | 'camera';

export interface ProjectScreen {
  label: string;
  src: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  tagline: string;
  summary: string;
  contribution: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
  links: { label: string; url: string; kind: 'github' | 'live' | 'gallery' }[];
  spanClass: string;
  anchor3D: [number, number, number];
  accentHex: string;
  featured?: boolean;
  showcaseVariant: 'mobile' | 'browser';
  chromeLabel?: string;
  screens: ProjectScreen[];
  isPrivateRepo?: boolean;
  badgeLabel?: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  index: string;
  category: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  supervisor: string;
  bullets: string[];
  tags: string[];
}

export interface CapabilityGroup {
  index: string;
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export interface CodeStatement {
  id: string;
  filename: string;
  language: 'kotlin' | 'typescript' | 'glsl';
  themeTag: string;
  accentHex: string;
  codeLines: string[];
  statementTitle: string;
  statementBody: string;
  reflectionNote: string;
  motif: 'star' | 'aperture' | 'leaf';
}

export interface PhotoItem {
  id: string;
  title: string;
  location: string;
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
  mood: 'dawn' | 'canopy' | 'dusk' | 'rain';
  note: string;
  /** Replace with `/photos/your-shot.jpg` when adding real photography files to `public/photos/` */
  imageSrc?: string;
}
