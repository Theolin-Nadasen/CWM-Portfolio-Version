import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Code2,
  ExternalLink,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { projects } from '../data/projects';
import { AMAZON_AUTHOR_URL, featuredBooks, KOBO_AUTHOR_URL } from '../data/books';
import { apifyActors, storefronts, youtubeChannel } from '../data/more';
import ProjectCard from '../components/ProjectCard';

const featuredProjectIds = [
  'card-squads',
  'prism-chain',
  'submora',
  'strongtower',
  'starglass',
  'pdf-builder',
];

const stats = [
  { value: '10+', label: 'Apps & tools shipped', color: 'text-gold' },
  { value: '17', label: 'Books published', color: 'text-ember' },
  { value: '3', label: 'Apify Actors live', color: 'text-cyan' },
  { value: '1.4k+', label: 'Etsy sales', color: 'text-gold' },
];

const shelfBooks = featuredBooks.slice(0, 6);

export default function Home() {
  const featuredProjects = featuredProjectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <div className="overflow-hidden pt-[68px]">
      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full bg-gold/[0.11] blur-[110px]" />
          <div className="absolute -left-40 top-1/3 h-[360px] w-[360px] rounded-full bg-ember/[0.09] blur-[110px]" />
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        </div>

        <div className="wrap relative grid gap-14 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-24">
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.05s' }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-300">
                Open to remote work &amp; collaborations
              </span>
            </div>

            <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]">
              I build apps, tools &amp;{' '}
              <span className="text-gradient">stories.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              I&apos;m <span className="font-medium text-slate-200">Theo</span> — a full-stack developer and
              creator from South Africa. I ship mobile apps, web tools and games, publish cozy fantasy and
              romance novels, and build AI and automation tools on Apify.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/projects" className="btn-gold group">
                Explore my work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/books" className="btn-ghost group">
                <BookOpen className="h-4 w-4" />
                Browse books
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Code2 className="h-3.5 w-3.5 text-gold" /> Full-stack developer
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-ember" /> App &amp; game builder
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-gold" /> Author of 17 books
              </span>
            </div>
          </div>

          {/* Hero card */}
          <div className="relative mx-auto w-full max-w-lg animate-fade-up opacity-0 lg:max-w-none" style={{ animationDelay: '0.2s' }}>
            <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-gold/10 via-transparent to-ember/10 blur-2xl" />

            <div className="card relative overflow-hidden p-1.5 shadow-card">
              <div className="rounded-[14px] bg-ink-950/95">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-ember/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">theo.ts</span>
                  <span className="font-mono text-[10px] text-emerald-400/90">● shipping</span>
                </div>

                <pre className="overflow-x-auto p-5 font-mono text-[11.5px] leading-6 text-slate-300 sm:text-[12.5px]">
                  <code>
                    <span className="text-violet">const</span> <span className="text-cyan">theo</span> = {'{'}
                    {'\n'}  <span className="text-slate-400">name</span>: <span className="text-gold-soft">&apos;Theolin Nadasen&apos;</span>,
                    {'\n'}  <span className="text-slate-400">role</span>: <span className="text-gold-soft">&apos;Full-stack developer&apos;</span>,
                    {'\n'}  <span className="text-slate-400">base</span>: <span className="text-gold-soft">&apos;South Africa&apos;</span>,
                    {'\n'}  <span className="text-slate-400">builds</span>: [<span className="text-gold-soft">&apos;apps&apos;</span>, <span className="text-gold-soft">&apos;games&apos;</span>, <span className="text-gold-soft">&apos;tools&apos;</span>, <span className="text-gold-soft">&apos;books&apos;</span>],
                    {'\n'}  <span className="text-slate-400">currently</span>: <span className="text-gold-soft">&apos;shipping on Apify &amp; writing&apos;</span>,
                    {'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>
            </div>

            <div className="absolute -left-4 -top-5 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-ink-900/90 px-4 py-3 shadow-card backdrop-blur-md sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <BookOpen className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">17 books</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Published &amp; counting</p>
              </div>
            </div>

            <div className="absolute -right-4 -top-5 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-ink-900/90 px-4 py-3 shadow-card backdrop-blur-md sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan/10 text-cyan">
                <Boxes className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">3 Apify Actors</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Live on the Store</p>
              </div>
            </div>

            <div className="absolute -bottom-6 right-8 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-ink-900/90 px-4 py-3 shadow-card backdrop-blur-md sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ember/10 text-ember">
                <ShoppingBag className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">1.4k+ sales</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Etsy · 4.5★</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="wrap relative -mt-2 pb-4 sm:-mt-4">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-6 py-6 text-center sm:py-7 ${
                index % 2 === 1 ? 'border-l border-white/[0.06]' : ''
              } ${index >= 2 ? 'border-t border-white/[0.06] md:border-t-0' : ''} ${
                index > 0 ? 'md:border-l md:border-white/[0.06]' : ''
              }`}
            >
              <div className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${stat.color}`}>
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs text-slate-400 sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="wrap py-20 sm:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Apps, games &amp; tools
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Shipped products on Google Play, the web and Wear OS — built for real people, from offline PDF
              utilities to full games and watch faces.
            </p>
          </div>
          <Link
            to="/projects"
            className="group inline-flex shrink-0 items-center gap-1.5 font-display text-sm font-medium text-gold transition-colors hover:text-gold-soft"
          >
            View all projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Books shelf */}
      <section className="wrap pb-20 sm:pb-24">
        <div className="card relative overflow-hidden p-6 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gold/[0.1] blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-ember/[0.08] blur-[90px]" />

          <div className="relative grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
            <div>
              <p className="eyebrow">Books</p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Stories from <span className="text-gradient">other worlds</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Cozy isekai fantasy, slow-burn romance and gothic mysteries — seventeen novels and novellas
                written as Theolin Nadasen and published wide.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/books" className="btn-gold group">
                  Explore all books
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href={AMAZON_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  Amazon
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href={KOBO_AUTHOR_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  Kobo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
              {shelfBooks.map((book, index) => (
                <Link
                  key={book.id}
                  to={`/books#${book.id}`}
                  className="group relative block overflow-hidden rounded-lg shadow-[0_18px_30px_-14px_rgba(0,0,0,0.9)] ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-glow-gold"
                  style={{ marginTop: index % 2 === 1 ? '1.25rem' : 0 }}
                  aria-label={`${book.title} — view book`}
                >
                  <img
                    src={book.cover}
                    alt={`${book.title} cover`}
                    loading="lazy"
                    className="aspect-[2/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Apify Actors */}
      <section className="wrap pb-20 sm:pb-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">New frontier · Apify</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              AI tools &amp; automations
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Serverless Actors on the Apify Store — hosted tools anyone can run from the Console, an API or
              an AI agent over MCP.
            </p>
          </div>
          <a
            href="https://apify.com/accountable_neighbor_jpt"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-1.5 font-display text-sm font-medium text-gold transition-colors hover:text-gold-soft"
          >
            Apify profile
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {apifyActors.map((actor, index) => (
            <a
              key={actor.title}
              href={actor.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover group flex flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 text-gold">
                  {index === 0 ? (
                    <Sparkles className="h-5 w-5" />
                  ) : index === 1 ? (
                    <BookOpen className="h-5 w-5" />
                  ) : (
                    <Boxes className="h-5 w-5" />
                  )}
                </span>
                <ExternalLink className="h-4 w-4 text-slate-500 transition-colors group-hover:text-gold" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white transition-colors group-hover:text-gold">
                {actor.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{actor.description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {actor.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* YouTube */}
      <section className="wrap pb-20 sm:pb-24">
        <a
          href={youtubeChannel.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/60 p-6 transition-all duration-300 hover:border-[#FF0033]/50 hover:shadow-[0_0_70px_-24px_rgba(255,0,51,0.6)] sm:p-10"
        >
          <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[#FF0033]/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-ember/[0.1] blur-[100px]" />

          <div className="relative grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF0033] text-white shadow-[0_0_36px_-8px_rgba(255,0,51,0.8)] transition-transform duration-300 group-hover:scale-105">
              <Youtube className="h-8 w-8" />
            </span>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ember">
                On YouTube · {youtubeChannel.handle}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {youtubeChannel.name}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                {youtubeChannel.description}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div className="text-left lg:text-right">
                <div className="font-display text-3xl font-bold tracking-tight text-white">
                  {youtubeChannel.subscribers}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Main channel
                </div>
              </div>
              <span className="btn-gold group/btn">
                Watch on YouTube
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </span>
            </div>
          </div>
        </a>
      </section>

      {/* Storefronts */}
      <section className="wrap pb-20 sm:pb-24">
        <div className="mb-10">
          <p className="eyebrow">Beyond code</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Storefronts
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            The shops behind the products — streamer audio packs, widgets and digital assets for creators.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {storefronts.map((store) => (
            <div key={store.name} className="card card-hover flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-white">{store.name}</h3>
                {store.stat && (
                  <span className="shrink-0 rounded-full border border-gold/20 bg-gold/[0.08] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-gold">
                    {store.stat}
                  </span>
                )}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{store.description}</p>
              <a
                href={store.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
              >
                {store.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="wrap pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/[0.1] via-ink-900 to-ember/[0.1] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/15 blur-[90px]" />
          <div className="relative">
            <p className="eyebrow">Let&apos;s build something</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Have an idea you want built?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              I&apos;m open to freelance work, interesting collaborations and hard problems. Tell me what
              you&apos;re imagining.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="mailto:nadasentheolin@gmail.com"
                className="btn-gold group w-full sm:w-auto"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <Link to="/about" className="btn-ghost w-full sm:w-auto">
                More about me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
