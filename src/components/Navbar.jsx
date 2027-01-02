import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig.js';

const navLinks = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const sectionOrder = ['hero', 'projects', 'about', 'skills', 'how-i-work', 'contact'];

export function scrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}

function HomeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="relative z-10"
      aria-hidden="true"
    >
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  );
}

export default function Navbar() {
  const [activeId, setActiveId] = useState('hero');
  const location = useLocation();
  const onHome = location.pathname === '/';
  const onProjects = location.pathname.startsWith('/projects');

  useEffect(() => {
    if (!onHome) {
      setActiveId(onProjects ? 'projects' : '');
      return undefined;
    }

    const sectionIds = sectionOrder;

    function updateActiveSection() {
      const threshold = window.innerHeight * 0.3;
      const currentPosition = window.scrollY + threshold;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= currentPosition) current = id;
      }

      setActiveId((prev) => (prev === current ? prev : current));
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [onHome, onProjects, location.pathname]);

  function handleLinkClick(event, to, sectionId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }

    if (sectionId && onHome) {
      event.preventDefault();
      scrollTo(sectionId);
      window.history.replaceState(null, '', `/#${sectionId}`);
      return;
    }

    if (to === '/' && onHome) {
      event.preventDefault();
      scrollTo('hero');
      window.history.replaceState(null, '', '/');
      return;
    }

    if (to === '/projects' && location.pathname === '/projects') {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4 sm:px-6 sm:pt-6">
      <nav
        className="pointer-events-auto flex h-12 w-full max-w-sm items-center justify-center rounded-full border border-white/[0.04] px-1 backdrop-blur-[11px] sm:h-14 sm:w-auto sm:max-w-[calc(100vw-48px)] sm:px-1.5"
        style={{ backgroundColor: 'rgba(28, 28, 28, 0.62)' }}
        aria-label="Main navigation"
      >
        <div className="flex w-full items-center justify-between sm:w-auto sm:justify-center">
          <Link
            to="/"
            onClick={(event) => handleLinkClick(event, '/')}
            className={`relative flex shrink-0 items-center justify-center rounded-full px-3 py-2.5 transition-colors duration-300 max-[359px]:px-1 sm:px-4 sm:py-3 ${
              activeId === 'hero' ? 'text-gray-900' : 'text-white hover:text-gray-300'
            }`}
            aria-label="Home"
            aria-current={activeId === 'hero' ? 'page' : undefined}
          >
            {activeId === 'hero' && (
              <motion.span
                layoutId="activeNav"
                className="absolute inset-0 rounded-full bg-white"
                style={{ zIndex: -1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                aria-hidden="true"
              />
            )}
            <HomeIcon />
          </Link>

          {navLinks.map((link) => (
            <Link
              key={link.id}
              to={link.id === 'projects' ? '/projects' : `/#${link.id}`}
              onClick={(event) =>
                handleLinkClick(event, link.id === 'projects' ? '/projects' : '/', link.id === 'projects' ? undefined : link.id)
              }
              className={`relative flex shrink-0 items-center justify-center rounded-full px-3 py-2.5 text-xs font-medium transition-colors duration-300 max-[359px]:px-1 sm:px-4 sm:py-3 sm:text-sm ${
                activeId === link.id ? 'text-gray-900' : 'text-white hover:text-gray-300'
              }`}
              aria-current={activeId === link.id ? 'page' : undefined}
            >
              {activeId === link.id && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-full bg-white"
                  style={{ zIndex: -1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          ))}

          {siteConfig.resumeUrl && (
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative ml-1 hidden shrink-0 items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dim sm:inline-flex"
            >
              Resume
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}
