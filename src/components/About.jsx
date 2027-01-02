import { siteConfig } from '../data/siteConfig.js';

const profile = [
  { label: 'Location', value: `${siteConfig.location} · EAT (UTC+3) · open to remote` },
  { label: 'Education', value: 'Recent graduate, 2026' },
  { label: 'Looking for', value: 'Junior full-stack roles and freelance work' },
  { label: 'Next up', value: 'Durable job queues, browser tests on payment callbacks, and budgets with recurring entries' },
];

const [firstParagraph, ...restParagraphs] = siteConfig.aboutIntro.split(/\n\s*\n/);
const leadEnd = firstParagraph.indexOf('. ');
const lead = leadEnd === -1 ? firstParagraph : firstParagraph.slice(0, leadEnd + 1);
const leadRest = leadEnd === -1 ? '' : firstParagraph.slice(leadEnd + 2);

export default function About() {
  return (
    <section id="about" className="animate-on-scroll section-pad border-t border-border-muted">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-2xl sm:mb-12">
          <p className="section-label">02 / About</p>
          <h2 className="section-title">From schema to screen.</h2>
        </header>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          <div>
            <p className="max-w-2xl font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl lg:text-[1.75rem]">
              {lead}
            </p>
            <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-white/70 sm:text-lg">
              {leadRest && <p>{leadRest}</p>}
              {restParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="overflow-hidden rounded-2xl border border-white/10 bg-bg-card">
              {profile.map((row, index) => (
                <div key={row.label} className={index > 0 ? 'border-t border-white/10 px-5 py-4' : 'px-5 py-4'}>
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">{row.label}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-white">{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
