export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
  topics?: string[];
}

export const FEATURED_REPO_NAMES = [
  'terraform-docker-infra-setup',
  'nodejs-ci-cd-demo-app',
  'system-monitoring-netdata-docker',
  'ci-cd-pipeline-docker',
] as const;

export const HIDDEN_REPO_NAMES = new Set([
  'java-hello-world-app',
  'sample-project',
]);

/**
 * Curated engineering summaries for repos whose GitHub description is blank
 * (strictly reflects repo names/stack — zero fabricated metrics or claims).
 */
export const REPO_VISUAL_THEMES: Record<
  string,
  {
    accent: string;
    tags: string[];
    summary: string;
    motif: 'cicd' | 'terraform' | 'monitoring' | 'docker' | 'python' | 'jenkins' | 'default';
  }
> = {
  'terraform-docker-infra-setup': {
    accent: '#844FBA',
    tags: ['Terraform', 'HCL', 'Docker'],
    summary: 'Infrastructure as Code setup provisioning Docker container environments declaratively with Terraform (HCL).',
    motif: 'terraform',
  },
  'nodejs-ci-cd-demo-app': {
    accent: '#CA8A04',
    tags: ['Node.js', 'CI/CD', 'GitHub Actions'],
    summary: 'Sample Node.js web service wired with automated CI/CD build and deployment workflows.',
    motif: 'cicd',
  },
  'system-monitoring-netdata-docker': {
    accent: '#059669',
    tags: ['Netdata', 'Docker', 'Monitoring'],
    summary: 'Containerized real-time Linux host and resource monitoring stack using Netdata via Docker.',
    motif: 'monitoring',
  },
  'ci-cd-pipeline-docker': {
    accent: '#2496ED',
    tags: ['Docker', 'CI/CD', 'JavaScript'],
    summary: 'Containerized application pipeline automating Docker builds and release steps from source commits.',
    motif: 'docker',
  },
  'jenkins-ci-cd-pipeline': {
    accent: '#D24939',
    tags: ['Jenkins', 'Dockerfile', 'Pipeline'],
    summary: 'Jenkins-based CI/CD pipeline configuration paired with container build steps.',
    motif: 'jenkins',
  },
  'minikube-k8s-deployment': {
    accent: '#326CE5',
    tags: ['Kubernetes', 'Minikube'],
    summary: 'Local Kubernetes deployment manifests and testing workflow run on Minikube.',
    motif: 'docker',
  },
  'realreview-project': {
    accent: '#3776AB',
    tags: ['Python'],
    summary: 'Python-based project repository focused on review analysis and application logic.',
    motif: 'python',
  },
  'static-website-github-pages': {
    accent: '#111317',
    tags: ['HTML', 'GitHub Pages'],
    summary: 'Static website deployment automated via GitHub Pages.',
    motif: 'default',
  },
};

export const GITHUB_REPOS_API =
  'https://api.github.com/users/JAYPORWAL/repos?sort=updated&per_page=100';

/**
 * Snapshot of actual public GitHub metadata captured for graceful rate-limit fallback only.
 * The app ALWAYS fetches live data from the official GitHub REST API first.
 */
export const FALLBACK_PUBLIC_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: 'terraform-docker-infra-setup',
    description: null,
    html_url: 'https://github.com/JAYPORWAL/terraform-docker-infra-setup',
    homepage: null,
    language: 'HCL',
    stargazers_count: 1,
    forks_count: 0,
    fork: false,
    updated_at: '2026-08-29T07:01:49Z',
  },
  {
    id: 2,
    name: 'nodejs-ci-cd-demo-app',
    description: null,
    html_url: 'https://github.com/JAYPORWAL/nodejs-ci-cd-demo-app',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    fork: false,
    updated_at: '2025-07-03T10:44:40Z',
  },
  {
    id: 3,
    name: 'jenkins-ci-cd-pipeline',
    description: null,
    html_url: 'https://github.com/JAYPORWAL/jenkins-ci-cd-pipeline',
    homepage: null,
    language: 'Dockerfile',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2025-07-03T10:44:14Z',
  },
  {
    id: 4,
    name: 'minikube-k8s-deployment',
    description: null,
    html_url: 'https://github.com/JAYPORWAL/minikube-k8s-deployment',
    homepage: null,
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2025-07-03T10:43:12Z',
  },
  {
    id: 5,
    name: 'static-website-github-pages',
    description: '“Hosting a static website using GitHub Pages for DevOps internship.”',
    html_url: 'https://github.com/JAYPORWAL/static-website-github-pages',
    homepage: null,
    language: 'HTML',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2025-07-03T10:42:30Z',
  },
  {
    id: 6,
    name: 'system-monitoring-netdata-docker',
    description: 'Task 7: Monitor System Resources using Netdata via Docker.',
    html_url: 'https://github.com/JAYPORWAL/system-monitoring-netdata-docker',
    homepage: null,
    language: null,
    stargazers_count: 1,
    forks_count: 0,
    fork: false,
    updated_at: '2025-07-03T10:41:52Z',
  },
  {
    id: 7,
    name: 'java-hello-world-app',
    description: null,
    html_url: 'https://github.com/JAYPORWAL/java-hello-world-app',
    homepage: null,
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2025-07-03T10:41:19Z',
  },
  {
    id: 8,
    name: 'ci-cd-pipeline-docker',
    description: null,
    html_url: 'https://github.com/JAYPORWAL/ci-cd-pipeline-docker',
    homepage: null,
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 1,
    fork: false,
    updated_at: '2025-07-03T10:40:34Z',
  },
  {
    id: 9,
    name: 'realreview-project',
    description: null,
    html_url: 'https://github.com/JAYPORWAL/realreview-project',
    homepage: null,
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: '2025-05-16T11:09:03Z',
  },
  {
    id: 10,
    name: 'Sample-project',
    description: null,
    html_url: 'https://github.com/JAYPORWAL/Sample-project',
    homepage: null,
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: true,
    updated_at: '2026-05-25T10:48:43Z',
  },
];

export function formatRepoName(name: string): string {
  return name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatUpdatedDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Recently';
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function sortRepos(repos: GitHubRepo[]): {
  featured: GitHubRepo[];
  others: GitHubRepo[];
  forks: GitHubRepo[];
} {
  const originals = repos.filter((r) => !r.fork);
  const forks = repos.filter((r) => r.fork);

  const featuredOrder = new Map<string, number>(
    FEATURED_REPO_NAMES.map((name, idx) => [name.toLowerCase(), idx])
  );

  const featured = originals
    .filter((r) => featuredOrder.has(r.name.toLowerCase()))
    .sort(
      (a, b) =>
        (featuredOrder.get(a.name.toLowerCase()) ?? 99) -
        (featuredOrder.get(b.name.toLowerCase()) ?? 99)
    );

  const others = originals
    .filter((r) => !featuredOrder.has(r.name.toLowerCase()))
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());

  return { featured, others, forks };
}
