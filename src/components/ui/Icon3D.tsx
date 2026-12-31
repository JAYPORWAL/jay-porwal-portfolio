import type { ReactNode } from 'react';
import { TechIcon } from './TechIcon';

interface Icon3DProps {
  /** Use either iconKey (full-color official SVG) or custom children (Lucide icon / monogram) */
  iconKey?: string;
  children?: ReactNode;
  accent?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const LOGO_SIZE_MAP = {
  sm: { box: 'h-9 w-9', icon: 'h-8 w-8' },
  md: { box: 'h-12 w-12', icon: 'h-11 w-11' },
  lg: { box: 'h-15 w-15', icon: 'h-14 w-14' },
  xl: { box: 'h-18 w-18', icon: 'h-16 w-16' },
};

/**
 * Pure Original-Shape 3D Floating Logo (NO square box / NO border / NO backdrop card!).
 * Uses multi-layer ambient + contact drop-shadows and gentle 3D lift on hover so every
 * official logo (AWS cloud+smile, Docker whale, GCP hexagon, Python, Linux Tux, etc.)
 * pops freely off the page with real physical depth.
 */
export function Icon3D({
  iconKey,
  children,
  accent = '#CA8A04',
  size = 'md',
  className = '',
}: Icon3DProps) {
  const s = LOGO_SIZE_MAP[size];

  if (iconKey) {
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:rotate-[-4deg] group-hover:scale-115 ${s.box} ${className}`}
        style={{
          filter:
            'drop-shadow(0 6px 8px rgba(17,19,23,0.18)) drop-shadow(0 14px 20px rgba(17,19,23,0.10))',
        }}
      >
        <TechIcon iconKey={iconKey} className={`${s.icon} drop-shadow-none`} />
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-110 ${s.box} ${className}`}
      style={{
        color: accent,
        filter: 'drop-shadow(0 4px 8px rgba(17,19,23,0.14))',
      }}
    >
      {children}
    </span>
  );
}

/**
 * Pure Company / Brand Monogram Emblem (used strictly where official logos aren't bundled, e.g. Elevate Lab).
 */
export function Emblem3D({
  initials,
  accent,
  size = 'md',
}: {
  initials: string;
  accent: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dims = size === 'lg' ? 'h-14 w-14 text-lg' : size === 'sm' ? 'h-10 w-10 text-xs' : 'h-12 w-12 text-sm';

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl bg-[#111317] font-display font-bold tracking-tight text-[#FACC15] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 ${dims}`}
      style={{
        boxShadow: `0 6px 14px rgba(17,19,23,0.22), 0 0 0 2px ${accent}45`,
      }}
    >
      {initials}
    </div>
  );
}
