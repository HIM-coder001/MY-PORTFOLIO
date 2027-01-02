import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { siteConfig } from '../data/siteConfig.js';
import ContactFooter from '../components/ContactFooter.jsx';
import ProjectIndexRow from '../components/ProjectIndexRow.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  );
}

const fullstackCount = projects.filter((project) => project.discipline === 'fullstack').length;
const liveCount = projects.filter((project) => project.liveUrl).length;
const repoCount = projects.filter((project) => project.repoUrl).length;

const summary = [
  { label: 'Scope', value: `${fullstackCount} full-stack, ${projects.length - fullstackCount} frontend builds` },
  { label: 'Automated tests', value: '195 across Edu Link and Expense Tracker' },
  { label: 'Shipped', value: `${liveCount} live demos, ${repoCount} repos` },
];

export default function ProjectsPage() {
  usePageMeta(
    'Projects | Joseph Maina',
    'Full-stack and frontend projects by Joseph Maina, built with React, Node.js, Express, and MongoDB, with live demos and source code.'
  );

  return (
    <>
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

          <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {summary.map((item) => (
              <div key={item.label} className="bg-bg-card px-4 py-3">
                <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">{item.label}</dt>
                <dd className="mt-1 text-sm font-medium text-white">{item.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="sr-only">Project list</h2>
          <ol className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-bg-card">
            {projects.map((project, index) => (
              <ProjectIndexRow key={project.id} project={project} index={index} />
            ))}
          </ol>
        </div>
      </main>
      <ContactFooter />
    </>
  );
}
