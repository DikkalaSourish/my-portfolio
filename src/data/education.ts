export interface EducationEntry {
  id: string;
  qualification: string;
  specialization?: string;
  institution: string;
  period: string;
  status: 'current' | 'completed';
}

export const EDUCATION: EducationEntry[] = [
  {
    id: 'btech',
    qualification: 'B.Tech — Computer Science and Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    institution: 'Aditya Institute of Technology and Management (AITAM)',
    period: '2023 – 2027',
    status: 'current',
  },
  {
    id: 'intermediate',
    qualification: 'Intermediate — MPC',
    institution: 'Sri Chaitanya Junior College',
    period: '2021 – 2023',
    status: 'completed',
  },
];
