export type CertificationIcon = 'shield' | 'sparkles';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  description: string;
  icon: CertificationIcon;
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    description:
      'Foundational certification covering core AWS cloud concepts, services (EC2, S3, IAM), security, and cloud cost management.',
    icon: 'shield',
  },
  {
    id: 'aws-nanodegree-fbp',
    title: 'AWS Nano degree in Future Business Professional',
    issuer: 'Amazon Web Services',
    description:
      'Nanodegree program focused on cloud-enabled business skills, digital transformation, and modern workplace readiness.',
    icon: 'sparkles',
  },
  {
    id: 'microsoft-ai-agents-builder',
    title: 'Microsoft Certified AI Agents Builder using Co-Pilot Associate',
    issuer: 'Microsoft',
    description:
      'Associate-level certification validating skills in designing and building AI agents using Microsoft Copilot.',
    icon: 'sparkles',
  },
  {
    id: 'nptel-programming-in-java',
    title: 'Programming in Java',
    issuer: 'NPTEL (IIT Madras)',
    description:
      'Comprehensive course and certification in Java programming fundamentals, object-oriented design, and core APIs.',
    icon: 'shield',
  },
  {
    id: 'nptel-introduction-to-llm',
    title: 'Introduction to Large Language Models',
    issuer: 'NPTEL (IIT Delhi & IIT Bombay)',
    description:
      'Course and certification covering the fundamentals of Large Language Models, transformer architectures, and modern NLP applications.',
    icon: 'sparkles',
  },
];
