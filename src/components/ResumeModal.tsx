import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink } from 'lucide-react';
import { GithubIcon } from './ui/SocialIcons';
import { siteConfig } from '../data/siteConfig';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-nav flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px]"
          >
            {/* Header Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111317]/10 bg-[#F6F4EE] px-5 py-4 sm:px-6">
              <div>
                <h2 id="resume-modal-title" className="font-display text-lg font-bold text-[#0B0D12]">
                  Jay Porwal — Resume (PDF)
                </h2>
                <p className="font-mono text-[12.5px] uppercase tracking-[0.12em] text-[#3F4452]">
                  DevOps / Cloud Engineer · {siteConfig.phone}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#111317]/20 px-3.5 py-1.5 font-mono text-[12px] uppercase tracking-[0.08em] text-[#0B0D12] transition hover:border-[#FACC15] hover:text-[#9A5E00]"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={siteConfig.resumePdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#111317]/20 px-3.5 py-1.5 font-mono text-[12px] uppercase tracking-[0.08em] text-[#0B0D12] transition hover:border-[#FACC15] hover:text-[#9A5E00]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Tab
                </a>
                <a
                  href={siteConfig.resumePdfUrl}
                  download="Jay-Porwal-Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B0D12] transition hover:bg-[#111317] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#111317]/16 text-[#3F4452] transition hover:border-[#111317] hover:text-[#0B0D12]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Live Embedded PDF Preview */}
            <div className="relative flex-1 bg-[#EDE9DF]">
              <iframe
                src={siteConfig.resumePdfUrl}
                title="Jay Porwal Resume PDF"
                className="h-full w-full border-0"
              />
            </div>

            {/* Fallback bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#111317]/10 bg-[#F6F4EE] px-5 py-2.5 font-mono text-[12px] font-medium text-[#343844]">
              <span>B.Tech. EE · AKTU University · <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="text-[#9A5E00] hover:underline">github.com/JAYPORWAL</a></span>
              <a
                href={siteConfig.resumePdfUrl}
                download="Jay-Porwal-Resume.pdf"
                className="font-semibold text-[#9A5E00] hover:underline"
              >
                Jay-Porwal-Resume.pdf ↓
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
