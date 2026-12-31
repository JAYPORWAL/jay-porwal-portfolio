import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { Award, GraduationCap, Cloud, MapPin, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import { journeyChapters, certifications } from '../../data/experience';
import { siteConfig } from '../../data/siteConfig';
import { MaskReveal } from '../ui/MotionPrimitives';
import { Icon3D } from '../ui/Icon3D';
import { TechIcon } from '../ui/TechIcon';
import { WaveDivider } from '../ui/WaveDivider';
import { ProceduralLoopBg } from '../ui/MotionShowcase';

const IDENTITY_HIGHLIGHTS = [
  {
    num: '01',
    label: 'Education',
    value: 'B.Tech. EE · AKTU University (2022–2026)',
    accent: '#CA8A04',
    icon: GraduationCap,
  },
  {
    num: '02',
    label: 'Professional Focus',
    value: 'DevOps & Cloud Engineering',
    accent: '#111317',
    iconKey: 'aws',
    icon: Cloud,
  },
  {
    num: '03',
    label: 'Core Stack',
    value: 'AWS · GCP · Docker · Terraform · GenAI',
    accent: '#CA8A04',
    iconKey: 'docker',
    icon: Cloud,
  },
  {
    num: '04',
    label: 'Location & Status',
    value: 'Pilibhit, India · Open to Roles',
    accent: '#111317',
    icon: MapPin,
  },
];

const CHAPTER_ICONS: string[][] = [
  ['linux', 'python'],
  ['aws', 'gcp', 'nginx'],
  ['docker', 'githubactions', 'terraform'],
  ['genai', 'ai-agents'],
];

const CERT_LOGOS = ['gcp', 'gcp', 'aws', 'docker'];

export function AboutSection() {
  const shouldReduce = useReducedMotion();
  const journeyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start end', 'end start'],
  });
  const waveShiftX = useTransform(scrollYProgress, [0, 1], [-12, 12]);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFFFFF] text-[#F4F4F0]"
    >
      <WaveDivider bottomColor="#FFFFFF" accent="#EAB308" className="bg-[#F6F4EE]" />
      <ProceduralLoopBg strokeColor="#EAB308" />

      {/* Top Wavy Identity Highlights Row */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-6 pt-14 sm:px-8 lg:px-12">
        <div className="relative py-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 110"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-24 w-full -translate-y-1/2 opacity-80 lg:block"
          >
            <defs>
              <linearGradient id="about-id-wave" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#FACC15" stopOpacity="0" />
                <stop offset="25%" stopColor="#FACC15" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="75%" stopColor="#FACC15" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
              </linearGradient>
            </defs>
            <motion.path
              d="M-20,58 C240,12 520,104 720,55 C940,8 1220,100 1460,52"
              stroke="url(#about-id-wave)"
              strokeWidth="2"
              animate={
                shouldReduce
                  ? undefined
                  : {
                      d: [
                        'M-20,58 C240,12 520,104 720,55 C940,8 1220,100 1460,52',
                        'M-20,46 C260,100 520,14 720,58 C940,102 1220,18 1460,60',
                        'M-20,58 C240,12 520,104 720,55 C940,8 1220,100 1460,52',
                      ],
                    }
              }
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>

          <div className="relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {IDENTITY_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              const waveY = idx % 2 === 0 ? -8 : 10;
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0 }}
                  transition={{ duration: 0.38, delay: idx * 0.06 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  style={{ ['--wave-y' as string]: `${waveY}px` }}
                  className="liquid-glass group rounded-[22px] p-5 transition-shadow hover:border-[#FACC15]/55 hover:shadow-[0_16px_38px_rgba(250,204,21,0.12)] sm:rounded-[24px] sm:p-6 lg:translate-y-[var(--wave-y)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[12.5px] font-bold uppercase tracking-[0.16em] text-[#9A5E00]">
                      {item.num} — {item.label}
                    </span>
                    {item.iconKey ? (
                      <Icon3D iconKey={item.iconKey} accent={item.accent} size="sm" />
                    ) : (
                      <Icon3D accent={item.accent} size="sm">
                        <Icon className="h-4 w-4 text-[#9A5E00]" />
                      </Icon3D>
                    )}
                  </div>
                  <p className="mt-4 font-display text-base font-bold leading-snug text-[#0B0D12]">
                    {item.value}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Editorial Spread */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-10 flex items-center gap-4 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-[#3F4452]">
          <span className="font-bold text-[#9A5E00]">01</span>
          <span className="h-px w-10 bg-[#FACC15]/70" data-rule-draw />
          <span>ABOUT / MY JOURNEY</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <MaskReveal>
              <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.03em] text-[#0B0D12] sm:text-5xl lg:text-6xl">
                Curiosity Made Me an Engineer.{' '}
                <span className="font-serif italic font-normal text-[#9A5E00]">
                  Building
                </span>{' '}
                Made Me a Developer.
              </h2>
            </MaskReveal>

            <blockquote className="mt-10 border-l-4 border-[#FACC15] pl-5 font-serif text-2xl italic leading-snug text-[#0B0D12] sm:text-[28px]">
              &ldquo;{siteConfig.tagline}&rdquo;
            </blockquote>
          </div>

          <div className="space-y-5 text-[15.5px] leading-[1.82] text-[#242833] lg:col-span-6 lg:pt-2">
            <p>
              I&apos;m <strong className="font-semibold text-[#0B0D12]">Jay Porwal</strong> — an
              Electrical Engineering student at{' '}
              <strong className="font-medium text-[#0B0D12]">AKTU University</strong>{' '}
              (2022–2026), focused on Cloud Infrastructure, DevOps Engineering, and
              Generative AI systems.
            </p>
            <p>
              My approach to engineering is practical and hands-on: configuring Linux
              servers, designing cloud environments on AWS and GCP, containerizing apps
              with Docker, automating CI/CD pipelines, and exploring Agentic AI workflows
              that speed up real software delivery.
            </p>
            <p>
              This section stays strictly focused on who I am, my academic foundation,
              and how I approach systems. For my complete career history, startup
              contributions, and internships, head over to the dedicated{' '}
              <strong className="font-semibold text-[#0B0D12]">Experience</strong> section.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-4 py-2 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B0D12] transition hover:bg-[#111317] hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                github.com/JAYPORWAL
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#111317]/20 px-4 py-2 font-mono text-[12px] uppercase tracking-[0.08em] text-[#0B0D12] transition hover:border-[#FACC15] hover:text-[#9A5E00]"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Chapter Flowing Wavy Journey Ribbon */}
      <div ref={journeyRef} className="relative z-10 overflow-hidden py-10 sm:py-16">
        {/* Glowing animated wave threading behind all 5 chapters */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 240"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-56 w-full -translate-y-1/2 opacity-80 lg:block"
        >
          <defs>
            <linearGradient id="journey-wave-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FACC15" stopOpacity="0" />
              <stop offset="18%" stopColor="#FACC15" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="82%" stopColor="#FACC15" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M-40,120 C180,28 380,212 640,118 C900,26 1160,212 1480,112"
            stroke="url(#journey-wave-line)"
            strokeWidth="2.4"
            animate={
              shouldReduce
                ? undefined
                : {
                    d: [
                      'M-40,120 C180,28 380,212 640,118 C900,26 1160,212 1480,112',
                      'M-40,104 C200,208 420,30 680,128 C940,216 1180,32 1480,124',
                      'M-40,120 C180,28 380,212 640,118 C900,26 1160,212 1480,112',
                    ],
                  }
            }
            transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M-40,120 C180,28 380,212 640,118 C900,26 1160,212 1480,112"
            stroke="#FACC15"
            strokeOpacity="0.2"
            strokeWidth="10"
            className="blur-[5px]"
          />
        </svg>

        <motion.div
          style={shouldReduce ? undefined : { x: waveShiftX }}
          className="relative z-10 mx-auto grid max-w-[1400px] gap-5 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-5 lg:px-10"
        >
          {journeyChapters.map((chapter, idx) => {
            const waveOffset = Math.round(Math.sin(idx * 1.15) * 20);
            const icons = CHAPTER_ICONS[idx] ?? [];
            return (
              <motion.article
                key={chapter.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0 }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                whileHover={{ y: -8, scale: 1.02 }}
                style={{ ['--wave-y' as string]: `${waveOffset}px` }}
                className="liquid-glass group flex flex-col justify-between rounded-[24px] p-5 transition-all duration-300 hover:border-[#FACC15]/65 hover:shadow-[0_18px_40px_rgba(250,204,21,0.14)] sm:rounded-[26px] sm:p-6 lg:translate-y-[var(--wave-y)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-[#9A5E00]">
                      {chapter.number}
                    </span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FACC15] shadow-[0_0_12px_#FACC15] transition-transform duration-300 group-hover:scale-150" />
                  </div>
                  <p className="mt-4 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#3F4452]">
                    {chapter.label.replace(/^\d+\s—\s/, '')}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#0B0D12]">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.68] text-[#1E222B]">
                    {chapter.description}
                  </p>
                </div>

                {/* Full-color official tech marks representing each chapter */}
                <div className="mt-6 flex items-center gap-2 border-t border-[#111317]/10 pt-4 gap-3.5">
                  {icons.map((k) => (
                    <span
                      key={k}
                      className="flex h-8 w-8 items-center justify-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-115"
                    >
                      <TechIcon iconKey={k} className="h-full w-full" />
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      {/* Verified Certifications Floating Strip */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-16 pt-12 sm:px-8 lg:px-12">
        <div className="mb-6 flex items-center gap-2 font-mono text-[12px] font-bold uppercase tracking-[0.18em] text-[#9A5E00]">
          <Award className="h-3.5 w-3.5" />
          <span>Certifications &amp; Learning Paths (Verified from Resume)</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className="liquid-glass group flex items-center gap-3.5 rounded-2xl p-4 transition hover:border-[#FACC15]/55"
            >
              <Icon3D iconKey={CERT_LOGOS[idx] ?? 'aws'} accent="#EAB308" size="sm" />
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#9A5E00]">
                  {cert.issuer}
                </p>
                <p className="mt-0.5 font-display text-sm font-bold leading-snug text-[#0B0D12]">
                  {cert.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <WaveDivider bottomColor="#F6F4EE" accent="#EAB308" />
    </section>
  );
}
