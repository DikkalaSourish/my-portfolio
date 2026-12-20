export const PROFILE = {
  name: 'Sourish D.',
  headline: 'AI Engineer | GenAI Developer | Full-Stack Developer',
  tagline: 'Building Intelligent Applications. Turning Ideas into Impact.',
  availability: 'Available for Internships & Opportunities',
  location: 'Srikakulam, Andhra Pradesh, India',
  educationSummary: 'B.Tech CSE (AI & ML) · AITAM · 2023 – 2027',
  roles: [
    'AI Engineer',
    'Generative AI Developer',
    'Full-Stack Developer',
    'Agentic AI Enthusiast',
  ],
  heroDescription:
    'I build intelligent applications using AI, modern web technologies, and cloud platforms. Passionate about transforming ideas into practical solutions through technology.',
  // TODO: replace the placeholder contact details below with your real links.
  email: 'sourishdikkala005@gmail.com',
  photo: '/profile.jpg',
  resumeUrl: '/My_Resume.pdf',
};

export type SocialId = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

// TODO: point GitHub and LinkedIn at your actual profiles before publishing.
export const SOCIALS: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/DikkalaSourish' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sourish-dikkala-6983742a3' },
  { id: 'email', label: 'Email', href: `mailto:${PROFILE.email}` },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const ABOUT_PARAGRAPHS = [
  "I'm Sourish, a Computer Science student specializing in Artificial Intelligence and Machine Learning.",
  'I enjoy exploring the intersection of AI and software development, particularly building applications powered by Large Language Models, Generative AI, and intelligent automation.',
  'Through my academic journey, internships, and personal projects, I have gained practical exposure to application development, cloud technologies, APIs, and AI integration.',
  "I'm continuously learning, experimenting with new technologies, and working towards becoming an AI Engineer.",
];

export interface AboutHighlight {
  icon: 'ai' | 'code' | 'cloud' | 'problem';
  title: string;
  description: string;
}

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    icon: 'ai',
    title: 'AI & GenAI',
    description: 'Exploring LLMs, RAG, and intelligent applications.',
  },
  {
    icon: 'code',
    title: 'Full-Stack Development',
    description: 'Building modern web applications.',
  },
  {
    icon: 'cloud',
    title: 'Cloud Computing',
    description: 'Working with AWS services and cloud infrastructure.',
  },
  {
    icon: 'problem',
    title: 'Problem Solving',
    description: 'Learning through practical projects and continuous experimentation.',
  },
];
