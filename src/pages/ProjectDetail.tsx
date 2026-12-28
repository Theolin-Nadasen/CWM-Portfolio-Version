import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, ExternalLink, FileText, Shield } from 'lucide-react';
import { getProjectById } from '../data/projects';
import { getProjectCategory, isPlayStoreUrl } from '../lib/projects';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = getProjectById(id || '');

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 pt-[68px]">
        <div className="card max-w-md p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">404</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-white">Project not found</h1>
          <p className="mt-2 text-sm text-slate-400">
            The project you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-soft"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>
        </div>
      </div>
    );
  }

  const category = getProjectCategory(project);

  return (
    <div className="pt-[68px]">
      <div className="wrap py-10 sm:py-14">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="transition-colors hover:text-gold">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/projects" className="transition-colors hover:text-gold">
            Projects
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gold">{project.name}</span>
        </nav>

        {/* Header */}
        <div className="mt-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to projects
          </Link>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">{category}</p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {project.name}
              </h1>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold group shrink-0"
              >
                <ExternalLink className="h-4 w-4" />
                {isPlayStoreUrl(project.externalUrl) ? 'View on Google Play' : 'Visit live site'}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>

        {/* Main image */}
        <div className="card relative mt-10 overflow-hidden">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/[0.12] blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-ember/[0.09] blur-[90px]" />
          <div className="relative flex items-center justify-center bg-gradient-to-br from-ink-700/60 via-ink-850 to-ink-950 px-6 py-10 sm:px-12 sm:py-14">
            <img
              src={project.image}
              alt={`${project.name} icon`}
              className="max-h-[320px] w-auto max-w-full rounded-[28px] object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)]"
            />
          </div>
        </div>

        {/* Content */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_0.85fr]">
          <div className="space-y-8">
            {project.detailContent?.overview && (
              <section className="card p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-white">Overview</h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.detailContent.overview}
                </p>
              </section>
            )}

            {project.detailContent?.features && project.detailContent.features.length > 0 && (
              <section className="card p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-white">Key features</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.detailContent.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.detailContent?.technologies && project.detailContent.technologies.length > 0 && (
              <section className="card p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold text-white">Technologies used</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.detailContent.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="card p-6">
              <h3 className="font-display text-lg font-semibold text-white">Quick info</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">Type</dt>
                  <dd className="text-gold">{project.tags[0]}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">Category</dt>
                  <dd className="text-slate-200">{category}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-400">Status</dt>
                  <dd className="inline-flex items-center gap-1.5 text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live
                  </dd>
                </div>
              </dl>
            </div>

            {project.hasPrivacyPolicy && (
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-ember" />
                  <h3 className="font-display text-lg font-semibold text-white">Privacy</h3>
                </div>
                <div className="mt-4">
                  {project.privacyPolicyUrl ? (
                    <a
                      href={project.privacyPolicyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
                    >
                      View Privacy Policy
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : project.detailContent?.privacyPolicy ? (
                    <Link
                      to={`/projects/${project.id}/privacy`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
                    >
                      View Privacy Policy
                      <ArrowRightIcon />
                    </Link>
                  ) : null}
                </div>
              </div>
            )}

            {project.hasTermsOfService && (
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-gold" />
                  <h3 className="font-display text-lg font-semibold text-white">Terms</h3>
                </div>
                <div className="mt-4">
                  {project.termsOfServiceUrl ? (
                    <a
                      href={project.termsOfServiceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
                    >
                      View Terms of Service
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : project.detailContent?.termsOfService ? (
                    <Link
                      to={`/projects/${project.id}/terms`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
                    >
                      View Terms of Service
                      <ArrowRightIcon />
                    </Link>
                  ) : null}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}

function ArrowRightIcon() {
  return <ArrowLeft className="h-4 w-4 rotate-180" />;
}
