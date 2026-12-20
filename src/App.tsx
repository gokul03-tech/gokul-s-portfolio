import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Achievements from './components/sections/Achievements';
import Certifications from './components/sections/Certifications';
import About from './components/sections/About';
import GitHubActivity from './components/sections/GitHubActivity';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import MouseGlow from './components/sections/MouseGlow';
import ScrollProgress from './components/sections/ScrollProgress';

const Scene = lazy(() => import('./components/3d/Scene'));

type Theme = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <ScrollProgress />
      <MouseGlow />
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <div className="content-wrapper">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Experience />
          <Achievements />
          <Certifications />
          <About />
          <GitHubActivity />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
