import {
  BookOpen,
  Bot,
  Code2,
  Database,
  Gamepad2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Smartphone,
  Sparkles,
  Twitter,
  Youtube,
} from 'lucide-react';
import { PLAY_DEVELOPER_URL } from '../data/more';

const highlights = [
  {
    label: 'YouTube',
    title: 'Code With Me — CWM-Theo',
    text: 'My main channel on coding indie games, building software and creating digital assets — almost 3,000 subscribers and growing.',
  },
  {
    label: 'Apps & games',
    title: '10+ products shipped',
    text: 'Android apps, Wear OS watch faces, games and web utilities — built, released and maintained on Google Play and the web.',
  },
  {
    label: 'Past product',
    title: 'Gemini Coder',
    text: 'An AI wrapper extension for VS Code, listed on the VS Code Marketplace with licence keys sold on Gumroad.',
  },
  {
    label: 'Streamer brand',
    title: 'ChromaTone Media',
    text: 'Voice-alert packs, music packs and interactive widgets for streamers — 1.4k+ sales and 4.5★ on Etsy.',
  },
  {
    label: 'Books',
    title: '17 published titles',
    text: 'Cozy isekai fantasy, slow-burn romance and gothic fantasy, published wide as Theolin Nadasen.',
  },
  {
    label: 'Apify Store',
    title: '3 live Actors',
    text: 'Excel to JSON, Markdown & HTML to PDF, and an Apple Books niche analyzer — billed per result.',
  },
];

const techStack = {
  apps: ['React Native', 'Flutter', 'Kotlin', 'Swift', 'Java', 'C#', 'Python'],
  web: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Node.js', 'PHP', 'Python', 'C#'],
  games: ['Unity', 'Unreal Engine', 'Godot', 'C#', 'C++', 'GDScript'],
  data: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Firebase', 'Supabase', 'Redis', 'Apify', 'Playwright'],
};

const socialLinks = [
  { icon: Github, href: 'https://github.com/Theolin-Nadasen', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/theolin-nadasen-9905b11a2/', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com/cwm_theo', label: 'X / Twitter' },
  { icon: Youtube, href: 'https://youtube.com/@codewithme-theo', label: 'YouTube' },
  { icon: Mail, href: 'mailto:nadasentheolin@gmail.com', label: 'Email' },
];

const services = [
  {
    icon: Code2,
    title: 'Full-stack development',
    text: 'Building modern, responsive web applications, utilities and APIs with React, Next.js, TypeScript and Python.',
    color: 'text-gold',
    bg: 'bg-gold/10 border-gold/20',
  },
  {
    icon: Smartphone,
    title: 'Mobile apps & games',
    text: 'Creating cross-platform Android apps, Wear OS watch faces and games — from concept to store release.',
    color: 'text-ember',
    bg: 'bg-ember/10 border-ember/20',
  },
  {
    icon: Bot,
    title: 'AI & automation',
    text: 'Shipping serverless Apify Actors, Playwright-powered generators and agent-friendly tools that plug into real workflows.',
    color: 'text-cyan',
    bg: 'bg-cyan/10 border-cyan/20',
  },
  {
    icon: BookOpen,
    title: 'Books & storytelling',
    text: 'Writing and independently publishing cozy fantasy, slow-burn romance and gothic mystery novels.',
    color: 'text-gold',
    bg: 'bg-gold/10 border-gold/20',
  },
];

export default function About() {
  return (
    <div className="pt-[68px]">
      <section className="relative overflow-hidden border-b border-white/[0.05]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-72 w-[560px] -translate-x-1/2 rounded-full bg-gold/[0.09] blur-[110px]" />
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
        </div>
        <div className="wrap relative py-16 text-center sm:py-20">
          <p className="eyebrow">About</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Developer, creator, <span className="text-gradient">author.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            I&apos;m Theolin (Theo) Nadasen — a full-stack developer and lifelong learner from South Africa
            who likes turning ideas into things people can actually use.
          </p>
        </div>
      </section>

      <div className="wrap space-y-16 py-14 sm:py-20">
        {/* Bio */}
        <section className="grid gap-6 lg:grid-cols-[1.45fr_0.85fr]">
          <div className="card p-6 sm:p-8">
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-soft via-gold to-ember text-ink-950 shadow-glow-gold sm:flex">
                <Code2 className="h-7 w-7" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-white">Who I am</h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  I&apos;m a passionate full-stack developer with a love for building digital experiences
                  that make a difference. With over 5 years of experience in web and mobile development,
                  I&apos;ve worked on everything from small personal projects to complex applications, games
                  and published books.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                  My journey started with a curiosity about how things work, and that curiosity grew into a
                  habit of shipping: Android apps and Wear OS watch faces, web utilities, AI tools on the
                  Apify Store, streamer products through ChromaTone Media, and novels written as Theolin
                  Nadasen.
                </p>
              </div>
            </div>
          </div>

          <div className="card flex flex-col justify-between gap-6 p-6 sm:p-8">
            <div>
              <p className="eyebrow">Quick facts</p>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-slate-300">Based in South Africa · working worldwide</span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-slate-300">
                    Currently building on the Apify Store and writing the next book
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-slate-300">10+ apps &amp; tools shipped</span>
                </li>
                <li className="flex items-start gap-3">
                  <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-slate-300">17 books published wide</span>
                </li>
                <li className="flex items-start gap-3">
                  <Youtube className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-slate-300">2.9k subscribers on YouTube</span>
                </li>
                <li className="flex items-start gap-3">
                  <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={PLAY_DEVELOPER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold/50"
                  >
                    All apps on Google Play
                  </a>
                </li>
              </ul>
            </div>
            <a href="mailto:nadasentheolin@gmail.com" className="btn-gold w-full">
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
          </div>
        </section>

        {/* What I do */}
        <section>
          <div className="max-w-2xl">
            <p className="eyebrow">What I do</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
              Code, products and stories
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div key={service.title} className="card card-hover p-6">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border ${service.bg} ${service.color}`}
                >
                  <service.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech stack */}
        <section>
          <div className="max-w-2xl">
            <p className="eyebrow">Toolkit</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
              Tech I work with
            </h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {(
              [
                { title: 'Apps', icon: Smartphone, items: techStack.apps, color: 'text-ember' },
                { title: 'Websites & tools', icon: Code2, items: techStack.web, color: 'text-gold' },
                { title: 'Games', icon: Gamepad2, items: techStack.games, color: 'text-ember' },
                { title: 'Data & automation', icon: Database, items: techStack.data, color: 'text-cyan' },
              ] as const
            ).map((group) => (
              <div key={group.title} className="card p-6">
                <div className="flex items-center gap-3">
                  <group.icon className={`h-5 w-5 ${group.color}`} />
                  <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-gold/40 hover:text-gold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Highlights */}
        <section>
          <div className="max-w-2xl">
            <p className="eyebrow">A few things I&apos;m proud of</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
              Highlights so far
            </h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.title} className="card card-hover p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">{item.label}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="card flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-gold" />
              <span>Based in South Africa · open to remote work and interesting collaborations</span>
            </div>
            <p className="mt-3 font-display text-xl font-semibold text-white">Let&apos;s work together</p>
            <p className="mt-1 text-sm text-slate-400">
              Have a project in mind? I&apos;d love to hear about it.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
