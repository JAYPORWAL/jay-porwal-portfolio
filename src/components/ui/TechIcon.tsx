import type { CSSProperties } from 'react';
import {
  Server,
  HardDrive,
  ShieldCheck,
  Route,
  Zap,
  Lock,
  Cpu,
  Network,
  Database,
  Sparkles,
  Bot,
  MessageSquareCode,
  Wand2,
  Globe2,
} from 'lucide-react';

/**
 * Full-color official & brand-palette SVG marks stored locally in /public/images/tech/.
 * Renders true multi-tone logos (AWS orange smile + cloud, 4-color GCP, blue/yellow Python,
 * full-color Tux Linux, red Redis, emerald Nginx, multicolor Apache, etc.) — zero CDN flakiness.
 */
const COLOR_LOGO_FILES: Record<string, { file: string; alt: string; scale?: string }> = {
  aws: { file: 'aws.svg', alt: 'Amazon Web Services', scale: 'scale-110' },
  gcp: { file: 'gcp.svg', alt: 'Google Cloud Platform' },
  ec2: { file: 'ec2.svg', alt: 'AWS EC2' },
  s3: { file: 's3.svg', alt: 'AWS S3' },
  iam: { file: 'iam.svg', alt: 'AWS IAM' },
  route53: { file: 'route53.svg', alt: 'AWS Route 53' },
  cloudfront: { file: 'cloudfront.svg', alt: 'AWS CloudFront' },
  acm: { file: 'acm.svg', alt: 'AWS ACM' },
  'compute-engine': { file: 'compute-engine.svg', alt: 'GCP Compute Engine' },
  vpc: { file: 'vpc.svg', alt: 'GCP VPC' },
  'cloud-sql': { file: 'cloud-sql.svg', alt: 'GCP Cloud SQL' },
  'cloud-storage': { file: 'cloud-storage.svg', alt: 'GCP Cloud Storage' },
  docker: { file: 'docker.svg', alt: 'Docker' },
  dockerhub: { file: 'dockerhub.svg', alt: 'DockerHub' },
  git: { file: 'git.svg', alt: 'Git' },
  github: { file: 'github.svg', alt: 'GitHub' },
  githubactions: { file: 'githubactions.svg', alt: 'GitHub Actions' },
  terraform: { file: 'terraform.svg', alt: 'Terraform' },
  linux: { file: 'linux.svg', alt: 'Linux' },
  nginx: { file: 'nginx.svg', alt: 'Nginx' },
  apache: { file: 'apache.svg', alt: 'Apache' },
  pm2: { file: 'pm2.svg', alt: 'PM2' },
  kubernetes: { file: 'kubernetes.svg', alt: 'Kubernetes / Minikube' },
  jenkins: { file: 'jenkins.svg', alt: 'Jenkins' },
  python: { file: 'python.svg', alt: 'Python' },
  gnubash: { file: 'gnubash.svg', alt: 'Shell Scripting / Bash' },
  javascript: { file: 'javascript.svg', alt: 'JavaScript' },
  nodedotjs: { file: 'nodedotjs.svg', alt: 'Node.js' },
  express: { file: 'express.svg', alt: 'Express.js' },
  react: { file: 'react.svg', alt: 'React' },
  mongodb: { file: 'mongodb.svg', alt: 'MongoDB' },
  mysql: { file: 'mysql.svg', alt: 'MySQL' },
  postgresql: { file: 'postgresql.svg', alt: 'PostgreSQL' },
  pgadmin: { file: 'pgadmin.svg', alt: 'pgAdmin' },
  redis: { file: 'redis.svg', alt: 'Redis' },
  postman: { file: 'postman.svg', alt: 'Postman' },
  openai: { file: 'openai.svg', alt: 'ChatGPT / OpenAI' },
  anthropic: { file: 'anthropic.svg', alt: 'Claude / Anthropic' },
  genai: { file: 'genai.svg', alt: 'Generative AI' },
  'ai-agents': { file: 'ai-agents.svg', alt: 'Agentic AI' },
  'prompt-eng': { file: 'prompt-eng.svg', alt: 'Prompt Engineering' },
  'ai-dev': { file: 'ai-dev.svg', alt: 'AI-Assisted Development' },
  vite: { file: 'vite.svg', alt: 'Vite' },
  tailwindcss: { file: 'tailwindcss.svg', alt: 'Tailwind CSS' },
  html5: { file: 'html5.svg', alt: 'HTML5' },
  css3: { file: 'css3.svg', alt: 'CSS3' },
  typescript: { file: 'typescript.svg', alt: 'TypeScript' },
  yaml: { file: 'yaml.svg', alt: 'YAML' },
  vscode: { file: 'vscode.svg', alt: 'VS Code' },
};

interface TechIconProps {
  iconKey: string;
  className?: string;
  style?: CSSProperties;
}

export function TechIcon({ iconKey, className = 'h-7 w-7', style }: TechIconProps) {
  const logo = COLOR_LOGO_FILES[iconKey];
  if (logo) {
    return (
      <img
        src={`/images/tech/${logo.file}`}
        alt={logo.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`select-none object-contain ${logo.scale ?? ''} ${className}`}
        style={{
          filter:
            'drop-shadow(0 4px 7px rgba(17,19,23,0.16)) drop-shadow(0 10px 16px rgba(17,19,23,0.08))',
          ...style,
        }}
      />
    );
  }

  switch (iconKey) {
    case 'ec2':
      return <Server className={className} style={style} strokeWidth={1.7} />;
    case 's3':
      return <HardDrive className={className} style={style} strokeWidth={1.7} />;
    case 'iam':
      return <ShieldCheck className={className} style={style} strokeWidth={1.7} />;
    case 'route53':
      return <Route className={className} style={style} strokeWidth={1.7} />;
    case 'cloudfront':
      return <Zap className={className} style={style} strokeWidth={1.7} />;
    case 'acm':
      return <Lock className={className} style={style} strokeWidth={1.7} />;
    case 'compute-engine':
      return <Cpu className={className} style={style} strokeWidth={1.7} />;
    case 'vpc':
      return <Network className={className} style={style} strokeWidth={1.7} />;
    case 'cloud-sql':
      return <Database className={className} style={style} strokeWidth={1.7} />;
    case 'genai':
      return <Sparkles className={className} style={style} strokeWidth={1.7} />;
    case 'ai-agents':
      return <Bot className={className} style={style} strokeWidth={1.7} />;
    case 'prompt-eng':
      return <MessageSquareCode className={className} style={style} strokeWidth={1.7} />;
    case 'ai-dev':
      return <Wand2 className={className} style={style} strokeWidth={1.7} />;
    case 'world':
      return <Globe2 className={className} style={style} strokeWidth={1.7} />;
    default:
      return <Cpu className={className} style={style} strokeWidth={1.7} />;
  }
}
