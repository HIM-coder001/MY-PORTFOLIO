import { siteConfig } from '../data/siteConfig.js';

function ServiceIcon({ type }) {
  const cls = 'h-5 w-5 stroke-current';

  switch (type) {
    case 'backend':
      return (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={cls} aria-hidden="true">
          <rect x="4" y="5" width="16" height="4" rx="1.5" />
          <rect x="4" y="15" width="16" height="4" rx="1.5" />
        </svg>
      );
    case 'frontend':
      return (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={cls} aria-hidden="true">
          <rect x="4" y="5" width="16" height="14" rx="2" />
          <path d="M4 9h16" />
        </svg>
      );
    case 'deployment':
      return (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M5 19l7-14 7 14H5Z" />
        </svg>
      );
    case 'performance':
      return (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M4 13a8 8 0 1 1 16 0" />
          <path d="M12 13l3-3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className={cls} aria-hidden="true">
          <rect x="4" y="12" width="4" height="8" rx="1" />
          <rect x="10" y="8" width="4" height="12" rx="1" />
          <rect x="16" y="4" width="4" height="16" rx="1" />
        </svg>
      );
  }
}

export default function HowIWork() {
  return (
    <section id="services" className="animate-on-scroll section-pad border-t border-border-muted">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-2xl sm:mb-12">
          <p className="section-label">Services</p>
          <h2 className="section-title">How I work</h2>
          <p className="section-subtitle">{siteConfig.servicesIntro}</p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {siteConfig.services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-border bg-bg-card p-5 sm:p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-soft">
                <ServiceIcon type={service.icon} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-white sm:text-lg">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-bg-secondary/40 p-5 sm:mt-8 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-soft">
            My process
          </p>
          <p className="mt-1 text-sm text-muted">{siteConfig.processIntro}</p>

          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.processSteps.map((step) => (
              <li key={step.step}>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary-soft">
                    {step.step}
                  </span>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
