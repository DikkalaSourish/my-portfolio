export type ExperienceType = 'internship' | 'community' | 'mentorship' | 'leadership' | 'membership';

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period?: string;
  type: ExperienceType;
  description: string;
  tags: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'aws-internship',
    role: 'AWS Student Intern',
    organization: 'AWS Student Internship Program',
    period: '11 May 2026 – 6 June 2026',
    type: 'internship',
    description:
      'Worked on AWS-based application development and explored cloud services including DynamoDB, Lambda, API Gateway, and S3. Developed a Student Management System as part of the internship.',
    tags: ['AWS', 'DynamoDB', 'Lambda', 'API Gateway', 'S3'],
  },
  {
    id: 'community-internship',
    role: 'Community Intern',
    organization: 'Waste Classification System',
    type: 'community',
    description:
      'Participated in a community internship focused on a waste classification application, gaining practical exposure to problem-solving and technology-based solutions.',
    tags: ['Problem Solving', 'Applied Technology'],
  },
  {
    id: 'gdsc-mentor',
    role: 'Generative AI Study Jams — Mentor',
    organization: 'Google Developer Student Clubs (GDSC)',
    type: 'mentorship',
    description:
      'Supported learners during Generative AI learning activities and helped with their learning journey.',
    tags: ['Generative AI', 'Community', 'Mentoring'],
  },
  {
    id: 'microsoft-club',
    role: 'Co-Lead',
    organization: 'Microsoft Student Club',
    type: 'leadership',
    description:
      'Contributed to student community activities, technical engagement, and collaborative learning.',
    tags: ['Leadership', 'Technical Community'],
  },
  {
    id: 'gfg-club',
    role: 'Student Member',
    organization: 'GeeksforGeeks Student Club',
    type: 'membership',
    description:
      'Participated in technical community activities and developer learning initiatives.',
    tags: ['Developer Community', 'Learning'],
  },
  {
    id: 'unstop-ambassador',
    role: 'Campus Ambassador',
    organization: 'Unstop',
    type: 'leadership',
    description:
      'Participated in campus engagement and student community outreach.',
    tags: ['Outreach', 'Campus Engagement'],
  },
];
