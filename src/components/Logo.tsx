import { Link } from 'react-router-dom';

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="Code With Me — home">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-soft via-gold to-ember text-ink-950 shadow-[0_0_26px_-6px_rgba(255,209,102,0.7)]">
        <span className="font-mono text-[13px] font-semibold tracking-tighter">&gt;_</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-tight text-white transition-colors group-hover:text-gold">
          Code With Me
        </span>
        {!compact && (
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">
            Theolin Nadasen
          </span>
        )}
      </span>
    </Link>
  );
}
