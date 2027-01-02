import { siteConfig } from '../data/siteConfig.js';

const facts = [
  { label: 'Based in', value: `${siteConfig.location} · open to remote` },
  { label: 'Focus', value: 'Node.js, Express, Prisma, MySQL + React' },
  { label: 'Currently', value: 'Recent graduate · open to junior roles' },
];

export default function About() {
  const paragraphs = siteConfig.aboutIntro.split(/\n\s*\n/);

  return (
    <section id="about" className="animate-on-scroll section-pad border-t border-border-muted">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="section-label">02 / About</p>
          <h2 className="section-title">Backend-first, full&#8209;stack capable.</h2>
        </div>

        <div className="text-base leading-relaxed text-white/70 sm:text-lg">
          <div className="space-y-4">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-bg-card px-4 py-3">
                <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
