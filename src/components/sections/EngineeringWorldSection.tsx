import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Terminal as TerminalIcon,
  Info,
  CornerDownLeft,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { MaskReveal } from '../ui/MotionPrimitives';
import { Icon3D } from '../ui/Icon3D';
import { WaveDivider } from '../ui/WaveDivider';

interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  iconKey?: string;
  icon?: typeof User;
  accent: string;
  role: string;
  detail: string;
}

const ARCH_NODES: ArchNode[] = [
  { id: 'user', label: 'User Request', sublabel: 'HTTPS Client', icon: User, accent: '#111317', role: 'Client initiates an HTTPS request to the domain.', detail: 'Every reliable system begins with predictable response times, clean URLs, and encrypted transport from the browser.' },
  { id: 'dns', label: 'DNS', sublabel: 'Route 53 / Records', iconKey: 'route53', accent: '#7C3AED', role: 'Resolves the domain name to the edge CDN or origin.', detail: 'A, CNAME, and Alias records route incoming traffic while SSL/TLS certificates establish domain trust.' },
  { id: 'cloudfront', label: 'CloudFront', sublabel: 'Edge CDN / S3', iconKey: 'cloudfront', accent: '#0284C7', role: 'Serves cached static assets closer to the visitor.', detail: 'Static builds and assets offload neatly to S3 behind CloudFront while dynamic API calls route to compute.' },
  { id: 'ec2', label: 'AWS EC2', sublabel: 'Linux Compute', iconKey: 'ec2', accent: '#EA580C', role: 'Virtual server running inside a secured VPC.', detail: 'Security groups restrict open ports, SSH access stays controlled, and Linux services manage uptime.' },
  { id: 'proxy', label: 'Apache / Nginx', sublabel: 'Reverse Proxy', iconKey: 'nginx', accent: '#15803D', role: 'Terminates HTTP/S routing and proxies to app ports.', detail: 'Keeps internal Node.js ports off the public interface while cleanly handling virtual hosts and access logs.' },
  { id: 'app', label: 'Node.js App', sublabel: 'API + PM2', iconKey: 'nodedotjs', accent: '#16A34A', role: 'Processes business logic, APIs, and middleware.', detail: 'PM2 supervises restarts and logs so services recover predictably during deployments or errors.' },
  { id: 'db', label: 'MongoDB / Redis', sublabel: 'Storage & Cache', iconKey: 'mongodb', accent: '#15803D', role: 'Persistent documents and fast in-memory caching.', detail: 'MongoDB persists core records while Redis accelerates frequently read state and keeps latency low.' },
];

interface TermEntry {
  cmd: string;
  output: string[];
  accent?: string;
}

const COMMANDS: Record<string, { lines: string[]; accent?: string }> = {
  whoami: { lines: ['Jay Porwal'] },
  focus: { lines: ['DevOps | Cloud | Generative AI'] },
  philosophy: { lines: ['Build. Learn. Deploy. Repeat.'], accent: '#FACC15' },
  education: { lines: ['B.Tech. Electrical Engineering — AKTU University (2022 – Expected 2026)'] },
  certs: {
    lines: [
      '• Google Cloud Digital Leader Learning Path',
      '• Google Cloud Associate Cloud Engineer Learning Path',
      '• AWS Educate Certificates',
      '• DevOps Internship Certificate — Elevate Lab',
    ],
    accent: '#86EFAC',
  },
  experience: {
    lines: [
      '01 MHTECHIN               · Generative AI Intern (May 2026 – Nov 2026)',
      '02 InvisiaX               · Cloud & Deployment Lead (Oct 2025 – May 2026)',
      '03 Maghraut Technologies  · Associate Cloud Engineer (Aug 2025 – Oct 2025)',
      '04 Elevate Lab            · DevOps Intern (May 2025 – Jun 2025)',
    ],
  },
  stack: {
    lines: [
      'Cloud       → AWS (EC2, S3, Route 53, CloudFront, ACM, IAM), GCP (Compute Engine, VPC, IAM, Cloud Storage, Cloud SQL)',
      'DevOps      → Docker, DockerHub, GitHub Actions, Terraform, Git, GitHub, CI/CD, Minikube',
      'Infra       → Linux, Nginx, Apache, DNS, Reverse Proxy, PM2',
      'Programming → Python, Shell Scripting, JavaScript, Node.js, React',
      'Databases   → MySQL, PostgreSQL, MongoDB, Redis, Postman, pgAdmin',
    ],
  },
  github: { lines: [`Live REST API source → ${siteConfig.links.github}`], accent: '#93C5FD' },
  resources: { lines: [`Kreato storefront → ${siteConfig.links.kreato}`], accent: '#FDE047' },
  resume: { lines: [`Download PDF → ${siteConfig.resumePdfUrl}`], accent: '#86EFAC' },
  social: {
    lines: [
      `LinkedIn  → ${siteConfig.links.linkedin}`,
      `GitHub    → ${siteConfig.links.github}`,
      `Instagram → ${siteConfig.links.instagram} (${siteConfig.creator.followersDisplay})`,
      `Email     → ${siteConfig.email}`,
      `Phone     → ${siteConfig.phone}`,
    ],
  },
  help: {
    lines: [
      'Commands: whoami · focus · philosophy · education · certs · experience',
      '          stack · github · resources · resume · social · date · clear · help',
    ],
  },
};

const QUICK_CMDS = ['whoami', 'philosophy', 'github', 'certs', 'experience', 'resume', 'help'];

export function EngineeringWorldSection() {
  const [activeIdx, setActiveIdx] = useState(3);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TermEntry[]>([
    { cmd: 'whoami', output: ['Jay Porwal'] },
    { cmd: 'focus', output: ['DevOps | Cloud | Generative AI'] },
    { cmd: 'philosophy', output: ['Build. Learn. Deploy. Repeat.'], accent: '#FACC15' },
  ]);
  const [cmdLog, setCmdLog] = useState<string[]>(['whoami', 'focus', 'philosophy']);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeNode = ARCH_NODES[activeIdx];

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const key = trimmed.toLowerCase();

    if (key === 'clear') {
      setHistory([]);
      setCmdLog((p) => [...p, trimmed]);
      setCursor(-1);
      setInput('');
      return;
    }

    let entry: TermEntry;
    if (key === 'date') {
      entry = { cmd: trimmed, output: [new Date().toString()] };
    } else if (key.startsWith('echo ')) {
      entry = { cmd: trimmed, output: [trimmed.slice(5)] };
    } else if (COMMANDS[key]) {
      entry = { cmd: trimmed, output: COMMANDS[key].lines, accent: COMMANDS[key].accent };
    } else {
      entry = {
        cmd: trimmed,
        output: [`command not found: ${trimmed}`, 'Type "help" to view available commands.'],
      };
    }

    setHistory((p) => [...p, entry]);
    setCmdLog((p) => [...p, trimmed]);
    setCursor(-1);
    setInput('');
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  };

  return (
    <section id="lab" className="relative bg-[#F6F4EE] py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center gap-4 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-[#3F4452]">
          <span className="font-bold text-[#9A5E00]">04B</span>
          <span className="h-px w-10 bg-[#EAB308]" />
          <span>SYSTEMS ARCHITECTURE &amp; TERMINAL</span>
        </div>

        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <MaskReveal>
            <h2 className="font-display text-3xl font-bold uppercase leading-[1.04] tracking-[-0.03em] text-[#0B0D12] sm:text-5xl">
              HOW I THINK ABOUT{' '}
              <span className="font-serif italic font-normal lowercase text-[#9A5E00]">
                systems.
              </span>
            </h2>
          </MaskReveal>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#111317]/15 bg-white px-4 py-1.5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#242833] shadow-sm">
            <Info className="h-3.5 w-3.5 text-[#9A5E00]" />
            Conceptual Demo · Not Live Infrastructure
          </span>
        </div>

        {/* 7-Stage Crisp Light Interactive Architecture Flow */}
        <div className="liquid-glass overflow-hidden rounded-[28px] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111317]/10 bg-[#FAF8F3] px-5 py-3.5 font-mono text-[12px] font-semibold text-[#242833]">
            <span>systems://deployment-flow</span>
            <span className="flex items-center gap-2">
              <span style={{ color: activeNode.accent }}>Active: {activeNode.label}</span>
              <span className="text-[11px] text-[#3F4452] sm:hidden">· Swipe →</span>
            </span>
          </div>

          <div className="overflow-x-auto bg-gradient-to-b from-white via-[#FBF9F4] to-white px-5 py-10 sm:px-8">
            <div className="flex min-w-[820px] items-center justify-between">
              {ARCH_NODES.map((node, idx) => {
                const Icon = node.icon;
                const isSelected = idx === activeIdx;
                const isConnected = idx === activeIdx - 1 || idx === activeIdx + 1;
                return (
                  <div key={node.id} className="flex flex-1 items-center">
                    <motion.button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      whileHover={{ y: -6, scale: 1.03 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                      className="group flex w-full flex-col items-center rounded-2xl px-3 py-5 text-center transition-all duration-200"
                      style={{
                        border: `1.5px solid ${
                          isSelected
                            ? node.accent
                            : isConnected
                            ? `${node.accent}66`
                            : 'rgba(17,19,23,0.1)'
                        }`,
                        background: isSelected
                          ? `linear-gradient(160deg, #FEF9C3 0%, #FFFFFF 75%)`
                          : '#FFFFFF',
                        boxShadow: isSelected
                          ? `0 16px 32px rgba(17,19,23,0.12), 0 0 0 3px ${node.accent}1f`
                          : '0 6px 16px rgba(17,19,23,0.05)',
                      }}
                    >
                      <div className="mb-3 flex h-12 w-12 items-center justify-center">
                        {node.iconKey ? (
                          <Icon3D iconKey={node.iconKey} accent={node.accent} size="md" />
                        ) : (
                          <Icon3D accent={node.accent} size="md">
                            {Icon && <Icon className="h-7 w-7 text-[#0B0D12]" />}
                          </Icon3D>
                        )}
                      </div>
                      <span className="font-display text-[14px] font-bold leading-tight text-[#0B0D12]">
                        {node.label}
                      </span>
                      <span className="mt-1 font-mono text-[10.5px] font-medium text-[#3F4452]">
                        {node.sublabel}
                      </span>
                    </motion.button>

                    {idx < ARCH_NODES.length - 1 && (
                      <svg viewBox="0 0 28 14" className="mx-1.5 h-3.5 w-6 shrink-0" fill="none" aria-hidden="true">
                        <path
                          d="M0 7H25"
                          stroke={idx === activeIdx || idx === activeIdx - 1 ? '#CA8A04' : '#9CA3AF'}
                          strokeWidth={idx === activeIdx || idx === activeIdx - 1 ? '2.4' : '1.6'}
                          className={idx === activeIdx || idx === activeIdx - 1 ? 'animate-packet' : ''}
                        />
                        <path
                          d="M20 3.5L25 7L20 10.5"
                          stroke={idx === activeIdx || idx === activeIdx - 1 ? '#CA8A04' : '#9CA3AF'}
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#111317]/10 bg-[#FAF8F3] px-5 py-5 sm:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <p className="flex flex-wrap items-center gap-2 font-mono text-[13px]">
                  <span className="font-bold uppercase tracking-[0.12em]" style={{ color: activeNode.accent }}>
                    0{activeIdx + 1} · {activeNode.label}
                  </span>
                  <span className="text-[#111317]/30">/</span>
                  <span className="font-sans text-[15px] font-semibold text-[#0B0D12]">
                    {activeNode.role}
                  </span>
                </p>
                <p className="mt-1.5 max-w-3xl text-[14px] leading-[1.68] text-[#242833]">
                  {activeNode.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Crisp High-Contrast Developer Terminal (macOS Dark Obsidian Shell!) */}
        <div
          className="mt-8 overflow-hidden rounded-[26px] border border-[#111317]/15 bg-[#12151C] shadow-[0_24px_56px_rgba(17,19,23,0.18)]"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1B1F29] px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
              </span>
              <TerminalIcon className="ml-1 h-3.5 w-3.5 text-[#FACC15]" />
              <span className="font-mono text-[12px] font-semibold text-white">jay@systems-lab:~</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_CMDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    runCommand(cmd);
                  }}
                  className="rounded-full border border-white/15 bg-[#12151C] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#E5E7EB] transition hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#111317]"
                >
                  ${cmd}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={scrollRef}
            className="max-h-72 space-y-3 overflow-y-auto px-5 py-5 font-mono text-[13px] leading-relaxed sm:px-6"
          >
            {history.map((entry, idx) => (
              <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#FACC15]">$</span>
                  <span className="font-semibold text-white">{entry.cmd}</span>
                </div>
                {entry.output.map((line, lIdx) => (
                  <div
                    key={lIdx}
                    className="break-words pl-4"
                    style={{ color: entry.accent ?? '#CBD5E1' }}
                  >
                    {line}
                  </div>
                ))}
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2 pt-1"
            >
              <label htmlFor="lab-terminal" className="font-bold text-[#FACC15]">
                $
              </label>
              <input
                id="lab-terminal"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    if (!cmdLog.length) return;
                    const next = cursor === -1 ? cmdLog.length - 1 : Math.max(0, cursor - 1);
                    setCursor(next);
                    setInput(cmdLog[next]);
                  } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    if (cursor === -1) return;
                    const next = cursor + 1;
                    if (next >= cmdLog.length) {
                      setCursor(-1);
                      setInput('');
                    } else {
                      setCursor(next);
                      setInput(cmdLog[next]);
                    }
                  }
                }}
                autoComplete="off"
                spellCheck={false}
                placeholder="try: help, github, certs, resume, stack, clear"
                className="w-full bg-transparent text-white placeholder-[#94A3B8]/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Run command"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 text-[#FACC15] transition hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#111317]"
              >
                <CornerDownLeft className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <WaveDivider bottomColor="#FFFFFF" accent="#EAB308" />
      </div>
    </section>
  );
}
