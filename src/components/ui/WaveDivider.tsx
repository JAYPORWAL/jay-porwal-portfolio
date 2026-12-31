import { motion, useReducedMotion } from 'framer-motion';

interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  accent?: string;
  flip?: boolean;
  className?: string;
}

/**
 * Smooth, organic undulating Golden Yellow + Ink SVG wave separator between light sections.
 */
export function WaveDivider({
  bottomColor = '#FFFFFF',
  accent = '#EAB308',
  flip = false,
  className = '',
}: WaveDividerProps) {
  const shouldReduce = useReducedMotion();
  const uid = `wave-light-${accent.replace('#', '')}-${flip ? 'f' : 'n'}-${bottomColor.replace('#', '')}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative -my-px w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <svg
        viewBox="0 0 1440 84"
        fill="none"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14 lg:h-16"
      >
        <defs>
          <linearGradient id={uid} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={accent} stopOpacity="0" />
            <stop offset="28%" stopColor={accent} stopOpacity="0.85" />
            <stop offset="52%" stopColor="#111317" stopOpacity="0.28" />
            <stop offset="76%" stopColor={accent} stopOpacity="0.82" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.path
          d="M0,44 C240,8 480,80 720,44 C960,8 1200,76 1440,38"
          stroke={`url(#${uid})`}
          strokeWidth="2.4"
          animate={
            shouldReduce
              ? undefined
              : {
                  d: [
                    'M0,44 C240,8 480,80 720,44 C960,8 1200,76 1440,38',
                    'M0,30 C260,78 520,10 760,48 C1000,82 1220,14 1440,46',
                    'M0,44 C240,8 480,80 720,44 C960,8 1200,76 1440,38',
                  ],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.path
          d="M0,50 C240,14 480,84 720,50 C960,16 1200,80 1440,44 L1440,84 L0,84 Z"
          fill={bottomColor}
          animate={
            shouldReduce
              ? undefined
              : {
                  d: [
                    'M0,50 C240,14 480,84 720,50 C960,16 1200,80 1440,44 L1440,84 L0,84 Z',
                    'M0,36 C260,82 520,16 760,54 C1000,84 1220,20 1440,52 L1440,84 L0,84 Z',
                    'M0,50 C240,14 480,84 720,50 C960,16 1200,80 1440,44 L1440,84 L0,84 Z',
                  ],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}
