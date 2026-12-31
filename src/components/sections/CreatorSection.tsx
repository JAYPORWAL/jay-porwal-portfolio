import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { creatorCategories, creatorThemes } from '../../data/creator';
import { TechIcon } from '../ui/TechIcon';
import { GithubIcon, InstagramIcon, LinkedinIcon } from '../ui/SocialIcons';

const THEME_LOGO_MAP: Record<string, string> = {
  'theme-01': 'githubactions',
  'theme-02': 'aws',
  'theme-03': 'genai',
  'theme-04': 'docker',
  'theme-05': 'linux',
  'theme-06': 'terraform',
};

export function CreatorSection() {
  const [activeCat, setActiveCat] = useState<'All' | 'DEVOPS' | 'CLOUD' | 'AI' | 'CAREER'>('All');

  const filtered = useMemo(
    () =>
      activeCat === 'All'
        ? creatorThemes
        : creatorThemes.filter((t) => t.category === activeCat),
    [activeCat]
  );

  return (
    <section id="creator" className="border-b border-[#111317]/10 bg-white">
      {/* Compact Creator Media Kit Hero */}
      <div className="mx-auto grid max-w-[1120px] items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-12 md:py-14">
        <div className="md:col-span-8">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A5E00]">
            {siteConfig.creator.brand} &nbsp;·&nbsp; {siteConfig.creator.subBrand}
          </p>
          <h1 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0B0D12]">
            Practical DevOps, Cloud &amp; AI content.
          </h1>
          <p className="mt-3 max-w-xl text-[15.5px] leading-[1.65] text-[#242833]">
            Short technical breakdowns, deployment tutorials, and fresher career roadmaps shared with{' '}
            <strong className="font-semibold text-[#0B0D12]">{siteConfig.creator.followersDisplay} developers</strong>{' '}
            on Instagram — alongside structured kits on Kreato.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B0D12] transition hover:bg-[#111317] hover:text-white"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              Follow {siteConfig.creator.handle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.links.kreato}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#111317]/15 bg-white px-4 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0B0D12] transition hover:border-[#111317]"
            >
              Kreato Store
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[12px] font-semibold text-[#3F4452] transition hover:text-[#0B0D12]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-[12px] font-semibold text-[#3F4452] transition hover:text-[#0B0D12]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          </div>
        </div>

        {/* Clean Clickable Instagram DP Card */}
        <div className="flex justify-start md:col-span-4 md:justify-end">
          <a
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Jay Porwal Instagram profile"
            className="group flex items-center gap-4 rounded-2xl border border-[#111317]/10 bg-[#FAF8F3] p-5 transition hover:-translate-y-0.5 hover:border-[#FACC15]"
          >
            <div className="shrink-0 rounded-full bg-gradient-to-tr from-[#FACC15] to-[#EAB308] p-[2.5px]">
              <img
                src={siteConfig.media.instagramPhotoUrl}
                alt="Jay Porwal Instagram DP"
                className="h-20 w-20 rounded-full border-2 border-white object-cover object-[50%_18%] transition-transform duration-300 group-hover:scale-105"
                loading="eager"
              />
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold text-[#3F4452]">
                {siteConfig.creator.handle}
              </p>
              <p className="font-display text-4xl font-bold leading-none text-[#0B0D12]">
                {siteConfig.creator.followersDisplay}
              </p>
              <p className="mt-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9A5E00]">
                Instagram Followers ↗
              </p>
            </div>
          </a>
        </div>
      </div>

      {/* Crisp Content Themes Section */}
      <div id="creator-themes" className="scroll-mt-20 border-t border-[#111317]/10 bg-[#F6F4EE] py-12 sm:py-14">
        <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A5E00]">
                01 · Content Themes
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B0D12] sm:text-3xl">
                What I Create About
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter content themes">
              {creatorCategories.map((cat) => {
                const active = activeCat === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveCat(cat)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] transition ${
                      active
                        ? 'bg-[#111317] text-[#FACC15]'
                        : 'border border-[#111317]/12 bg-white text-[#242833] hover:border-[#111317]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((theme) => (
              <a
                key={theme.id}
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[#111317]/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#FACC15]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <TechIcon
                        iconKey={THEME_LOGO_MAP[theme.id] ?? 'aws'}
                        className="h-6 w-6 shrink-0"
                      />
                      <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#9A5E00]">
                        {theme.category}
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#3F4452] transition group-hover:text-[#9A5E00]" />
                  </div>
                  <h3 className="mt-3 font-display text-[17px] font-bold leading-snug text-[#0B0D12] group-hover:text-[#9A5E00]">
                    {theme.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#242833]">
                    {theme.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
