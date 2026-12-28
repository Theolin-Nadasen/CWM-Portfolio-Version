import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Youtube, Mail, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { PLAY_DEVELOPER_URL } from '../data/more';
import { AMAZON_AUTHOR_URL } from '../data/books';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Theolin-Nadasen', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/theolin-nadasen-9905b11a2/', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://x.com/cwm_theo', label: 'X / Twitter' },
    { icon: Youtube, href: 'https://youtube.com/@codewithme-theo', label: 'YouTube' },
    { icon: Mail, href: 'mailto:nadasentheolin@gmail.com', label: 'Email' },
  ];

  const explore = [
    { to: '/projects', label: 'Projects' },
    { to: '/books', label: 'Books' },
    { to: '/about', label: 'About' },
  ];

  const elsewhere = [
    { href: PLAY_DEVELOPER_URL, label: 'Google Play developer page' },
    { href: AMAZON_AUTHOR_URL, label: 'Amazon author page' },
    { href: 'https://apify.com/accountable_neighbor_jpt', label: 'Apify profile' },
    { href: 'https://chromatonemedia.gumroad.com/', label: 'ChromaTone Media' },
    { href: 'https://www.etsy.com/shop/CwmTheo', label: 'CwmTheo on Etsy' },
    { href: 'https://github.com/Theolin-Nadasen/cwm-editor', label: 'CwmEditor' },
  ];

  return (
    <footer className="mt-auto border-t border-white/[0.07] bg-ink-950/70">
      <div className="wrap py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Full-stack developer, creator and author from South Africa. I build apps, games, AI tools and
              web utilities — and write cozy fantasy and romance novels.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {explore.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-slate-400 transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">Elsewhere</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {elsewhere.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-gold"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {currentYear} Theolin Nadasen · Code With Me. All rights reserved.</p>
          <p className="font-mono text-[11px]">Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
