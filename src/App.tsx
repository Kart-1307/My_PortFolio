import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ContactSection } from './components/ContactFooter';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumePage } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Karthikeyan S — Portfolio & Resume',
  '/experience': 'Experience — Karthikeyan S',
  '/projects': 'Projects — Karthikeyan S',
  '/skills': 'Skills — Karthikeyan S',
  '/education': 'Education & Certifications — Karthikeyan S',
  '/contact': 'Contact — Karthikeyan S',
  '/resume': 'Printable Resume — Karthikeyan S',
};

function ScrollAndTitleManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = ROUTE_TITLES[pathname] ?? 'Karthikeyan S — Portfolio & Resume';
  }, [pathname]);

  return null;
}

export function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <ScrollAndTitleManager />
      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HeroSection />} />
          <Route path="/experience" element={<ExperienceSection />} />
          <Route path="/projects" element={<ProjectsSection />} />
          <Route path="/skills" element={<SkillsSection />} />
          <Route path="/education" element={<CredentialsSection />} />
          <Route path="/contact" element={<ContactSection />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
