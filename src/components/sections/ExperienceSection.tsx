import { ArrowUpRight, Sparkles } from 'lucide-react';
import { experiences } from '../../data/experience';
import { siteConfig } from '../../data/siteConfig';
import { Emblem3D } from '../ui/Icon3D';
import { TechIcon } from '../ui/TechIcon';

const COMPANY_LOGOS: Record<string, { src: string; bg: string; fit: string; pad: string }> = {
  mhtechin: { src: '/images/logos/mhtechin.png', bg: '#1C1C22', fit: 'object-contain', pad: 'p-1.5' },
  invisiax: { src: '/images/logos/invisiax.png', bg: '#060B18', fit: 'object-cover', pad: 'p-0' },
  'maghraut-technologies': { src: '/images/logos/maghraut.png', bg: '#FFFFFF', fit: 'object-contain scale-110', pad: 'p-0.5' },
};

function CompanyLogo({ id, name, accent }: { id: string; name: string; accent: string }) {
  const logo = COMPANY_LOGOS[id];
  if (logo) {
    return (
      <div
        className={`h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#111317]/10 ${logo.pad}`}
        style={{ backgroundColor: logo.bg }}
      >
        <img src={logo.src} alt={`${name} logo`} className={`h-full w-full ${logo.fit}`} loading="eager" />
      </div>
    );
  }
  return <Emblem3D initials="EL" accent={accent} size="sm" />;
}

interface ExperienceSectionProps {
  onOpenCreator?: () => void;
}

export function ExperienceSection({ onOpenCreator }: ExperienceSectionProps) {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-[#111317]/10 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A5E00]">
              01 · Experience
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-[-0.025em] text-[#0B0D12] sm:text-4xl">
              Work &amp; Internship History
            </h2>
          </div>
          <span className="font-mono text-[11.5px] font-medium text-[#3F4452]">
            {experiences.length} roles · Most recent first
          </span>
        </div>

        {/* All 4 roles stacked vertically — zero hidden tabs to click through */}
        <div className="divide-y divide-[#111317]/10 border-y border-[#111317]/10">
          {experiences.map((item) => (
            <article key={item.id} className="py-7 sm:py-8">
              <div className="grid gap-4 md:grid-cols-12 md:gap-8">
                {/* Left Column — Company & Dates */}
                <div className="flex items-start gap-3.5 md:col-span-4">
                  <CompanyLogo id={item.id} name={item.company} accent={item.accent} />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-snug text-[#0B0D12]">
                      {item.company}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11.5px] font-medium text-[#3F4452]">
                      {item.duration}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#9A5E00]">
                      {item.employmentType}
                    </p>
                  </div>
                </div>

                {/* Right Column — Role, Action Bullets, Stack & Repos */}
                <div className="md:col-span-8">
                  <h4 className="font-display text-[17px] font-bold text-[#0B0D12]">
                    {item.role}
                  </h4>

                  <ul className="mt-3 space-y-2 text-[14.5px] leading-[1.62] text-[#242833]">
                    {item.points.map((pt, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CA8A04]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {item.techItems.map((tech) => (
                      <span
                        key={tech.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#111317]/10 bg-[#F6F4EE] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0B0D12]"
                      >
                        <TechIcon iconKey={tech.iconKey} className="h-3.5 w-3.5" />
                        {tech.label}
                      </span>
                    ))}
                  </div>

                  {item.projectRefs && item.projectRefs.length > 0 && (
                    <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[11.5px]">
                      {item.projectRefs.map((ref) => (
                        <a
                          key={ref.url}
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#9A5E00] underline-offset-4 hover:text-[#0B0D12] hover:underline"
                        >
                          {ref.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean pointer to separate Creator Space */}
        {onOpenCreator && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FAF8F3] px-5 py-3.5 text-[13.5px] text-[#242833]">
            <span>
              Looking for my independent creator work (Build With Jay · {siteConfig.creator.handle} · {siteConfig.creator.followersDisplay}) &amp; Kreato kits?
            </span>
            <button
              type="button"
              onClick={onOpenCreator}
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#9A5E00] hover:text-[#0B0D12]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Open Creator Space →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
