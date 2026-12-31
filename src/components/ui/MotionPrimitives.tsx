import { useRef, useState, useEffect, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useVelocity,
  useAnimationFrame,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';

/**
 * Scroll-velocity-reactive horizontal marquee ticker.
 * Accelerates smoothly based on vertical scroll momentum.
 */
export function KineticMarquee({
  items,
  baseVelocity = -2.2,
  dotColor = '#FF5E3A',
  className = '',
}: {
  items: string[];
  baseVelocity?: number;
  dotColor?: string;
  className?: string;
}) {
  const shouldReduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 3.2], { clamp: false });

  useAnimationFrame((_, delta) => {
    if (shouldReduce) return;
    let moveBy = baseVelocity * (delta / 1000) * 1.4;
    const vf = velocityFactor.get();
    moveBy += moveBy * Math.min(Math.abs(vf), 4);
    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        style={shouldReduce ? undefined : { x }}
        className="flex w-max items-center gap-8 pr-8 will-change-transform"
      >
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="flex items-center gap-8 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.16em]"
          >
            <span>{item}</span>
            <span
              className="h-1.5 w-1.5 rotate-45"
              style={{ backgroundColor: dotColor }}
              aria-hidden="true"
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Smooth editorial text reveal that never clips headings on route switches.
 */
export function MaskReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Interactive 3D perspective tilt + specular glare surface.
 */
export function TiltSurface({
  children,
  className = '',
  glareColor = 'rgba(212, 255, 0, 0.14)',
}: {
  children: ReactNode;
  className?: string;
  glareColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [5, -5]), { stiffness: 260, damping: 24 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 260, damping: 24 });
  const [hovered, setHovered] = useState(false);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mx.set(nx);
    my.set(ny);
    setGlarePos({ x: nx * 100, y: ny * 100 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        mx.set(0.5);
        my.set(0.5);
      }}
      onMouseMove={handleMove}
      style={
        shouldReduce
          ? undefined
          : { rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d' }
      }
      className={`relative overflow-hidden ${className}`}
    >
      {!shouldReduce && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${glarePos.x}% ${glarePos.y}%, ${glareColor}, transparent 70%)`,
          }}
        />
      )}
      {children}
    </motion.div>
  );
}

/**
 * Floating Kinetic SVG Scroll Progress Dial (0% -> 100%, click to top).
 */
export function KineticScrollDial({ onClick }: { onClick: () => void }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const [pct, setPct] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    return smoothProgress.on('change', (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      setPct(Math.round(clamped * 100));
      setShow(clamped > 0.04);
    });
  }, [smoothProgress]);

  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset = circumference * (1 - pct / 100);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`Scroll progress ${pct}% — back to top`}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.7 }}
      transition={{ duration: 0.25 }}
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#111317]/20 bg-[#FFFFFF]/92 text-[#CA8A04] shadow-[0_12px_32px_rgba(17,19,23,0.14)] backdrop-blur-md transition hover:scale-105 hover:border-[#FACC15]"
      style={{ pointerEvents: show ? 'auto' : 'none' }}
    >
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(17,19,23,0.12)" strokeWidth="2" />
        <circle
          cx="24"
          cy="24"
          r="20"
          fill="none"
          stroke="#FACC15"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <span className="font-mono text-[9px] font-bold text-[#111317] group-hover:hidden">
        {pct >= 98 ? <ArrowUp className="h-3.5 w-3.5 text-[#CA8A04]" /> : `${pct}%`}
      </span>
    </motion.button>
  );
}

/**
 * Animated geometric kinetic SVG ribbons for the Hero masthead (Coral + Acid Lime + Marigold).
 */
export function HeroKineticRibbon() {
  const shouldReduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[-6%] top-[14%] hidden h-[440px] w-[440px] opacity-85 lg:block xl:right-[3%]"
    >
      <svg viewBox="0 0 440 440" fill="none" className="h-full w-full overflow-visible">
        <motion.circle
          cx="220"
          cy="220"
          r="185"
          stroke="#8DA399"
          strokeOpacity="0.34"
          strokeWidth="1.2"
          strokeDasharray="10 14"
          animate={shouldReduce ? undefined : { rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '220px', originY: '220px' }}
        />
        <motion.ellipse
          cx="220"
          cy="220"
          rx="155"
          ry="74"
          stroke="#C86D51"
          strokeOpacity="0.62"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1, rotate: shouldReduce ? -24 : [-24, 336] }}
          transition={{
            pathLength: { duration: 1.5, ease: [0.22, 1, 0.36, 1] },
            rotate: { duration: 36, repeat: Infinity, ease: 'linear' },
          }}
          style={{ originX: '220px', originY: '220px' }}
        />
        <motion.ellipse
          cx="220"
          cy="220"
          rx="155"
          ry="74"
          stroke="#2B5F56"
          strokeOpacity="0.72"
          strokeWidth="1.6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1, rotate: shouldReduce ? 48 : [48, -312] }}
          transition={{
            pathLength: { duration: 1.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
            rotate: { duration: 46, repeat: Infinity, ease: 'linear' },
          }}
          style={{ originX: '220px', originY: '220px' }}
        />
        <motion.path
          d="M90 220 C140 120, 300 320, 350 220"
          stroke="#C44D7D"
          strokeOpacity="0.55"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <circle cx="220" cy="220" r="6" fill="#111317" />
        <motion.circle
          cx="375"
          cy="220"
          r="5"
          fill="#E07A47"
          animate={shouldReduce ? undefined : { scale: [1, 1.5, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <circle cx="110" cy="112" r="4" fill="#8DA399" />
        <circle cx="318" cy="340" r="4" fill="#2B5F56" />
      </svg>
    </div>
  );
}
