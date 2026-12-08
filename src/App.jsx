import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TeamSection from './components/TeamSection';
import ProjectsSection from './components/ProjectsSection';
import ToolkitSection from './components/ToolkitSection';
import NextQuestSection from './components/NextQuestSection';
import Footer from './components/Footer';

export default function App() {
  const [collectedIds, setCollectedIds] = useState(['react', 'framer']);

  const handleToggleCollect = (id) => {
    setCollectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="app-shell">
      <Navbar collectedCount={collectedIds.length} />
      <main>
        <HeroSection />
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
