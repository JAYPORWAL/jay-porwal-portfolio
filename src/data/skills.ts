export type SkillCategory = 'Cloud' | 'DevOps' | 'Programming' | 'Databases' | 'AI';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  iconKey: string;
  accent: string;
  note: string;
}

export const CATEGORY_META: Record<
  SkillCategory,
  { color: string; short: string; label: string }
> = {
  Cloud: { color: '#B47400', short: 'Cloud', label: 'Cloud Platforms & Services' },
  DevOps: { color: '#111317', short: 'DevOps', label: 'DevOps & Infrastructure' },
  Programming: { color: '#A16207', short: 'Programming', label: 'Programming & Web' },
  Databases: { color: '#525660', short: 'Databases', label: 'Databases & API Tools' },
  AI: { color: '#9A5E00', short: 'AI', label: 'Generative & Agentic AI' },
};

export const SKILL_CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Cloud',
  'DevOps',
  'Programming',
  'Databases',
  'AI',
];

/**
 * Every technology uses its REAL official brand color so all 42 3D keycap badges
 * pop authentically and are immediately recognizable.
 */
export const skills: SkillItem[] = [
  // Cloud (12)
  { id: 'aws', name: 'AWS', category: 'Cloud', iconKey: 'aws', accent: '#FF9900', note: 'Core cloud compute, storage, IAM, DNS & edge delivery.' },
  { id: 'gcp', name: 'Google Cloud', category: 'Cloud', iconKey: 'gcp', accent: '#4285F4', note: 'Compute Engine, VPC, IAM, Cloud Storage & Cloud SQL.' },
  { id: 'ec2', name: 'EC2', category: 'Cloud', iconKey: 'ec2', accent: '#FF9900', note: 'Linux server setups, reverse proxies & app deployments.' },
  { id: 's3', name: 'S3', category: 'Cloud', iconKey: 's3', accent: '#569A31', note: 'Object storage & CloudFront static origins.' },
  { id: 'iam', name: 'IAM', category: 'Cloud', iconKey: 'iam', accent: '#DD344C', note: 'Users, roles, policies & access discipline.' },
  { id: 'route53', name: 'Route 53', category: 'Cloud', iconKey: 'route53', accent: '#8C4FFF', note: 'Domain DNS records & routing setup.' },
  { id: 'cloudfront', name: 'CloudFront', category: 'Cloud', iconKey: 'cloudfront', accent: '#8C4FFF', note: 'CDN caching, HTTPS delivery & edge routing.' },
  { id: 'acm', name: 'ACM', category: 'Cloud', iconKey: 'acm', accent: '#DD344C', note: 'SSL/TLS certificates for secure domains.' },
  { id: 'compute-engine', name: 'Compute Engine', category: 'Cloud', iconKey: 'compute-engine', accent: '#4285F4', note: 'Virtual machine instances on GCP.' },
  { id: 'vpc', name: 'VPC', category: 'Cloud', iconKey: 'vpc', accent: '#38BDF8', note: 'Subnets, firewalls, security groups & isolation.' },
  { id: 'cloud-sql', name: 'Cloud SQL', category: 'Cloud', iconKey: 'cloud-sql', accent: '#4285F4', note: 'Managed relational database service on GCP.' },
  { id: 'cloud-storage', name: 'Cloud Storage', category: 'Cloud', iconKey: 'cloud-storage', accent: '#34A853', note: 'GCP object storage for app assets & backups.' },

  // DevOps (12)
  { id: 'docker', name: 'Docker', category: 'DevOps', iconKey: 'docker', accent: '#2496ED', note: 'Containerizing apps & DockerHub publishing.' },
  { id: 'git', name: 'Git', category: 'DevOps', iconKey: 'git', accent: '#F05032', note: 'Source control, branching & collaborative history.' },
  { id: 'github', name: 'GitHub', category: 'DevOps', iconKey: 'github', accent: '#181717', note: 'Public repos, pull requests & project hosting.' },
  { id: 'github-actions', name: 'GitHub Actions', category: 'DevOps', iconKey: 'githubactions', accent: '#2088FF', note: 'CI/CD workflows triggered straight from git.' },
  { id: 'terraform', name: 'Terraform', category: 'DevOps', iconKey: 'terraform', accent: '#844FBA', note: 'Modular IaC for AWS EC2 & IAM provisioning.' },
  { id: 'linux', name: 'Linux', category: 'DevOps', iconKey: 'linux', accent: '#FCC624', note: 'CLI administration, SSH, logs & system services.' },
  { id: 'nginx', name: 'Nginx', category: 'DevOps', iconKey: 'nginx', accent: '#009639', note: 'Reverse proxy & static serving configurations.' },
  { id: 'apache', name: 'Apache', category: 'DevOps', iconKey: 'apache', accent: '#D22128', note: 'Virtual hosts & server proxy routing.' },
  { id: 'pm2', name: 'PM2', category: 'DevOps', iconKey: 'pm2', accent: '#A855F7', note: 'Node.js process supervision & auto-restarts.' },
  { id: 'minikube', name: 'Minikube', category: 'DevOps', iconKey: 'kubernetes', accent: '#326CE5', note: 'Local Kubernetes clusters for containerized testing.' },
  { id: 'dockerhub', name: 'DockerHub', category: 'DevOps', iconKey: 'dockerhub', accent: '#1D63ED', note: 'Automated container image publishing & registries.' },
  { id: 'dns', name: 'DNS', category: 'DevOps', iconKey: 'route53', accent: '#E07A47', note: 'Domain routing, records & reverse-proxy troubleshooting.' },

  // Programming (6)
  { id: 'python', name: 'Python', category: 'Programming', iconKey: 'python', accent: '#3776AB', note: 'Scripting, AI experiments & backend automation.' },
  { id: 'javascript', name: 'JavaScript', category: 'Programming', iconKey: 'javascript', accent: '#F7DF1E', note: 'Frontend interactivity & Node.js runtime code.' },
  { id: 'nodejs', name: 'Node.js', category: 'Programming', iconKey: 'nodedotjs', accent: '#5FA04E', note: 'Backend APIs & server-side JavaScript services.' },
  { id: 'express', name: 'Express.js', category: 'Programming', iconKey: 'express', accent: '#111317', note: 'REST routes, middleware & backend architecture.' },
  { id: 'react', name: 'React', category: 'Programming', iconKey: 'react', accent: '#61DAFB', note: 'Component-driven interfaces & interactive apps.' },
  { id: 'shell', name: 'Shell Scripting', category: 'Programming', iconKey: 'gnubash', accent: '#4EAA25', note: 'Bash scripts to automate repeatable CLI steps.' },

  // Databases & Tools (6)
  { id: 'mongodb', name: 'MongoDB', category: 'Databases', iconKey: 'mongodb', accent: '#47A248', note: 'Document database used across Node.js apps.' },
  { id: 'mysql', name: 'MySQL', category: 'Databases', iconKey: 'mysql', accent: '#4479A1', note: 'Relational tables, SQL queries & schemas.' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Databases', iconKey: 'postgresql', accent: '#4169E1', note: 'Open-source relational persistence & pgAdmin.' },
  { id: 'redis', name: 'Redis', category: 'Databases', iconKey: 'redis', accent: '#FF4438', note: 'Fast in-memory cache & key-value store.' },
  { id: 'postman', name: 'Postman', category: 'Databases', iconKey: 'postman', accent: '#FF6C37', note: 'API testing & backend endpoint validation.' },
  { id: 'pgadmin', name: 'pgAdmin', category: 'Databases', iconKey: 'pgadmin', accent: '#336791', note: 'PostgreSQL administration & query inspection.' },

  // AI (6)
  { id: 'genai', name: 'Generative AI', category: 'AI', iconKey: 'genai', accent: '#A855F7', note: 'LLM-based applications & workflow automation.' },
  { id: 'agentic-ai', name: 'Agentic AI', category: 'AI', iconKey: 'ai-agents', accent: '#06B6D4', note: 'Multi-step tool use & automation concepts.' },
  { id: 'prompt-eng', name: 'Prompt Engineering', category: 'AI', iconKey: 'prompt-eng', accent: '#EC4899', note: 'Structured context & reliable instruction framing.' },
  { id: 'chatgpt', name: 'ChatGPT', category: 'AI', iconKey: 'openai', accent: '#10A37F', note: 'Prototyping, debugging & technical exploration.' },
  { id: 'claude', name: 'Claude', category: 'AI', iconKey: 'anthropic', accent: '#D97757', note: 'Code reasoning, architecture notes & deep review.' },
  { id: 'ai-dev', name: 'AI-Assisted Dev', category: 'AI', iconKey: 'ai-dev', accent: '#F59E0B', note: 'Speeding up delivery with human verification.' },
];
