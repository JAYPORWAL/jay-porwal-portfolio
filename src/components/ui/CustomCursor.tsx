import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

/**
 * Enhanced studio cursor with dramatic mix-blend zoom lens on headings,
 * photos, interactive cards, and magnetic CTAs.
 */
export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<'default' | 'link' | 'zoom' | 'label'>('default');
  const [pressed, setPressed] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 300, damping: 26, mass: 0.36 });
  const ringY = useSpring(rawY, { stiffness: 300, damping: 26, mass: 0.36 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!media.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest('[data-cursor]');
      if (labelEl) {
        setCursorLabel(labelEl.getAttribute('data-cursor'));
        setMode('label');
        return;
      }

      const zoomEl = target.closest('h1, h2, img, [data-zoom-cursor]');
      if (zoomEl) {
        setCursorLabel(null);
        setMode('zoom');
        return;
      }

      const interactive = target.closest('a, button, input, textarea, [role="button"]');
      if (interactive) {
        setCursorLabel(null);
        setMode('link');
        return;
      }

      setCursorLabel(null);
      setMode('default');
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [rawX, rawY, shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  const size =
    mode === 'label' ? 88 : mode === 'zoom' ? 96 : mode === 'link' ? 54 : 26;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[120] hidden items-center justify-center rounded-full border md:flex ${
          mode === 'zoom' ? 'mix-blend-difference' : ''
        }`}
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          scale: pressed ? 0.82 : 1,
          opacity: visible ? 1 : 0,
          backgroundColor:
            mode === 'label'
              ? '#CA8A04'
              : mode === 'zoom'
              ? '#111317'
              : mode === 'link'
              ? 'rgba(250, 204, 21, 0.2)'
              : 'transparent',
          borderColor:
            mode === 'label'
              ? '#CA8A04'
              : mode === 'zoom'
              ? '#111317'
              : mode === 'link'
              ? '#CA8A04'
              : 'rgba(255, 255, 255, 0.45)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      >
        {mode === 'label' && cursorLabel && (
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B0D12]">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[121] hidden h-2 w-2 rounded-full bg-[#FACC15] md:block"
        style={{ x: rawX, y: rawY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible && mode !== 'label' && mode !== 'zoom' ? 1 : 0,
          scale: mode === 'link' ? 0.6 : 1,
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  );
}
