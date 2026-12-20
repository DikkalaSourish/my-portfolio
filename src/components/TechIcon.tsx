import React from 'react';
import {
  SiArduino,
  SiC,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { FaAws, FaJava } from 'react-icons/fa6';
import {
  BrainCircuit,
  CodeXml,
  Database,
  FileSearch,
  MessageSquareCode,
  PlugZap,
  Sparkles,
  Webhook,
} from 'lucide-react';

interface TechIconProps {
  name: string;
  className?: string;
}

const TECH_ICONS: Record<string, { Icon: React.ElementType; color: string }> = {
  Python: { Icon: SiPython, color: '#3776AB' },
  C: { Icon: SiC, color: '#A8B9CC' },
  Java: { Icon: FaJava, color: '#F89820' },
  SQL: { Icon: Database, color: '#94A3B8' },
  HTML: { Icon: SiHtml5, color: '#E34F26' },
  CSS: { Icon: SiCss, color: '#1572B6' },
  React: { Icon: SiReact, color: '#61DAFB' },
  TypeScript: { Icon: SiTypescript, color: '#3178C6' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38BDF8' },
  'Generative AI': { Icon: Sparkles, color: '#34D399' },
  'Large Language Models': { Icon: BrainCircuit, color: '#34D399' },
  'Retrieval-Augmented Generation': { Icon: FileSearch, color: '#10B981' },
  'Prompt Engineering': { Icon: MessageSquareCode, color: '#34D399' },
  'AI API Integration': { Icon: PlugZap, color: '#10B981' },
  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  'Express.js': { Icon: SiExpress, color: '#94A3B8' },
  'REST APIs': { Icon: Webhook, color: '#34D399' },
  AWS: { Icon: FaAws, color: '#FF9900' },
  'Amazon DynamoDB': { Icon: FaAws, color: '#FF9900' },
  'AWS Lambda': { Icon: FaAws, color: '#FF9900' },
  'API Gateway': { Icon: FaAws, color: '#FF9900' },
  'Amazon S3': { Icon: FaAws, color: '#FF9900' },
  Supabase: { Icon: SiSupabase, color: '#3FCF8E' },
  MongoDB: { Icon: SiMongodb, color: '#47A248' },
  Git: { Icon: SiGit, color: '#F05032' },
  GitHub: { Icon: SiGithub, color: '#E6EDF3' },
  'VS Code': { Icon: CodeXml, color: '#3B82F6' },
  Postman: { Icon: SiPostman, color: '#FF6C37' },
  'Arduino IDE': { Icon: SiArduino, color: '#00979D' },
};

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'h-3.5 w-3.5' }) => {
  const entry = TECH_ICONS[name];

  if (!entry) {
    return <CodeXml className={className} aria-hidden="true" />;
  }

  const { Icon, color } = entry;

  return <Icon className={className} style={{ color }} aria-hidden="true" />;
};
