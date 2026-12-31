import { ArrowUp, Download } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Footer({ onBackToTop }: { onBackToTop: () => void }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#111317]/10 bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between md:pr-20 lg:px-12 lg:pr-24">
        <div className="flex flex-wrap items-baseline gap-4">
          <span className="font-display text-lg font-bold italic lowercase tracking-[-0.02em] text-[#0B0D12]">
            jayporwal
          </span>
          <span className="font-mono text-[12px] font-medium text-[#343844]">
            © {year} Jay Porwal · <span className="font-semibold text-[#9A5E00]">Build. Learn. Deploy.</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#242833]">
          <a
            href={siteConfig.resumePdfUrl}
            download="Jay-Porwal-Resume.pdf"
            className="inline-flex items-center gap-1 text-[#9A5E00] hover:text-[#0B0D12]"
          >
            <Download className="h-3 w-3" /> Resume PDF
          </a>
          <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#0B0D12]">
            LinkedIn
          </a>
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="hover:text-[#0B0D12]">
            GitHub
          </a>
          <a href={siteConfig.links.instagram} target="_blank" rel="noreferrer" className="hover:text-[#9A5E00]">
            Instagram
          </a>
          <a href={siteConfig.links.kreato} target="_blank" rel="noreferrer" className="hover:text-[#9A5E00]">
            Kreato
          </a>
          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-1.5 text-[#0B0D12] transition hover:text-[#9A5E00]"
          >
            Top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
