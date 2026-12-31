import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';

/**
 * Bright, airy studio ambient glows (Solar Yellow + Warm Cream + Crisp Sky Hint)
 * creating soft editorial depth behind frosted white liquid-glass cards.
 */
export function LiquidBackdrop() {
  const shouldReduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 32, damping: 24 });
  const sy = useSpring(py, { stiffness: 32, damping: 24 });

  useEffect(() => {
    if (shouldReduce) return;
    const onMove = (e: MouseEvent) => {
      px.set((e.clientX / window.innerWidth - 0.5) * 44);
      py.set((e.clientY / window.innerHeight - 0.5) * 36);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [px, py, shouldReduce]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#F6F4EE]">
      {/* Warm solar yellow wash */}
      <div className="animate-liquid-a absolute -left-24 -top-24 h-[480px] w-[480px] rounded-full bg-[#FACC15]/28 blur-[120px]" />

      {/* Crisp pure white studio glow */}
      <div className="animate-liquid-b absolute -right-24 top-[10%] h-[440px] w-[440px] rounded-full bg-white/90 blur-[110px]" />

      {/* Soft sunlit amber lower glow */}
      <div className="animate-liquid-c absolute bottom-[-10%] left-[26%] h-[400px] w-[520px] rounded-full bg-[#FDE047]/22 blur-[130px]" />

      {!shouldReduce && (
        <motion.div
          style={{ x: sx, y: sy }}
          className="absolute left-1/2 top-1/3 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FACC15]/14 blur-[100px]"
        />
      )}
    </div>
  );
}
