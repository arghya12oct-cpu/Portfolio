import { useState } from 'react';
import ScrollProgress from './components/ScrollProgress';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Startup from './components/Startup';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import WhyGDG from './components/WhyGDG';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <div className="relative min-h-screen bg-page text-text-body font-sans selection:bg-accent-primary/20 selection:text-accent-soft">
      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* Interactive Cursor Follow Glow (Desktop only) */}
      <CursorGlow />

      {/* Sticky Glassmorphism Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Education />
        <Projects onOpenModal={handleOpenModal} />
        <Startup onOpenModal={handleOpenModal} />
        <Skills />
        <Certifications />
        <Achievements />
        <WhyGDG />
        <Contact />
      </main>

      {/* Footer & Back to top button */}
      <Footer />

      {/* Interactive Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={handleCloseModal}
      />
    </div>
  );
}
