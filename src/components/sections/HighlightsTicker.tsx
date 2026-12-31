import { motion } from 'framer-motion';
import { verifiedAchievements } from '../../data/creator';

export function HighlightsTicker() {
  return (
    <section
      aria-label="Verified Highlights"
      className="relative border-y border-[#111317]/10 bg-[#F6F4EE] py-16 text-[#0B0D12] sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9A5E00]">
            <span>08</span>
            <span className="h-px w-10 bg-[#FACC15]/70" />
            <span>Verified Highlights &amp; Proof</span>
          </div>
          <span className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#3F4452]">
            Synced from Jay&apos;s Resume &amp; Public Profiles
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {verifiedAchievements.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.18) }}
              whileHover={{ y: -4 }}
              className="liquid-glass rounded-2xl border-t-2 p-5"
              style={{ borderTopColor: idx % 2 === 0 ? '#CA8A04' : '#111317' }}
            >
              <span
                className="font-mono text-xs font-bold"
                style={{ color: idx % 2 === 0 ? '#CA8A04' : '#111317' }}
              >
                {item.index}
              </span>
              <p className="mt-2 font-display text-base font-bold leading-snug text-[#0B0D12]">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
