export interface CreatorTheme {
  id: string;
  number: string;
  category: 'DEVOPS' | 'CLOUD' | 'AI' | 'CAREER';
  title: string;
  description: string;
  accent: string;
}

export const creatorCategories: Array<'All' | 'DEVOPS' | 'CLOUD' | 'AI' | 'CAREER'> = [
  'All',
  'DEVOPS',
  'CLOUD',
  'AI',
  'CAREER',
];

export const creatorThemes: CreatorTheme[] = [
  {
    id: 'theme-01',
    number: '01',
    category: 'DEVOPS',
    title: 'CI/CD Pipelines Demystified',
    description:
      'GitHub Actions, Jenkins, Docker, build workflows, and deployment automation explained practically.',
    accent: '#CA8A04',
  },
  {
    id: 'theme-02',
    number: '02',
    category: 'CLOUD',
    title: 'From Localhost to AWS EC2',
    description:
      'DNS, AWS EC2, Apache/Nginx, PM2, HTTPS, and cloud deployment concepts.',
    accent: '#CA8A04',
  },
  {
    id: 'theme-03',
    number: '03',
    category: 'AI',
    title: 'Generative AI for Engineers',
    description:
      'Prompt engineering, AI agents, AI-assisted development, and practical productivity workflows.',
    accent: '#D97706',
  },
  {
    id: 'theme-04',
    number: '04',
    category: 'CAREER',
    title: 'Fresher Roadmap: Build First',
    description:
      'Practical DevOps learning, project building, resume preparation, and technical interview guidance.',
    accent: '#3F434D',
  },
  {
    id: 'theme-05',
    number: '05',
    category: 'DEVOPS',
    title: 'Linux Debugging Essentials',
    description:
      'Linux commands, logs, processes, ports, and troubleshooting workflows.',
    accent: '#EAB308',
  },
  {
    id: 'theme-06',
    number: '06',
    category: 'CLOUD',
    title: 'Infrastructure as Code',
    description:
      'Terraform, Docker, infrastructure automation, and reproducible environments.',
    accent: '#CA8A04',
  },
];

export const verifiedAchievements = [
  { index: '01', text: 'B.Tech. Electrical Engineering — AKTU University (2022–2026)', accent: '#CA8A04' },
  { index: '02', text: 'Generative AI Intern at MHTECH / MHTECHIN', accent: '#D97706' },
  { index: '03', text: 'Cloud & Deployment Lead at InvisiaX (7-member team)', accent: '#3F434D' },
  { index: '04', text: 'Associate Cloud Engineer at Maghraut Technologies (GCP)', accent: '#EAB308' },
  { index: '05', text: 'DevOps Intern at Elevate Lab (CI/CD, Docker, EC2)', accent: '#CA8A04' },
  { index: '06', text: 'Technology creator with 16.7K Instagram followers', accent: '#D97706' },
  { index: '07', text: 'Google Cloud & AWS Educate certified learning paths', accent: '#EAB308' },
  { index: '08', text: 'Built DevOps digital learning resources on Kreato', accent: '#CA8A04' },
];
