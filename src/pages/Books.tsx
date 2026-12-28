import { ArrowUpRight, BookOpen } from 'lucide-react';
import {
  AMAZON_AUTHOR_URL,
  bookSeries,
  GOODREADS_AUTHOR_URL,
  KOBO_AUTHOR_URL,
  standaloneBooks,
} from '../data/books';
import BookCard from '../components/BookCard';

export default function Books() {
  return (
    <div className="pt-[68px]">
      <section className="relative overflow-hidden border-b border-white/[0.05]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-72 w-[620px] -translate-x-1/2 rounded-full bg-gold/[0.09] blur-[110px]" />
          <div className="absolute right-1/4 top-24 h-56 w-56 rounded-full bg-ember/[0.08] blur-[90px]" />
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        </div>
        <div className="wrap relative py-16 text-center sm:py-20">
          <p className="eyebrow inline-flex items-center gap-2">
            <BookOpen className="h-3.5 w-3.5" /> Books by Theolin Nadasen
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Stories from <span className="text-gradient">other worlds</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Cozy isekai fantasy, slow-burn romance and gothic fantasy — seventeen novels and novellas about
            ordinary people thrown into extraordinary worlds. Available on Amazon Kindle, Kobo, Apple Books,
            Barnes &amp; Noble and more.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={AMAZON_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="btn-gold group">
              Browse on Amazon
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a href={KOBO_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Kobo
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={GOODREADS_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Goodreads
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="wrap space-y-20 py-14 sm:py-20">
        {bookSeries.map((series) => (
          <section key={series.name} id={series.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Series</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {series.name}
                </h2>
                <p className="mt-2 text-sm text-slate-400">{series.description}</p>
              </div>
              <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                {series.books.length} {series.books.length === 1 ? 'book' : 'books'}
              </span>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {series.books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </section>
        ))}

        <section id="standalones">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Standalones &amp; side stories</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                More worlds to get lost in
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Standalone novels and companion stories — from a hockey team&apos;s lucky cat to a goblin
                gardener with three very important instructions.
              </p>
            </div>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
              {standaloneBooks.length} books
            </span>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {standaloneBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/[0.1] via-ink-900 to-ember/[0.1] px-6 py-12 text-center sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/15 blur-[90px]" />
          <div className="relative">
            <p className="eyebrow">Keep reading</p>
            <h2 className="mx-auto mt-3 max-w-xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              New worlds are always on the way.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Follow along on Goodreads to see what&apos;s publishing next, or browse the full catalogue on
              Amazon Kindle or Kobo.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={AMAZON_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Browse on Amazon
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={KOBO_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Kobo
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={GOODREADS_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Follow on Goodreads
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
