export type SkillCategoryIcon = 'code' | 'frontend' | 'ai' | 'backend' | 'cloud' | 'tools';

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillCategoryIcon;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'code',
    items: ['Python', 'Java', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'frontend',
    items: ['HTML', 'CSS'],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: 'ai',
    items: [
      'Generative AI',
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'Prompt Engineering',
      'AI API Integration',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'backend',
    items: ['Node.js', 'REST APIs'],
  },
  {
    id: 'cloud',
    title: 'Cloud & Database',
    icon: 'cloud',
    items: [
      'AWS',
      'Amazon DynamoDB',
      'AWS Lambda',
      'API Gateway',
      'Amazon S3',
      'Supabase',
      'MongoDB',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: 'tools',
    items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Arduino IDE'],
  },
];
