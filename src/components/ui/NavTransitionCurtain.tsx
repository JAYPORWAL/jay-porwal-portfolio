import { motion, AnimatePresence } from 'framer-motion';

export interface TransitionTarget {
  id: string;
  label: string;
  number: string;
  color: string;
  fxName: string;
}

/**
 * Airy Warm Cream + Solar Yellow Frosted Glass Shutter Transition.
 */
export function NavTransitionCurtain({ target }: { target: TransitionTarget | null }) {
  return (
    <AnimatePresence>
      {target && (
        <motion.div
          key={`${target.id}-${target.label}`}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[110] flex items-center justify-center overflow-hidden"
        >
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.72 }}
            animate={{
              clipPath: [
                'inset(100% 0% 0% 0%)',
                'inset(0% 0% 0% 0%)',
                'inset(0% 0% 0% 0%)',
                'inset(0% 0% 100% 0%)',
              ],
              opacity: [0.72, 1, 1, 0.72],
            }}
            transition={{ duration: 0.7, times: [0, 0.34, 0.62, 1], ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(155deg, rgba(250,204,21,0.34) 0%, rgba(246,244,238,0.92) 50%, rgba(255,255,255,0.9) 100%)',
              backdropFilter: 'blur(30px) saturate(160%)',
              WebkitBackdropFilter: 'blur(30px) saturate(160%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24, rotateX: 12 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.88, 1, 1, 1.05],
              y: [24, 0, 0, -20],
              rotateX: [12, 0, 0, -8],
            }}
            transition={{ duration: 0.64, delay: 0.05, times: [0, 0.28, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 900 }}
            className="liquid-glass relative rounded-[32px] border border-[#111317]/10 px-10 py-7 text-center sm:px-14 sm:py-9"
          >
            <span className="font-mono text-[12px] font-bold uppercase tracking-[0.28em] text-[#9A5E00]">
              {target.number} · {target.fxName}
            </span>
            <p className="mt-2 font-display text-[clamp(2.4rem,6.5vw,5rem)] font-bold italic leading-none tracking-[-0.02em] text-[#0B0D12]">
              {target.label}
            </p>
            <div className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-[#FACC15]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
