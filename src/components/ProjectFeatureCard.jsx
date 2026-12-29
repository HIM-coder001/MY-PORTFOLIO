import { Link } from 'react-router-dom';
import { disciplineMeta } from '../data/projects.js';

function ArrowIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m7 7 10 10" />
      <path d="M17 7v10H7" />
    </svg>
  );
}

function ArrowRightIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function GithubIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297a12 12 0 0 0-3.79 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.5 11.5 0 0 1 6.007 0c2.292-1.553 3.297-1.23 3.297-1.23.655 1.653.243 2.874.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.628-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297" />
    </svg>
  );
}

export default function ProjectFeatureCard({ project }) {
  const meta = disciplineMeta[project.discipline] ?? { label: 'Project', accent: 'fullstack' };

  return (
    <article className="project-grid-card group relative grid overflow-hidden rounded-2xl border border-white/10 bg-bg-card lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/[0.03] lg:aspect-auto lg:min-h-[400px]">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-sm text-white/25">No screenshot yet</span>
          </div>
        )}
        <span className={`disc-chip disc-${meta.accent} absolute bottom-3 left-3`}>
          {meta.label}
        </span>
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        <p className="text-xs text-muted">{project.category}</p>

        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
            <Link
              to={`/projects/${project.id}`}
              className="rounded-sm transition-colors group-hover:text-primary-soft after:absolute after:inset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-soft"
            >
              {project.title}
            </Link>
          </h3>
          <span
            aria-hidden="true"
            className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/70 transition duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white"
          >
            <ArrowRightIcon className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-2 text-sm font-medium text-primary-soft">{project.highlight}</p>

        <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base">
          {project.description}
        </p>

        <ul
          className="mt-5 flex flex-wrap gap-1.5"
          aria-label={`Technology stack for ${project.title}`}
        >
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-white/80"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex h-10 items-center gap-2 rounded-full bg-primary py-1 pl-4 pr-1 text-xs font-semibold text-white transition hover:bg-primary-dim"
            >
              Live demo
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-bg text-white transition duration-300 group-hover/btn:rotate-[-45deg]">
                <ArrowIcon className="h-3.5 w-3.5" />
              </span>
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/code inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 text-xs font-semibold text-white/85 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <GithubIcon className="h-4 w-4 shrink-0 text-white transition-transform duration-300 group-hover/code:-rotate-12" />
              Code
            </a>
          )}
          {!project.liveUrl && !project.repoUrl && (
            <span className="text-xs text-white/40">Links coming soon</span>
          )}
        </div>
      </div>
    </article>
  );
}
