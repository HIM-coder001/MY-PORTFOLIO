import { Link } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { siteConfig } from '../data/siteConfig.js';
import Avatar from './Avatar.jsx';

function ArrowIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function SocialIcon({ name }) {
  if (name === 'github') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12 .297a12 12 0 0 0-3.79 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.5 11.5 0 0 1 6.007 0c2.292-1.553 3.297-1.23 3.297-1.23.655 1.653.243 2.874.12 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.628-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297" />
      </svg>
    );
  }

  if (name === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.85-3.037-1.852 0-2.135 1.445-2.135 2.939v5.667H9.354V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124m1.782 13.019H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </svg>
  );
}

const recentProjects = projects.slice(0, 3);

export default function Hero() {
  return (
    <section id="hero" className="relative -mt-24 px-4 pb-14 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8 lg:pb-20 lg:pt-32">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.75fr)] lg:gap-14">
        <div>
          <p className="section-label">
            {siteConfig.title}
            <span aria-hidden="true" className="mx-2 text-white/25">/</span>
            <span className="text-muted">{siteConfig.location}</span>
          </p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
            I build web apps <span className="text-primary-soft">from the database up.</span>
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            {siteConfig.heroDescription}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
            {siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition hover:bg-primary-dim sm:h-[52px] sm:px-8"
              >
                <ExternalIcon />
                View CV
              </a>
            )}
            <Link
              to="/projects"
              className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition-all sm:h-[52px] sm:px-8 ${
                siteConfig.resumeUrl
                  ? 'border border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10'
                  : 'bg-primary hover:bg-primary-dim'
              }`}
            >
              View work
              <ArrowIcon />
            </Link>
            {!siteConfig.resumeUrl && (
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-all hover:border-white/40 hover:bg-white/10 sm:h-[52px] sm:px-8"
              >
                Email me
              </a>
            )}
          </div>

          <ul
            aria-label="Recent work"
            className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3"
          >
            {recentProjects.map((project) => (
              <li key={project.id} className="bg-bg-card">
                <Link
                  to={`/projects/${project.id}`}
                  className="group flex h-full flex-col px-4 py-3 transition-colors hover:bg-white/[0.05]"
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-primary-soft">
                    {project.metric}
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-2 text-sm font-semibold text-white">
                    <span className="transition-colors group-hover:text-primary-soft">{project.title}</span>
                    <ArrowIcon className="h-3.5 w-3.5 shrink-0 text-white/40 transition duration-300 group-hover:translate-x-0.5 group-hover:text-white" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex items-center gap-2 sm:mt-8" role="group" aria-label="Social links">
            {siteConfig.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={link.label}
                title={link.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <SocialIcon name={link.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="order-first mx-auto w-full max-w-xs sm:max-w-sm lg:order-none lg:mx-0 lg:max-w-none">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-2xl">
            <div className="aspect-square w-full">
              <Avatar />
            </div>
            <div className="flex h-11 items-center gap-2.5 border-t border-white/10 bg-white/[0.02] px-4">
              <span className="h-2 w-2 shrink-0 rounded-full bg-primary-soft" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">
                {siteConfig.availability}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
