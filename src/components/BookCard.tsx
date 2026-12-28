import { ArrowUpRight } from 'lucide-react';
import { amazonSearch, type Book } from '../data/books';

export default function BookCard({ book }: { book: Book }) {
  const amazonLink = amazonSearch(`${book.title} Theolin Nadasen`);

  return (
    <article id={book.id} className="card card-hover group flex h-full scroll-mt-24 flex-col overflow-hidden">
      <a
        href={book.link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[2/3] overflow-hidden bg-ink-800"
        aria-label={`${book.title} on Kobo`}
      >
        <img
          src={book.cover}
          alt={`${book.title} book cover`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent opacity-80" />
        {book.series && book.seriesNumber && (
          <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-ink-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-gold backdrop-blur">
            Book {book.seriesNumber}
          </span>
        )}
      </a>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">{book.genre}</p>
        <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">{book.title}</h3>
        {book.subtitle && <p className="mt-1 text-xs text-slate-400">{book.subtitle}</p>}

        <p className="mt-3 text-sm leading-relaxed text-slate-400 line-clamp-4">{book.blurb}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {book.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
          <a
            href={amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
          >
            Amazon
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href={book.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-gold"
          >
            Kobo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
