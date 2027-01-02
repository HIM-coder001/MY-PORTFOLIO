import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { siteConfig } from '../data/siteConfig.js';
import ProjectFeatureCard from '../components/ProjectFeatureCard.jsx';
import ProjectGridCard from '../components/ProjectGridCard.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  );
}

export default function ProjectsPage() {
  const [featured, ...rest] = projects;

  usePageMeta(
    'Projects | Joseph Maina',
    'Full-stack and frontend projects by Joseph Maina, built with React, Node.js, Express, and MongoDB, with live demos and source code.'
  );

  return (
    <main id="main-content" tabIndex={-1} className="w-full max-w-[1200px] px-5 pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-white"
        >
          <BackIcon />
          Back to home
        </Link>

        <header className="mt-6 max-w-2xl">
          <p className="section-label">Portfolio / {projects.length} projects</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Projects
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {siteConfig.projectsIntro}
          </p>
        </header>

        <h2 className="sr-only">Project list</h2>
        <div className="mt-10">
          <ProjectFeatureCard project={featured} />
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {rest.map((project) => (
              <ProjectGridCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Slim footer */}
        <footer className="mt-20 flex flex-col items-center gap-4 border-t border-border-muted pt-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}. Built with React &amp; Tailwind CSS.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a href={`mailto:${siteConfig.email}`} className="text-muted transition hover:text-white">Email</a>
            <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer" className="text-muted transition hover:text-white">GitHub</a>
            <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-muted transition hover:text-white">LinkedIn</a>
          </div>
        </footer>
      </div>
    </main>
  );
}
