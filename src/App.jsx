import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ScheduleButton from './components/ScheduleButton.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';

export default function App() {
  const location = useLocation();

  // Reveal-on-scroll for whichever route is mounted.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document
      .querySelectorAll('.animate-on-scroll:not(.is-visible)')
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [location.pathname]);

  // Scroll management on route change: land below the fixed navbar, or jump to a
  // requested section (from route state or the URL hash) when arriving from another route.
  useEffect(() => {
    const target = location.state?.scrollTo ?? location.hash.replace('#', '');
    if (target) {
      const el = document.getElementById(target);
      if (!el) return;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.state, location.hash]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="noise-overlay" aria-hidden="true" />
      <div className="relative z-0 flex min-h-svh flex-col items-center bg-bg text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ScheduleButton />
      </div>
    </>
  );
}
