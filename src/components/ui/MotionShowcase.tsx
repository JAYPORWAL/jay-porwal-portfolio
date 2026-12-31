import { motion, useReducedMotion } from 'framer-motion';
import { CATEGORY_META, skills, type SkillCategory } from '../../data/skills';

/**
 * Animated Infographic — Real scroll-drawn SVG ring showing EXACT tool distribution
 * across Jay's 5 domains (derived live from src/data/skills.ts — ZERO fake proficiency %).
 */
export function SkillDomainInfographic() {
  const categories = Object.keys(CATEGORY_META) as SkillCategory[];
  const total = skills.length;

  const counts = categories.map((cat) => ({
    cat,
    count: skills.filter((s) => s.category === cat).length,
    color: CATEGORY_META[cat].color,
  }));

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  let runningOffset = 0;

  return (
    <div className="mx-auto max-w-[1440px] border-t border-[#111317]/10 px-5 py-8 sm:px-8 lg:px-12">
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        {/* SVG Donut Ring */}
        <div className="flex items-center gap-6">
          <div className="relative h-[136px] w-[136px] shrink-0">
            <svg viewBox="0 0 136 136" className="h-full w-full -rotate-90" aria-label="Technology distribution by category">
              <circle cx="68" cy="68" r={radius} fill="none" stroke="rgba(17,19,23,0.08)" strokeWidth="10" />
              {counts.map((item, idx) => {
                const segLen = (item.count / total) * circumference;
                const gap = 4;
                const dash = Math.max(0, segLen - gap);
                const offset = -runningOffset;
                runningOffset += segLen;
                return (
                  <motion.circle
                    key={item.cat}
                    cx="68"
                    cy="68"
                    r={radius}
                    fill="none"
                    stroke={item.color}
                    strokeWidth="10"
                    strokeDashoffset={offset}
                    strokeLinecap="butt"
                    initial={{ strokeDasharray: `0 ${circumference}`, opacity: 0.35 }}
                    whileInView={{ strokeDasharray: `${dash} ${circumference}`, opacity: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.85, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                );
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-3xl font-bold text-[#0B0D12]">{total}</span>
              <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#242833]">
                Tools
              </span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[12.5px] uppercase tracking-[0.18em] text-[#9A5E00]">
              Animated Infographic · Stack Breakdown
            </p>
            <p className="mt-1 font-display text-lg font-bold text-[#0B0D12]">
              Actual count by category
            </p>
            <p className="mt-1 text-xs text-[#3F4452]">
              Derived directly from the listed tools — no fake proficiency bars.
            </p>
          </div>
        </div>

        {/* Horizontal Animated Category Bars */}
        <div className="grid w-full max-w-xl gap-3 sm:grid-cols-2">
          {counts.map((item, idx) => {
            const pct = Math.round((item.count / total) * 100);
            return (
              <div key={item.cat} className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[12px]">
                  <span className="text-[#0B0D12]">{item.cat}</span>
                  <span style={{ color: item.color }}>
                    {item.count} tools ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden bg-[#111317]/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.75, delay: 0.08 * idx, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full origin-left"
                    style={{ width: `${pct}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Procedural Loop — Subtle continuously morphing geometric curves for atmospheric motion depth.
 */
export function ProceduralLoopBg({ strokeColor = '#3F434D' }: { strokeColor?: string }) {
  const shouldReduce = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 320"
      fill="none"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
    >
      {[0, 1, 2, 3].map((i) => (
        <motion.path
          key={i}
          d={`M-40 ${80 + i * 52} Q 200 ${20 + i * 44}, 400 ${110 + i * 42} T 840 ${90 + i * 48}`}
          stroke={strokeColor}
          strokeWidth="1.2"
          animate={
            shouldReduce
              ? undefined
              : {
                  d: [
                    `M-40 ${80 + i * 52} Q 200 ${20 + i * 44}, 400 ${110 + i * 42} T 840 ${90 + i * 48}`,
                    `M-40 ${110 + i * 48} Q 220 ${160 + i * 32}, 400 ${70 + i * 50} T 840 ${120 + i * 44}`,
                    `M-40 ${80 + i * 52} Q 200 ${20 + i * 44}, 400 ${110 + i * 42} T 840 ${90 + i * 48}`,
                  ],
                }
          }
          transition={{
            duration: 9 + i * 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </svg>
  );
}
