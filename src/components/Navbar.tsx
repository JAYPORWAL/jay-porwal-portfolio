import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Download, Layers, Sparkles, ArrowLeft } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
  isFullScroll?: boolean;
  isCreatorMode?: boolean;
  onExitScroll?: () => void;
}

const CREATOR_NAV_ITEMS = [
  { id: 'overview', label: 'Overview', target: 'creator' },
  { id: 'themes', label: 'Content Themes', target: 'creator-themes' },
  { id: 'resources', label: 'Kreato Kits', target: 'resources' },
] as const;

export function Navbar({
  activeSection,
  onNavigate,
  onOpenResume,
  isFullScroll = false,
  isCreatorMode = false,
  onExitScroll,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [creatorActive, setCreatorActive] = useState<string>('overview');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isCreatorMode) return;
    const onScroll = () => {
      const marker = window.scrollY + 240;
      const resEl = document.getElementById('resources');
      const themesEl = document.getElementById('creator-themes');
      if (resEl && resEl.getBoundingClientRect().top + window.scrollY <= marker) {
        setCreatorActive('resources');
      } else if (themesEl && themesEl.getBoundingClientRect().top + window.scrollY <= marker) {
        setCreatorActive('themes');
      } else {
        setCreatorActive('overview');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isCreatorMode]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const handleCreatorScroll = (id: string, targetElId: string) => {
    setMobileOpen(false);
    setCreatorActive(id);
    if (id === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(targetElId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const wordmark = isCreatorMode ? 'buildwithjay' : 'jayporwal';
  const activeLabel = isCreatorMode
    ? CREATOR_NAV_ITEMS.find((i) => i.id === creatorActive)?.label ?? 'Creator'
    : siteConfig.navItems.find((i) => i.id === activeSection)?.label ?? 'Home';

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
        <nav
          aria-label={isCreatorMode ? 'Creator Hub navigation' : 'Primary navigation'}
          className={`pointer-events-auto flex h-[52px] w-full max-w-[1340px] items-center justify-between rounded-full px-4 transition-all duration-300 sm:h-[56px] sm:px-6 ${
            scrolled ? 'liquid-glass-nav-scrolled' : 'liquid-glass-nav'
          }`}
        >
          {/* Distinct wordmark for Engineering Portfolio vs Creator Hub */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                isCreatorMode
                  ? handleCreatorScroll('overview', 'creator')
                  : handleLink('home')
              }
              className="group inline-flex shrink-0 items-baseline pl-0.5 font-display text-[1.12rem] font-bold italic lowercase tracking-[-0.02em] text-[#0B0D12] sm:text-[1.22rem]"
              aria-label={isCreatorMode ? 'buildwithjay — scroll to top' : 'jayporwal — scroll to top'}
            >
              {wordmark.split('').map((ch, idx) => (
                <motion.span
                  key={`${wordmark}-${ch}-${idx}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.025 * idx, duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[#9A5E00]"
                >
                  {ch}
                </motion.span>
              ))}
            </button>

            <AnimatePresence mode="wait">
              <motion.span
                key={activeLabel}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#0B0D12] xl:hidden"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#111317]" />
                {activeLabel}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Separate Navigation Sets: Creator Hub vs Engineering Portfolio */}
          {isCreatorMode ? (
            <ul className="hidden items-center gap-1 xl:flex">
              {CREATOR_NAV_ITEMS.map((item) => {
                const isActive = creatorActive === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleCreatorScroll(item.id, item.target)}
                      className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04] ${
                        isActive ? 'text-[#0B0D12]' : 'text-[#242833] hover:text-[#0B0D12]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="creator-nav-bubble"
                          className="liquid-glass-bubble absolute inset-0 rounded-full"
                          transition={{ type: 'spring', stiffness: 400, damping: 32, mass: 0.7 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  </li>
                );
              })}
              <li>
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#242833] transition hover:text-[#9A5E00]"
                >
                  Instagram <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.kreato}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold text-[#242833] transition hover:text-[#9A5E00]"
                >
                  Kreato Store <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          ) : (
            <ul className="hidden items-center gap-1 xl:flex">
              {siteConfig.navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleLink(item.id)}
                      className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04] ${
                        isActive ? 'text-[#0B0D12]' : 'text-[#242833] hover:text-[#0B0D12]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="liquid-nav-bubble"
                          className="liquid-glass-bubble absolute inset-0 rounded-full"
                          transition={{ type: 'spring', stiffness: 400, damping: 32, mass: 0.7 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="flex items-center gap-2">
            {isCreatorMode ? (
              <button
                type="button"
                onClick={() => handleLink('home')}
                title="Back to Engineering Portfolio"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111317] px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#FACC15] transition hover:bg-[#FACC15] hover:text-[#0B0D12] sm:px-4"
              >
                <ArrowLeft className="h-3 w-3" />
                <span className="hidden sm:inline">Portfolio</span>
              </button>
            ) : (
              <>
                {isFullScroll && onExitScroll && (
                  <button
                    type="button"
                    onClick={onExitScroll}
                    title="Exit Full Scroll Mode"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#111317]/15 bg-[#FEF9C3] px-3 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#0B0D12] transition hover:bg-[#111317] hover:text-[#FACC15] sm:px-3.5"
                  >
                    <Layers className="h-3 w-3" />
                    <span className="hidden sm:inline">Exit Scroll</span>
                    <span className="sm:hidden">Exit</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="liquid-sheen hidden items-center gap-1.5 rounded-full bg-[#111317] px-4 py-2 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#FACC15] hover:text-[#0B0D12] sm:inline-flex"
                >
                  <Download className="h-3 w-3" />
                  Resume
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111317]/12 bg-white text-[#0B0D12] shadow-sm xl:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(26px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#F6F4EE]/95 px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-22 xl:hidden"
          >
            {isCreatorMode ? (
              <nav aria-label="Creator mobile navigation" className="liquid-glass rounded-3xl p-4">
                {CREATOR_NAV_ITEMS.map((item, idx) => {
                  const isActive = creatorActive === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleCreatorScroll(item.id, item.target)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left font-display text-2xl font-bold transition ${
                        isActive
                          ? 'bg-[#FACC15] text-[#0B0D12]'
                          : 'text-[#0B0D12] hover:bg-[#111317]/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                    </button>
                  );
                })}
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left font-display text-2xl font-bold text-[#0B0D12] hover:bg-[#111317]/5"
                >
                  <span>Instagram ({siteConfig.creator.followersDisplay})</span>
                  <ArrowUpRight className="h-5 w-5 opacity-70" />
                </a>
                <a
                  href={siteConfig.links.kreato}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left font-display text-2xl font-bold text-[#0B0D12] hover:bg-[#111317]/5"
                >
                  <span>Kreato Store</span>
                  <ArrowUpRight className="h-5 w-5 opacity-70" />
                </a>
              </nav>
            ) : (
              <nav aria-label="Mobile navigation" className="liquid-glass rounded-3xl p-4">
                {siteConfig.navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleLink(item.id)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left font-display text-2xl font-bold transition ${
                        isActive
                          ? 'bg-[#FACC15] text-[#0B0D12]'
                          : 'text-[#0B0D12] hover:bg-[#111317]/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                    </button>
                  );
                })}
              </nav>
            )}

            {/* Switch Card between separate spaces */}
            <button
              type="button"
              onClick={() => handleLink(isCreatorMode ? 'home' : 'creator')}
              className="mt-4 flex w-full items-center justify-between rounded-2xl border border-[#111317]/12 bg-[#FEF9C3] px-5 py-4 text-left transition hover:bg-[#111317] hover:text-[#FACC15]"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#9A5E00]">
                  <Sparkles className="h-3 w-3" />
                  {isCreatorMode ? 'Switch Space' : 'Separate Creator Space'}
                </span>
                <p className="mt-0.5 font-display text-lg font-bold text-[#0B0D12]">
                  {isCreatorMode
                    ? '← Engineering Portfolio'
                    : `Creator Side (${siteConfig.creator.followersDisplay}) & Kits →`}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0B0D12]" />
            </button>

            <div className="mt-6 space-y-4">
              {!isCreatorMode && (
                <a
                  href={siteConfig.resumePdfUrl}
                  download="Jay-Porwal-Resume.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#111317] py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#FACC15] hover:text-[#0B0D12]"
                >
                  <Download className="h-4 w-4" />
                  Download Resume PDF
                </a>
              )}
              <div className="flex flex-wrap justify-between gap-3 px-2 text-xs font-medium text-[#242833]">
                <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#9A5E00]">
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
                <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#9A5E00]">
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
                <a href={siteConfig.links.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#9A5E00]">
                  Instagram <ArrowUpRight className="h-3 w-3" />
                </a>
                <a href={siteConfig.links.kreato} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-[#9A5E00]">
                  Kreato <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
