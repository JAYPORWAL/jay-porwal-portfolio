import { motion } from 'framer-motion';

export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="10"
        fill="#121522"
        stroke="rgba(244,242,238,0.16)"
        strokeWidth="1.2"
      />
      <path
        d="M16 12V23C16 26.3137 13.3137 29 10 29"
        stroke="#F4F2EE"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M22 29V12H27C29.7614 12 32 14.2386 32 17C32 19.7614 29.7614 22 27 22H22"
        stroke="#48DDF5"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10.5" cy="13" r="2" fill="#FF9D66" />
    </svg>
  );
}

export function AnimatedSignature() {
  return (
    <svg
      viewBox="0 0 260 54"
      fill="none"
      className="h-10 w-auto text-[#F4F2EE]/85"
      aria-label="Jay Porwal signature"
    >
      <motion.path
        d="M24 12 C26 24, 24 38, 16 44 C10 48, 6 42, 12 36 C20 29, 34 24, 44 26 C40 31, 35 34, 39 36 C44 38, 52 29, 57 25 C55 32, 56 36, 61 36 C67 36, 72 28, 76 23 C73 32, 68 46, 62 49 C57 52, 55 46, 65 39 C78 30, 96 24, 108 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.2 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M118 40 C120 27, 124 12, 134 11 C146 10, 148 22, 134 26 C125 29, 121 28, 120 28 M142 33 C144 27, 152 25, 154 31 C156 36, 147 39, 143 34 M160 35 C163 29, 166 24, 171 26 C172 30, 172 34, 175 35 C179 36, 184 26, 186 24 C187 31, 189 36, 193 35 C197 34, 200 28, 203 25 C205 31, 209 36, 214 33 C219 30, 224 22, 228 14 C225 24, 222 33, 225 36 C230 39, 240 31, 248 29"
        stroke="#FF9D66"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.2 }}
        whileInView={{ pathLength: 1, opacity: 0.95 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
