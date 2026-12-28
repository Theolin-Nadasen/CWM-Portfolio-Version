import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';
import { getProjectById } from '../data/projects';

export default function ProjectPrivacy() {
  const { id } = useParams<{ id: string }>();
  const project = getProjectById(id || '');

  if (!project || !project.hasPrivacyPolicy) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 pt-[68px]">
        <div className="card max-w-md p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">404</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-white">Not found</h1>
          <p className="mt-2 text-sm text-slate-400">
            The privacy policy you&apos;re looking for doesn&apos;t exist.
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

  return (
    <div className="pt-[68px]">
      <div className="wrap max-w-4xl py-10 sm:py-14">
        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {project.name}
        </Link>

        <header className="card relative mt-6 overflow-hidden p-6 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-ember/[0.12] blur-[90px]" />
          <div className="relative flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-ember/20 bg-ember/10 text-ember">
              <Shield className="h-6 w-6" />
            </span>
            <div>
              <p className="eyebrow">Legal · {project.name}</p>
              <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Privacy Policy
              </h1>
            </div>
          </div>
          <p className="relative mt-5 text-sm text-slate-400">
            This policy explains how {project.name} handles your information and data.
          </p>
        </header>

        <div className="card mt-6 p-6 sm:p-10">
          {project.detailContent?.privacyPolicy ? (
            <div className="space-y-8">
              {project.detailContent.privacyPolicy.split('\n\n').map((section, index) => {
                const lines = section.split('\n');
                const title = lines[0];
                const content = lines.slice(1).join('\n');

                return (
                  <section key={index}>
                    <h2 className="font-display text-lg font-semibold text-white sm:text-xl">{title}</h2>
                    {content && (
                      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                        {content}
                      </p>
                    )}
                  </section>
                );
              })}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-slate-400">Privacy policy content coming soon.</p>
          )}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-5 text-sm sm:flex-row sm:items-center">
          <p className="text-slate-400">
            Questions about this privacy policy? Email{" "}
            <a
              href="mailto:theolin.nadasen@gmail.com"
              className="font-medium text-gold transition-colors hover:text-gold-soft"
            >
              theolin.nadasen@gmail.com
            </a>
          </p>
          <Link
            to={`/projects/${project.id}/terms`}
            className="inline-flex shrink-0 items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-gold"
          >
            Terms of Service
            <ArrowLeft className="h-4 w-4 rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
