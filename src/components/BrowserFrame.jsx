function hostOf(url) {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return 'preview';
  }
}

export default function BrowserFrame({ url, className = '', children }) {
  return (
    <div className={className}>
      <div className="flex h-8 items-center gap-3 border-b border-white/5 bg-white/[0.02] px-3.5">
        <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </span>
        <span className="truncate font-mono text-[10px] leading-none text-muted">{hostOf(url)}</span>
      </div>
      {children}
    </div>
  );
}
