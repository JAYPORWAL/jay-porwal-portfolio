import { ArrowDown, Download, Mail, Sparkles } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
}

export function HeroSection({ onNavigate, onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative border-b border-[#111317]/10 bg-[#F6F4EE] pt-24 pb-14 sm:pt-28 sm:pb-16"
    >
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 sm:px-8 md:grid-cols-12 md:gap-12">
        {/* LEFT — Straight-to-the-point Hiring Summary */}
        <div className="md:col-span-8">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#9A5E00]">
            DevOps · Cloud · Generative AI &nbsp;·&nbsp; B.Tech EE, AKTU University
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.5rem,6vw,4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0B0D12]">
            Jay Porwal
          </h1>

          <p className="mt-4 max-w-xl text-[16px] leading-[1.68] text-[#242833] sm:text-[17.5px]">
            Hands-on across <strong className="font-semibold text-[#0B0D12]">AWS, GCP, Docker, Terraform, Linux &amp; GitHub Actions</strong> — automating deployments, managing cloud infrastructure, and building practical Generative AI workflows.
          </p>

          {/* 3 Quiet Recruiter-First Facts — Single Line on Desktop */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#111317]/10 py-3.5 font-mono text-[12px] font-medium text-[#242833]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B0D12]">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              Open to DevOps &amp; Cloud Roles
            </span>
            <span className="hidden text-[#111317]/25 sm:inline">|</span>
            <span>Pilibhit, India · Remote / Relocation</span>
            <span className="hidden text-[#111317]/25 sm:inline">|</span>
            <button
              type="button"
              onClick={() => onNavigate('creator')}
              className="inline-flex items-center gap-1 font-semibold text-[#9A5E00] transition hover:text-[#0B0D12]"
            >
              <Sparkles className="h-3 w-3" />
              Creator Side ({siteConfig.creator.followersDisplay}) →
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B0D12] transition hover:bg-[#111317] hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Resume PDF
            </button>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#111317]/15 bg-white px-4 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0B0D12] transition hover:border-[#111317]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#111317]/15 bg-white px-4 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0B0D12] transition hover:border-[#111317]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-[#242833] transition hover:text-[#9A5E00]"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('experience')}
            className="mt-7 inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#3F4452] transition hover:text-[#0B0D12]"
          >
            <ArrowDown className="h-3.5 w-3.5" />
            Scroll for Experience, Projects &amp; Stack
          </button>
        </div>

        {/* RIGHT — Clean LinkedIn Portrait Card (zero orbiting clutter) */}
        <div className="flex justify-start md:col-span-4 md:justify-end">
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Jay Porwal LinkedIn profile"
            className="group block w-[220px] overflow-hidden rounded-3xl border border-[#111317]/10 bg-white p-2 shadow-[0_14px_34px_rgba(17,19,23,0.08)] transition hover:-translate-y-0.5 hover:border-[#FACC15] sm:w-[248px]"
          >
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl bg-[#EDE9DF]">
              <img
                src={siteConfig.media.linkedinPhotoUrl}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.fallbackUsed) {
                    img.dataset.fallbackUsed = '1';
                    img.src = siteConfig.media.instagramPhotoUrl;
                  }
                }}
                alt="Jay Porwal LinkedIn portrait"
                className="h-full w-full object-cover object-[50%_18%] transition-transform duration-300 group-hover:scale-105"
                loading="eager"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/85 to-transparent"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                  LinkedIn ↗
                </span>
                <span className="rounded-full bg-[#FACC15] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#0B0D12]">
                  AKTU &rsquo;26
                </span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
