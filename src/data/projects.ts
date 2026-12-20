export type ProjectTone = 'emerald' | 'teal' | 'cyan' | 'blue' | 'lime';

export type ProjectThumbIcon = 'sprout' | 'graduation' | 'quiz' | 'cloud' | 'recycle';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  highlight?: string;
  tech: string[];
  tone: ProjectTone;
  icon: ProjectThumbIcon;
  githubUrl?: string;
  demoUrl?: string;
  note?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'krishi-nexa',
    title: 'Krishi Nexa AI',
    category: 'Agentic AI / Agriculture',
    description:
      'An AI-powered agricultural decision-support system designed to help smallholder farmers make informed farming decisions using weather information, soil conditions, crop information, market trends, and farm resources.',
    highlight: 'Intelligent Farm Decision Engine',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'AI Integrations'],
    tone: 'emerald',
    icon: 'sprout',
  },
  {
    id: 'aitam-assistant',
    title: 'AITAM AI Assistant',
    category: 'Generative AI / Full Stack',
    description:
      'An AI-powered college assistant designed to help students access institutional information through a conversational interface and a structured college knowledge base.',
    highlight: 'College-specific AI knowledge assistant',
    tech: ['React', 'Supabase', 'Gemini API', 'Web Technologies'],
    tone: 'teal',
    icon: 'graduation',
  },
  {
    id: 'quizmind',
    title: 'QuizMind AI',
    category: 'Generative AI / Web Development',
    description:
      'An AI-powered quiz generation application that helps users generate quizzes using artificial intelligence.',
    highlight: 'Automated AI quiz generation',
    tech: ['React', 'Vite', 'Node.js', 'Express.js', 'Google Gemini API'],
    tone: 'cyan',
    icon: 'quiz',
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    category: 'Cloud Computing / Backend',
    description:
      'A cloud-based Student Management System built using AWS services to perform student record management operations.',
    highlight: 'Serverless CRUD architecture',
    tech: ['AWS DynamoDB', 'AWS Lambda', 'API Gateway', 'Amazon S3'],
    tone: 'blue',
    icon: 'cloud',
  }
];
