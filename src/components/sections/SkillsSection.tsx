import { Award, ArrowUpRight } from 'lucide-react';
import { certifications, credlyBadges } from '../../data/experience';
import { siteConfig } from '../../data/siteConfig';
import { TechIcon } from '../ui/TechIcon';

const CORE_STACK: Array<{
  group: string;
  items: Array<{ name: string; iconKey: string }>;
}> = [
  {
    group: 'Cloud Platforms',
    items: [
      { name: 'AWS (EC2, S3, IAM, Route 53, CloudFront, ACM)', iconKey: 'aws' },
      { name: 'Google Cloud (Compute, VPC, IAM, Cloud SQL)', iconKey: 'gcp' },
    ],
  },
  {
    group: 'DevOps & Infra',
    items: [
      { name: 'Docker', iconKey: 'docker' },
      { name: 'Terraform', iconKey: 'terraform' },
      { name: 'GitHub Actions', iconKey: 'githubactions' },
      { name: 'Jenkins', iconKey: 'jenkins' },
      { name: 'Minikube / K8s', iconKey: 'kubernetes' },
      { name: 'Linux', iconKey: 'linux' },
      { name: 'Nginx', iconKey: 'nginx' },
      { name: 'Apache', iconKey: 'apache' },
      { name: 'PM2', iconKey: 'pm2' },
      { name: 'Git & GitHub', iconKey: 'git' },
    ],
  },
  {
    group: 'Code & Data',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Shell / Bash', iconKey: 'gnubash' },
      { name: 'Node.js', iconKey: 'nodedotjs' },
      { name: 'React', iconKey: 'react' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MongoDB', iconKey: 'mongodb' },
      { name: 'Redis', iconKey: 'redis' },
    ],
  },
  {
    group: 'AI Engineering',
    items: [
      { name: 'Generative AI / LLMs', iconKey: 'genai' },
      { name: 'Agentic AI Workflows', iconKey: 'ai-agents' },
      { name: 'Prompt Engineering', iconKey: 'prompt-eng' },
    ],
  },
];

const CERT_LOGOS = ['gcp', 'gcp', 'docker'];

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-[#111317]/10 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="mb-8">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A5E00]">
            03 · Core Stack &amp; Certifications
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-[-0.025em] text-[#0B0D12] sm:text-4xl">
            Tools I Actually Ship With
          </h2>
        </div>

        {/* Clean 4-Row Grouped Matrix — Scannable in 5 seconds */}
        <div className="divide-y divide-[#111317]/10 border-y border-[#111317]/10">
          {CORE_STACK.map((row) => (
            <div key={row.group} className="grid gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6">
              <div className="font-mono text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#3F4452] sm:col-span-3">
                {row.group}
              </div>
              <div className="flex flex-wrap gap-2 sm:col-span-9">
                {row.items.map((item) => (
                  <span
                    key={item.name}
                    className="inline-flex items-center gap-2 rounded-full border border-[#111317]/10 bg-[#FAF8F3] px-3 py-1.5 font-mono text-[12px] font-medium text-[#0B0D12]"
                  >
                    <TechIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0" />
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Real Verified Credly Badges — Each links strictly to its own Credly badge URL */}
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#9A5E00]">
              <Award className="h-3.5 w-3.5" />
              Verified Credly Badges ({credlyBadges.length})
            </p>
            <a
              href={siteConfig.links.credly}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#111317]/15 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#0B0D12] transition hover:border-[#FACC15] hover:bg-[#FACC15]"
            >
              View Credly Profile
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-3">
            {credlyBadges.map((badge) => (
              <a
                key={badge.id}
                href={badge.badgeUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3.5 rounded-2xl border border-[#111317]/10 bg-[#FAF8F3] p-4 transition hover:-translate-y-0.5 hover:border-[#FACC15] hover:bg-white hover:shadow-[0_10px_24px_rgba(17,19,23,0.06)]"
              >
                <img
                  src={badge.imageUrl}
                  alt={badge.title}
                  className="h-16 w-16 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.fallbackUsed) {
                      img.dataset.fallbackUsed = '1';
                      img.src = '/images/tech/aws.svg';
                    }
                  }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-1">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#9A5E00]">
                      {badge.issuer}
                    </p>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#3F4452] transition group-hover:text-[#9A5E00]" />
                  </div>
                  <p className="mt-0.5 text-[13px] font-bold leading-snug text-[#0B0D12] group-hover:text-[#9A5E00]">
                    {badge.title}
                  </p>
                  <p className="mt-1 font-mono text-[10.5px] text-[#3F4452]">
                    Issued {badge.issued} · Verify ↗
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Non-Credly Learning Paths & Internship Certificate (static, no Credly link) */}
        <div className="mt-7">
          <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#3F4452]">
            Other Learning Paths &amp; Certificates
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {certifications.map((cert, idx) => (
              <div
                key={cert.number}
                className="flex items-center gap-3 rounded-xl border border-[#111317]/10 bg-white p-3.5"
              >
                <TechIcon iconKey={CERT_LOGOS[idx] ?? 'gcp'} className="h-7 w-7 shrink-0" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#3F4452]">
                    {cert.issuer}
                  </p>
                  <p className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[#0B0D12]">
                    {cert.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
