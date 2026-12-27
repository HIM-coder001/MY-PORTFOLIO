import { Link, useParams } from 'react-router-dom';
import { disciplineMeta, projects } from '../data/projects.js';
import { siteConfig } from '../data/siteConfig.js';
import usePageMeta from '../hooks/usePageMeta.js';

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  usePageMeta(
    project ? `${project.title} | Joseph Maina` : 'Project not found | Joseph Maina',
    project ? project.description : 'Browse the portfolio projects by Joseph Maina.'
  );

  if (!project) {
    return (
      <main id="main-content" tabIndex={-1} className="w-full max-w-[1200px] px-5 pb-20 pt-28 sm:pt-32">
        <div className="mx-auto max-w-3xl">
          <p className="section-label">Project not found</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            That project isn't here
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Browse the project list to explore the available work.
          </p>
          <Link to="/projects" className="btn-primary mt-8 gap-2">
            <BackIcon />
            All projects
          </Link>
        </div>
      </main>
    );
  }

  const meta = disciplineMeta[project.discipline] ?? { label: 'Project', accent: 'fullstack' };

  return (
    <main id="main-content" tabIndex={-1} className="w-full max-w-[1200px] px-5 pb-20 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-white"
        >
          <BackIcon />
          All projects
        </Link>

        <header className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
            <span className={`disc-chip disc-${meta.accent}`}>{meta.label}</span>
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span>{project.type}</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
        </header>

        {project.imageUrl && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] sm:mt-10">
            <img
              src={project.imageUrl}
              alt={`${project.title} screenshot`}
              className={
                project.id === 'edulink'
                  ? 'aspect-[16/10] w-full scale-[1.06] object-cover object-center'
                  : 'aspect-[16/9] w-full object-cover object-top'
              }
            />
          </div>
        )}

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 lg:hidden">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary gap-2"
              >
                Live demo
                <ArrowIcon />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline gap-2"
              >
                Code
                <ArrowIcon />
              </a>
            )}
          </div>
        )}

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
          <div className="space-y-8">
            <section className="rounded-2xl border border-white/10 bg-bg-card p-6 sm:p-8">
              <p className="section-label">Project overview</p>
              <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">The project</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {project.description}
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-bg-card p-6 sm:p-8">
              <p className="section-label">Contribution</p>
              <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">My role &amp; implementation</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {project.role}
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-bg-card p-6 sm:p-8">
              <p className="section-label">Result</p>
              <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">Outcome</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {project.outcome}
              </p>
            </section>
          </div>

          <aside className="h-fit space-y-6 lg:sticky lg:top-28">
            <section className="rounded-2xl border border-white/10 bg-bg-card p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">Technology</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="hidden rounded-2xl border border-white/10 bg-bg-card p-6 lg:block">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h2>
              <div className="mt-4 flex flex-col gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full gap-2"
                  >
                    Live demo
                    <ArrowIcon />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline w-full gap-2"
                  >
                    Code
                    <ArrowIcon />
                  </a>
                )}
              </div>
            </section>
          </aside>
        </div>

        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border-muted pt-8 sm:flex-row">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-white">
            <BackIcon />
            Back to all projects
          </Link>
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}
          </p>
        </footer>
      </div>
    </main>
  );
}
