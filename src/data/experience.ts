export interface ExperienceItem {
  id: string;
  number: string;
  company: string;
  role: string;
  department?: string;
  duration: string;
  employmentType: string;
  badge: string;
  accent: string;
  summary: string;
  points: string[];
  extraExposure?: string[];
  techItems: Array<{ label: string; iconKey: string }>;
  projectRefs?: Array<{ label: string; url: string }>;
  note?: string;
  isIndependent?: boolean;
  showArchitecture?: boolean;
}

export const experiences: ExperienceItem[] = [
  {
    id: 'mhtechin',
    number: '01',
    company: 'MHTECHIN',
    role: 'Generative AI / Agentic AI Intern',
    department: 'Engineering & Technology',
    duration: 'May 2026 – Nov 2026',
    employmentType: 'Internship',
    badge: 'Generative AI',
    accent: '#D97706',
    summary:
      'Built LLM-based prototypes, Agentic AI workflows, and DevOpsGPT experimentation alongside local Mailu SMTP and AWS EC2 testing.',
    points: [
      'Developed Generative AI and LLM-based application workflows with structured prompt engineering and AI-assisted development.',
      'Built and experimented with DevOpsGPT, an AI-assisted DevOps workflow project.',
      'Tested local Mailu SMTP setup and AWS EC2 infrastructure configurations.',
    ],
    techItems: [
      { label: 'Generative AI', iconKey: 'genai' },
      { label: 'Agentic AI', iconKey: 'ai-agents' },
      { label: 'AWS EC2', iconKey: 'ec2' },
      { label: 'Linux', iconKey: 'linux' },
      { label: 'Python', iconKey: 'python' },
    ],
  },
  {
    id: 'invisiax',
    number: '02',
    company: 'InvisiaX',
    role: 'Cloud & Deployment Lead',
    duration: 'Oct 2025 – May 2026',
    employmentType: 'Early-Stage Startup · 7-member team',
    badge: 'Cloud & Infra',
    accent: '#CA8A04',
    summary:
      'Owned hosting, DNS, Linux cloud deployments, and backend infrastructure while coordinating a 7-member product team.',
    points: [
      'Deployed and maintained web applications on AWS EC2 (Linux) behind Nginx/Apache reverse proxies with PM2 process management.',
      'Configured DNS routing, AWS S3/CloudFront asset delivery, MongoDB persistence, and Redis caching.',
      'Coordinated technical execution and product documentation across a 7-member team.',
    ],
    techItems: [
      { label: 'AWS EC2', iconKey: 'ec2' },
      { label: 'Nginx', iconKey: 'nginx' },
      { label: 'Apache', iconKey: 'apache' },
      { label: 'Node.js', iconKey: 'nodedotjs' },
      { label: 'PM2', iconKey: 'pm2' },
      { label: 'MongoDB', iconKey: 'mongodb' },
      { label: 'Redis', iconKey: 'redis' },
      { label: 'CloudFront', iconKey: 'cloudfront' },
    ],
    showArchitecture: true,
  },
  {
    id: 'maghraut-technologies',
    number: '03',
    company: 'Maghraut Technologies Pvt. Ltd.',
    role: 'Associate Cloud Engineer',
    duration: 'Aug 2025 – Oct 2025',
    employmentType: 'Cloud Engineering',
    badge: 'GCP Cloud',
    accent: '#EAB308',
    summary:
      'Supported GCP cloud infrastructure across Compute Engine, VPC, IAM, Cloud Storage, and Cloud SQL.',
    points: [
      'Configured and maintained GCP Compute Engine instances, VPC networking, IAM access policies, Cloud Storage, and Cloud SQL.',
      'Assisted with cloud resource monitoring, access controls, and deployment environment readiness.',
    ],
    techItems: [
      { label: 'Google Cloud', iconKey: 'gcp' },
      { label: 'Compute Engine', iconKey: 'compute-engine' },
      { label: 'VPC', iconKey: 'vpc' },
      { label: 'IAM', iconKey: 'iam' },
      { label: 'Cloud SQL', iconKey: 'cloud-sql' },
      { label: 'Linux', iconKey: 'linux' },
    ],
  },
  {
    id: 'elevate-lab',
    number: '04',
    company: 'Elevate Lab',
    role: 'DevOps Intern',
    duration: 'May 2025 – Jun 2025',
    employmentType: 'Internship',
    badge: 'DevOps',
    accent: '#3F434D',
    summary:
      'Automated CI/CD pipelines with GitHub Actions, Dockerized React/Node.js apps, and deployed to AWS EC2 behind Nginx.',
    points: [
      'Built GitHub Actions CI/CD pipelines to automate container builds and deployments.',
      'Dockerized React and Node.js services and deployed them to AWS EC2 with Nginx reverse proxy routing.',
      'Validated backend endpoints with PostgreSQL, Postman, Git, and GitHub workflows.',
    ],
    techItems: [
      { label: 'GitHub Actions', iconKey: 'githubactions' },
      { label: 'Docker', iconKey: 'docker' },
      { label: 'AWS EC2', iconKey: 'ec2' },
      { label: 'Nginx', iconKey: 'nginx' },
      { label: 'React', iconKey: 'react' },
      { label: 'Node.js', iconKey: 'nodedotjs' },
      { label: 'PostgreSQL', iconKey: 'postgresql' },
    ],
    projectRefs: [
      { label: 'ci-cd-pipeline-docker', url: 'https://github.com/JAYPORWAL/ci-cd-pipeline-docker' },
      { label: 'nodejs-ci-cd-demo-app', url: 'https://github.com/JAYPORWAL/nodejs-ci-cd-demo-app' },
      { label: 'system-monitoring-netdata-docker', url: 'https://github.com/JAYPORWAL/system-monitoring-netdata-docker' },
    ],
  },
];

export const independentCreatorExperience: ExperienceItem = {
  id: 'build-with-jay',
  number: '05',
  company: 'Build With Jay',
  role: 'Independent Technology Content Creator & Digital Resource Creator',
  duration: 'Ongoing Independent Creator Work',
  employmentType: 'Personal Brand (Not Corporate Employment)',
  badge: 'Independent Creator',
  accent: '#CA8A04',
  isIndependent: true,
  summary:
    'Growing a technology-focused personal brand around practical DevOps, Cloud, AI, and fresher career guidance — reaching 16.7K Instagram followers and publishing structured digital resources on Kreato.',
  points: [
    'Creating practical DevOps, Cloud Infrastructure, Linux, Docker, and Generative AI educational content.',
    'Sharing project-based learning tutorials and fresher career roadmaps with a growing developer audience.',
    'Designing and publishing digital learning kits, lab packs, and handbooks on Kreato.',
  ],
  techItems: [
    { label: 'AWS', iconKey: 'aws' },
    { label: 'Docker', iconKey: 'docker' },
    { label: 'Terraform', iconKey: 'terraform' },
    { label: 'GitHub Actions', iconKey: 'githubactions' },
    { label: 'Generative AI', iconKey: 'genai' },
    { label: 'Linux', iconKey: 'linux' },
  ],
  projectRefs: [
    { label: 'GitHub / JAYPORWAL', url: 'https://github.com/JAYPORWAL' },
    { label: 'Kreato Storefront', url: 'https://kreato.co.in/its-jayporwal' },
    { label: '@its.jayporwal', url: 'https://www.instagram.com/its.jayporwal/' },
  ],
  note: 'Presented separately from corporate employment.',
};

export interface JourneyChapter {
  number: string;
  label: string;
  title: string;
  description: string;
  accent: string;
  tags?: string[];
}

export const journeyChapters: JourneyChapter[] = [
  {
    number: '01',
    label: '01 — ENGINEERING ROOTS',
    title: 'B.Tech. Electrical Engineering (2022–2026)',
    description:
      'Pursuing Electrical Engineering at AKTU University, building strong analytical problem-solving foundations and focusing deeply on Linux, cloud infrastructure, and modern software systems.',
    accent: '#CA8A04',
  },
  {
    number: '02',
    label: '02 — CLOUD & INFRASTRUCTURE',
    title: 'AWS, GCP & Linux Systems',
    description:
      'Hands-on with AWS (EC2, S3, IAM, Route 53, CloudFront, ACM) and GCP (Compute Engine, VPC, IAM, Cloud SQL), reverse proxies (Nginx/Apache), DNS, and process supervision (PM2).',
    accent: '#EAB308',
    tags: ['AWS', 'GCP', 'Linux', 'Nginx', 'Apache', 'DNS'],
  },
  {
    number: '03',
    label: '03 — AUTOMATION & CI/CD',
    title: 'Containers, Pipelines & IaC',
    description:
      'Containerizing applications with Docker, automating builds and deployments with GitHub Actions & Jenkins, and provisioning reproducible environments with Terraform.',
    accent: '#3F434D',
    tags: ['Docker', 'GitHub Actions', 'Terraform', 'Jenkins', 'Minikube'],
  },
  {
    number: '04',
    label: '04 — GENERATIVE & AGENTIC AI',
    title: 'LLMs & AI-Assisted Engineering',
    description:
      'Exploring prompt engineering, LLM-powered developer tooling, Agentic AI workflows, and practical automation that accelerates cloud and software delivery.',
    accent: '#D97706',
    tags: ['GenAI', 'Agentic AI', 'Prompt Eng', 'Python'],
  },
];

export interface CredlyBadge {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  badgeUrl: string;
  imageUrl: string;
}

/**
 * Real verified badges extracted directly from Jay's public Credly profile:
 * https://www.credly.com/users/jay-gupta.303cc597/badges/credly
 */
export const credlyBadges: CredlyBadge[] = [
  {
    id: 'aws-educate-storage',
    title: 'AWS Educate Getting Started with Storage',
    issuer: 'Amazon Web Services',
    issued: 'May 15, 2025',
    badgeUrl: 'https://www.credly.com/badges/f422f2ff-245c-4224-b53f-da408173ff4a',
    imageUrl: 'https://images.credly.com/images/3b1b42e6-dfc2-492b-90df-8058096cb93d/blob',
  },
  {
    id: 'aws-educate-compute',
    title: 'AWS Educate Getting Started with Compute',
    issuer: 'Amazon Web Services',
    issued: 'May 14, 2025',
    badgeUrl: 'https://www.credly.com/badges/8e0aad8c-ad3f-422d-999a-357a376cf669',
    imageUrl: 'https://images.credly.com/images/7b08cc0e-064b-407d-b70e-323509c3e474/blob',
  },
  {
    id: 'aws-educate-genai',
    title: 'AWS Educate Introduction to Generative AI',
    issuer: 'Amazon Web Services',
    issued: 'May 10, 2025',
    badgeUrl: 'https://www.credly.com/badges/eb354b94-43c7-4950-bbc3-dc95c8190ff1',
    imageUrl: 'https://images.credly.com/images/e50c657a-edd9-4c93-b1cf-2b6634b54abf/blob',
  },
];

export const certifications = [
  {
    number: '01',
    title: 'Google Cloud Digital Leader Learning Path',
    issuer: 'Google Cloud',
    accent: '#EAB308',
  },
  {
    number: '02',
    title: 'Google Cloud Associate Cloud Engineer Learning Path',
    issuer: 'Google Cloud',
    accent: '#CA8A04',
  },
  {
    number: '03',
    title: 'DevOps Internship Certificate',
    issuer: 'Elevate Lab',
    accent: '#3F434D',
  },
];
