import { motion } from 'framer-motion';
import { Sparkles, ArrowLeft, ArrowUpRight } from 'lucide-react';

interface CreatorSideTabProps {
  isCreatorMode: boolean;
  onToggle: () => void;
}

/**
 * Minimal docked right-edge side link (desktop lg+) keeping the Engineering Portfolio
 * cleanly separated from Jay's Creator Hub (@its.jayporwal & Kreato resources).
 */
export function CreatorSideTab({ isCreatorMode, onToggle }: CreatorSideTabProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      title={
        isCreatorMode
          ? 'Return to Engineering Portfolio'
          : 'Want to see my creator side? Open Build With Jay & Kreato resources'
      }
      aria-label={isCreatorMode ? 'Back to Engineering Portfolio' : 'Open Creator Hub'}
      className={`group fixed right-0 top-[62%] z-40 hidden -translate-y-1/2 items-center gap-2.5 rounded-l-2xl border border-r-0 px-3 py-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] shadow-[0_12px_32px_rgba(17,19,23,0.16)] transition-all duration-300 hover:pr-4 lg:flex ${
        isCreatorMode
          ? 'border-[#FACC15]/50 bg-[#111317] text-[#FACC15] hover:bg-[#FACC15] hover:text-[#111317]'
          : 'border-[#111317]/15 bg-[#FACC15] text-[#0B0D12] hover:bg-[#111317] hover:text-[#FACC15]'
      }`}
      style={{ writingMode: 'vertical-rl' }}
    >
      {isCreatorMode ? (
        <>
          <ArrowLeft className="h-3.5 w-3.5 rotate-90 transition-transform group-hover:-translate-y-0.5" />
          <span>Back to Portfolio</span>
        </>
      ) : (
        <>
          <Sparkles className="h-3.5 w-3.5 transition-transform group-hover:scale-110" />
          <span>Creator Side · 16.7K</span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
        </>
      )}
    </motion.button>
  );
}
