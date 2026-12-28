import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import type { Project } from '../data/projects';
import { getProjectCategory, isPlayStoreUrl } from '../lib/projects';

export default function ProjectCard({ project }: { project: Project }) {
  const category = getProjectCategory(project);

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-white/[0.05] bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
        <img
          src={project.image}
          alt={`${project.name} icon`}
          loading="lazy"
          className="relative h-28 w-28 rounded-2xl object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink-950/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300 backdrop-blur">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-gold">
            {project.name}
          </h3>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-400 line-clamp-3">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          {project.hasDetailPage ? (
            <Link
              to={`/projects/${project.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
            >
              Learn more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ) : (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
            >
              Visit project
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}

          {project.hasDetailPage && project.externalUrl && (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-gold/40 hover:text-gold"
            >
              {isPlayStoreUrl(project.externalUrl) ? 'Google Play' : 'Visit site'}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
