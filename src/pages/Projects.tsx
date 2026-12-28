import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Boxes,
  Clapperboard,
  Code2,
  FileJson,
  Mic,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { projects } from '../data/projects';
import { apifyActors, moreBuilds, PLAY_DEVELOPER_URL } from '../data/more';
import type { BuildItem } from '../data/more';
import ProjectCard from '../components/ProjectCard';
import { getProjectCategory } from '../lib/projects';

const categories = ['All', 'Apps', 'Games', 'Watch faces', 'Web tools'] as const;
type Category = (typeof categories)[number];

const actorIcons: LucideIcon[] = [FileJson, Sparkles, BookOpen];
const buildIcons: LucideIcon[] = [Clapperboard, Mic, Code2];

function BuildCard({ item, icon: Icon }: { item: BuildItem; icon: LucideIcon }) {
  return (
    <div className="card card-hover flex h-full flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 text-gold">
          <Icon className="h-5 w-5" />
        </span>
        {item.status && (
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            {item.status}
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-lg font-semibold text-white">{item.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{item.description}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {item.tags.map((tag) => (
          <span key={tag} className="chip">
            {tag}
          </span>
        ))}
      </div>

      {item.href && (
        <div className="mt-5 border-t border-white/[0.06] pt-4">
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
          >
            {item.linkLabel || 'View project'}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<Category>('All');

  const filtered = useMemo(() => {
    if (active === 'All') return projects;
    return projects.filter((project) => getProjectCategory(project) === active);
  }, [active]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: projects.length };
    for (const project of projects) {
      const category = getProjectCategory(project);
      map[category] = (map[category] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <div className="pt-[68px]">
      <section className="relative overflow-hidden border-b border-white/[0.05]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-72 w-[560px] -translate-x-1/2 rounded-full bg-gold/[0.09] blur-[110px]" />
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        </div>
        <div className="wrap relative py-16 text-center sm:py-20">
          <p className="eyebrow">Portfolio</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Things I&apos;ve <span className="text-gradient">built</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Apps, games, watch faces and web tools — plus the AI Actors and experiments that live beyond the
            app stores.
          </p>
          <a
            href={PLAY_DEVELOPER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost mt-7 group"
          >
            <Smartphone className="h-4 w-4" />
            View developer page on Google Play
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </section>

      <div className="wrap py-12 sm:py-16">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-display text-sm font-medium transition-all ${
                  isActive
                    ? 'border-gold/40 bg-gold/[0.12] text-gold shadow-[0_0_24px_-8px_rgba(255,209,102,0.5)]'
                    : 'border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {category}
                <span className={`font-mono text-[10px] ${isActive ? 'text-gold/80' : 'text-slate-500'}`}>
                  {counts[category] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Apps & tools */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* More builds */}
        <section id="more" className="mt-20 scroll-mt-24 border-t border-white/[0.06] pt-16">
          <div className="max-w-2xl">
            <p className="eyebrow">Beyond the app stores</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              AI Actors, tools &amp; experiments
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Serverless tools published on Apify, open-source projects and the experiments that keep the
              craft sharp.
            </p>
          </div>

          <div className="mt-10">
            <div className="mb-5 flex items-center gap-3">
              <h3 className="font-display text-lg font-semibold text-white">Apify Actors</h3>
              <span className="chip">3 live</span>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {apifyActors.map((actor, index) => (
                <BuildCard key={actor.title} item={actor} icon={actorIcons[index] || Boxes} />
              ))}
            </div>
          </div>

          <div className="mt-12">
            <div className="mb-5 flex items-center gap-3">
              <h3 className="font-display text-lg font-semibold text-white">Other builds</h3>
              <span className="chip">Apps · tools · open source</span>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {moreBuilds.map((build, index) => (
                <BuildCard key={build.title} item={build} icon={buildIcons[index] || Code2} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
