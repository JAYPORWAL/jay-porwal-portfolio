import { useEffect, useState, useCallback, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { CreatorSideTab } from './components/ui/CreatorSideTab';
import { HeroSection } from './components/sections/HeroSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { GitHubProjectsSection } from './components/sections/GitHubProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

const CreatorSection = lazy(() =>
  import('./components/sections/CreatorSection').then((m) => ({
    default: m.CreatorSection,
  }))
);
const KreatoResourcesSection = lazy(() =>
  import('./components/sections/KreatoResourcesSection').then((m) => ({
    default: m.KreatoResourcesSection,
  }))
);

type SpaceMode = 'portfolio' | 'creator';

const PORTFOLIO_SECTIONS = ['home', 'experience', 'projects', 'skills', 'contact'];

function readInitialMode(): SpaceMode {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'creator' || hash === 'resources') return 'creator';
  return 'portfolio';
}

export default function App() {
  const [mode, setMode] = useState<SpaceMode>(readInitialMode);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      const nextMode = readInitialMode();
      setMode(nextMode);
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (nextMode === 'portfolio' && PORTFOLIO_SECTIONS.includes(hash) && hash !== 'home') {
        requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Lightweight live Scroll-Spy for the single-page engineering portfolio
  useEffect(() => {
    if (mode !== 'portfolio') return;

    const computeActive = () => {
      if (window.scrollY < 160) {
        setActiveSection('home');
        return;
      }
      const marker = window.scrollY + Math.min(240, window.innerHeight * 0.35);
      let current = 'home';
      for (const id of ['experience', 'projects', 'skills', 'contact']) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top + window.scrollY <= marker) {
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    computeActive();
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        computeActive();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [mode]);

  const navigateTo = useCallback(
    (id: string) => {
      if (id === 'creator' || id === 'resources') {
        setMode('creator');
        window.history.pushState(null, '', '#creator');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (mode === 'creator') {
        setMode('portfolio');
        setActiveSection(id);
        window.history.pushState(null, '', id === 'home' ? '#' : `#${id}`);
        if (id === 'home') {
          window.scrollTo({ top: 0, behavior: 'auto' });
          return;
        }
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }

      if (id === 'home') {
        setActiveSection('home');
        window.history.pushState(null, '', '#');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(id);
        window.history.pushState(null, '', `#${id}`);
      }
    },
    [mode]
  );

  const isCreatorMode = mode === 'creator';

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F6F4EE] text-[#111317]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-[#FACC15] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#111317]"
      >
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateTo}
        onOpenResume={() => setResumeOpen(true)}
        isCreatorMode={isCreatorMode}
      />

      <CreatorSideTab
        isCreatorMode={isCreatorMode}
        onToggle={() => navigateTo(isCreatorMode ? 'home' : 'creator')}
      />

      <main id="main-content" className="flex-1 overflow-x-clip">
        {isCreatorMode ? (
          <Suspense
            fallback={
              <div className="flex min-h-[70vh] items-center justify-center font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9A5E00]">
                Loading Creator Space...
              </div>
            }
          >
            <div className="pt-20">
              <CreatorSection />
              <KreatoResourcesSection />
            </div>
          </Suspense>
        ) : (
          <>
            <HeroSection
              onNavigate={navigateTo}
              onOpenResume={() => setResumeOpen(true)}
            />
            <ExperienceSection onOpenCreator={() => navigateTo('creator')} />
            <GitHubProjectsSection />
            <SkillsSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onBackToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
