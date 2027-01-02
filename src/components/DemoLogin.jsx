import { useState } from 'react';

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

export default function DemoLogin({ demo, liveUrl, title }) {
  const [copied, setCopied] = useState(null);

  async function copy(field, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      setTimeout(() => setCopied((current) => (current === field ? null : current)), 2000);
    } catch {
      setCopied(null);
    }
  }

  const rows = [
    { field: 'email', label: 'Email', value: demo.email },
    { field: 'password', label: 'Password', value: demo.password },
  ];

  return (
    <section className="mt-8 rounded-2xl border border-primary/30 bg-bg-card p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="section-label">Demo account / {demo.role}</p>
          <h2 className="mt-2 text-lg font-bold text-white sm:text-xl">Try {title} without signing up</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{demo.note}</p>
        </div>
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary shrink-0 gap-2">
            Open live demo
            <ArrowIcon />
          </a>
        )}
      </div>

      <dl className="mt-5 grid gap-3 sm:grid-cols-2">
        {rows.map((row) => (
          <div
            key={row.field}
            className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
          >
            <div className="min-w-0">
              <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">{row.label}</dt>
              <dd className="mt-1 truncate font-mono text-sm text-white">{row.value}</dd>
            </div>
            <button
              type="button"
              onClick={() => copy(row.field, row.value)}
              className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 text-xs font-medium text-white/85 transition hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {copied === row.field ? <CheckIcon /> : <CopyIcon />}
              {copied === row.field ? 'Copied' : 'Copy'}
              <span className="sr-only"> {row.label.toLowerCase()}</span>
            </button>
          </div>
        ))}
      </dl>
    </section>
  );
}
