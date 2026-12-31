import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { kreatoResources, type KreatoResource } from '../../data/resources';
import { siteConfig } from '../../data/siteConfig';
import { TechIcon } from '../ui/TechIcon';

const FILTER_TABS: Array<'All' | KreatoResource['category']> = [
  'All',
  'Kit & Bundle',
  'Projects',
  'Tools & Labs',
  'Career',
  'Free Map',
];

const RESOURCE_LOGOS: Record<string, string> = {
  'job-ready-kit': 'githubactions',
  'zero-to-hero': 'docker',
  'interview-ready': 'python',
  'complete-bundle': 'aws',
  '10-projects': 'terraform',
  'linux-apache': 'linux',
  'project-to-job': 'git',
  'skill-test-book': 'gnubash',
  'aws-starter': 'ec2',
  'jenkins-workflows': 'jenkins',
  'docker-handbook': 'dockerhub',
  'free-learning-map': 'gcp',
};

export function KreatoResourcesSection() {
  const [activeTab, setActiveTab] = useState<'All' | KreatoResource['category']>('All');

  const filtered = useMemo(
    () =>
      activeTab === 'All'
        ? kreatoResources
        : kreatoResources.filter((r) => r.category === activeTab),
    [activeTab]
  );

  return (
    <section id="resources" className="scroll-mt-20 border-b border-[#111317]/10 bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A5E00]">
              02 · Digital Resources
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B0D12] sm:text-3xl">
              Kreato Learning Kits ({kreatoResources.length})
            </h2>
          </div>

          <a
            href={siteConfig.links.kreato}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111317] px-4 py-2 font-mono text-[11.5px] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#FACC15] hover:text-[#0B0D12]"
          >
            Open Kreato Store
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Clean Filter Pills */}
        <div className="mb-6 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter digital resources">
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition ${
                  active
                    ? 'bg-[#FACC15] text-[#0B0D12]'
                    : 'border border-[#111317]/12 bg-[#FAF8F3] text-[#242833] hover:border-[#111317]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Fast-Scanning 3-Column Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const isFree = item.category === 'Free Map';
            return (
              <a
                key={item.id}
                href={siteConfig.links.kreato}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[#111317]/10 bg-[#FAF8F3] p-5 transition hover:-translate-y-0.5 hover:border-[#FACC15] hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <TechIcon
                        iconKey={RESOURCE_LOGOS[item.id] ?? 'docker'}
                        className="h-6 w-6 shrink-0"
                      />
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] ${
                          isFree
                            ? 'bg-[#ECFDF5] text-[#14532D]'
                            : 'bg-white text-[#9A5E00]'
                        }`}
                      >
                        {item.format}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#3F4452] transition group-hover:text-[#9A5E00]" />
                  </div>

                  <h3 className="mt-3 font-display text-[16px] font-bold leading-snug text-[#0B0D12] group-hover:text-[#9A5E00]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.58] text-[#242833]">
                    {item.summary}
                  </p>
                </div>

                <span className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#3F4452] group-hover:text-[#0B0D12]">
                  View live on Kreato →
                </span>
              </a>
            );
          })}
        </div>

        <p className="mt-5 font-mono text-[11px] text-[#3F4452]">
          Live pricing and downloads are always hosted directly on{' '}
          <a href={siteConfig.links.kreato} target="_blank" rel="noreferrer" className="font-semibold text-[#9A5E00] underline">
            kreato.co.in/its-jayporwal
          </a>.
        </p>
      </div>
    </section>
  );
}
