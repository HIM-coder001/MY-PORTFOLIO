import { siteConfig } from '../data/siteConfig.js';

export default function HowIWork() {
  return (
    <section id="how-i-work" className="animate-on-scroll section-pad border-t border-border-muted">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-2xl sm:mb-12">
          <p className="section-label">04 / How I work</p>
          <h2 className="section-title">Engineering habits</h2>
          <p className="section-subtitle">{siteConfig.principlesIntro}</p>
        </header>

        <ol className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
          {siteConfig.principles.map((principle, index) => (
            <li key={principle.title} className="bg-bg-card p-6 sm:p-7">
              <span className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white sm:text-xl">{principle.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{principle.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
