export interface Project {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  category: 'Webb' | 'AI' | 'E-handel';
}

export interface CaseResult {
  value: string;
  label: string;
}

export interface CaseQuote {
  text: string;
  name: string;
  role?: string;
}

// Large case study block in Portfolio. The proof slot shows, in priority order:
// verified `results`, a client `quote`, or Oscar's own `note` as a stand-in.
export interface CaseStudyData {
  title: string;
  subtitle: string;
  description: string;
  link: string;
  screenshot: string;
  screenshotAlt: string;
  // Small overlapping media: a photo (e.g. handshake) or a mobile screenshot in a phone frame
  accent: { kind: 'photo' | 'phone'; src: string; alt: string };
  results?: CaseResult[];
  quote?: CaseQuote;
  note?: string;
  delivered: string[];
  reversed?: boolean;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  services: {
    webDev: boolean;
    aiAutomation: boolean;
    unsure?: boolean;
  };
  // Mobile-only dropdown value; mapped onto `services` before submit
  serviceChoice?: '' | 'webDev' | 'aiAutomation' | 'both' | 'unsure';
}