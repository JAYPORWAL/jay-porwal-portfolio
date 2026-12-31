import { useEffect, useState } from 'react';
import { ArrowUpRight, Star, GitFork, ArrowRight } from 'lucide-react';
import {
  FALLBACK_PUBLIC_REPOS,
  FEATURED_REPO_NAMES,
  GITHUB_REPOS_API,
  HIDDEN_REPO_NAMES,
  REPO_VISUAL_THEMES,
  formatRepoName,
  formatUpdatedDate,
  type GitHubRepo,
} from '../../data/github';
import { siteConfig } from '../../data/siteConfig';
import { GithubIcon } from '../ui/SocialIcons';
import { TechIcon } from '../ui/TechIcon';

const ARCH_STEPS = [
  { label: 'DNS', sub: 'Route 53', icon: 'route53' },
  { label: 'CloudFront / S3', sub: 'Static & CDN', icon: 'cloudfront' },
  { label: 'AWS EC2', sub: 'Linux VM', icon: 'ec2' },
  { label: 'Nginx / Apache', sub: 'Reverse Proxy', icon: 'nginx' },
  { label: 'Node.js + PM2', sub: 'App Runtime', icon: 'nodedotjs' },
  { label: 'MongoDB / Redis', sub: 'DB & Cache', icon: 'mongodb' },
];

export function GitHubProjectsSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_PUBLIC_REPOS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(GITHUB_REPOS_API, { headers: { Accept: 'application/vnd.github+json' } })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setRepos(data as GitHubRepo[]);
          setIsLive(true);
        }
      })
      .catch(() => {
        // Silently keep verified snapshot fallback on rate limit
      });
    return () => {
      active = false;
    };
  }, []);

  const originals = repos.filter(
    (r) => !r.fork && !HIDDEN_REPO_NAMES.has(r.name.toLowerCase())
  );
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

  const iconForMotif: Record<string, string> = {
    terraform: 'terraform',
    cicd: 'githubactions',
    monitoring: 'linux',
    docker: 'docker',
    jenkins: 'jenkins',
    python: 'python',
  };

  return (
    <section id="projects" className="scroll-mt-20 border-b border-[#111317]/10 bg-[#F6F4EE] py-14 sm:py-16">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A5E00]">
              02 · Projects
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-[-0.025em] text-[#0B0D12] sm:text-4xl">
              Selected Engineering Repos
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px]">
            <span className="text-[#3F4452]">
              {isLive ? 'Live GitHub API' : 'GitHub Snapshot'}
            </span>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111317] px-4 py-1.5 font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#FACC15] hover:text-[#0B0D12]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              All Repos
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* 4 Curated Featured Repos — crisp 2x2 grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((repo) => {
            const theme = REPO_VISUAL_THEMES[repo.name.toLowerCase()];
            const iconKey = theme ? iconForMotif[theme.motif] ?? 'github' : 'github';
            const description =
              repo.description?.trim() ||
              theme?.summary ||
              'DevOps and cloud automation repository — view source on GitHub.';

            return (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[#111317]/10 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#FACC15] hover:shadow-[0_12px_28px_rgba(17,19,23,0.06)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <TechIcon iconKey={iconKey} className="h-8 w-8 shrink-0" />
                      <div>
                        <h3 className="font-display text-lg font-bold leading-snug text-[#0B0D12] group-hover:text-[#9A5E00]">
                          {formatRepoName(repo.name)}
                        </h3>
                        <p className="font-mono text-[11px] text-[#3F4452]">
                          {repo.language ?? 'Config / IaC'} · Updated {formatUpdatedDate(repo.updated_at)}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#3F4452] transition group-hover:text-[#9A5E00]" />
                  </div>

                  <p className="mt-4 text-[14px] leading-[1.6] text-[#242833]">
                    {description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#111317]/8 pt-3.5 font-mono text-[11px]">
                  <div className="flex flex-wrap gap-1.5">
                    {(theme?.tags ?? []).map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-[#F6F4EE] px-2.5 py-0.5 font-medium text-[#242833]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex shrink-0 items-center gap-3 text-[#3F4452]">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" /> {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Compact 1-Row Deployment Architecture Flow (replaces bloated fake terminal) */}
        <div className="mt-6 rounded-2xl border border-[#111317]/10 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A5E00]">
              Deployment Stack Used at InvisiaX
            </span>
            <span className="font-mono text-[11px] text-[#3F4452]">
              Production web hosting pattern
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 sm:justify-between">
            {ARCH_STEPS.map((step, i) => (
              <div key={step.label} className="flex items-center gap-2.5">
                <div className="flex items-center gap-2 rounded-xl border border-[#111317]/10 bg-[#FAF8F3] px-3 py-2">
                  <TechIcon iconKey={step.icon} className="h-5 w-5 shrink-0" />
                  <div className="leading-tight">
                    <p className="font-display text-[12.5px] font-bold text-[#0B0D12]">
                      {step.label}
                    </p>
                    <p className="font-mono text-[10px] text-[#3F4452]">{step.sub}</p>
                  </div>
                </div>
                {i < ARCH_STEPS.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 text-[#9A5E00] lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Compact Single-Line List for Remaining Original Repos */}
        {others.length > 0 && (
          <div className="mt-8">
            <p className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#3F4452]">
              Other Original Repositories
            </p>
            <div className="divide-y divide-[#111317]/10 border-y border-[#111317]/10 bg-white/70">
              {others.map((repo) => {
                const theme = REPO_VISUAL_THEMES[repo.name.toLowerCase()];
                return (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-[13.5px] transition hover:bg-white"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                      <span className="font-display font-bold text-[#0B0D12] group-hover:text-[#9A5E00]">
                        {repo.name}
                      </span>
                      <span className="text-[12.5px] text-[#3F4452]">
                        {repo.description?.trim() || theme?.summary || ''}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] text-[#3F4452]">
                      <span>{repo.language ?? '—'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 group-hover:text-[#9A5E00]" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
