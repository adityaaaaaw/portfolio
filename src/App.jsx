import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TeamSection from './components/TeamSection';
import ProjectsSection from './components/ProjectsSection';
import ToolkitSection from './components/ToolkitSection';
import NextQuestSection from './components/NextQuestSection';
import GamePreviewSection from './components/GamePreviewSection';
import Footer from './components/Footer';
import PixelDashPage from './components/PixelDashPage';

export default function App() {
  const [collectedIds, setCollectedIds] = useState(['react', 'framer']);
  const [pathname, setPathname] = useState(() => window.location.pathname || '/');

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleToggleCollect = (id) => {
    setCollectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (pathname === '/game') {
    return <PixelDashPage onNavigate={navigate} />;
  }

  return (
    <div className="app-shell">
      <Navbar collectedCount={collectedIds.length} onPlayGame={navigate} />
      <main>
        <HeroSection />
        <GamePreviewSection onPlayGame={navigate} />
        <TeamSection />
        <ProjectsSection />
        <ToolkitSection
          collectedIds={collectedIds}
          onToggleCollect={handleToggleCollect}
        />
        <NextQuestSection />
      </main>
      <Footer />
    </div>
  );
}
