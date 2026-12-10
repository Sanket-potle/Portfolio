import { ArrowUp, Github, Linkedin, Instagram, Heart } from 'lucide-react'
import { navLinks, profile } from '../data/site'

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Instagram }

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 bg-[#07080d]/60">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_0.8fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-violet-600 font-display text-sm font-bold text-white shadow-lg shadow-violet-600/25">
                {profile.initials}
              </span>
              <span className="font-display text-[15px] font-semibold tracking-tight text-white">
                {profile.name}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-slate-400">
              Freelance front-end developer building fast, responsive and user-friendly
              websites for businesses and individuals.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Navigate
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13.5px] text-slate-400 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Connect
            </h2>
            <div className="mt-4 flex items-center gap-2.5">
              {profile.socials.map((social) => {
                const Icon = socialIcons[social.label] ?? Github
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${profile.name} on ${social.label}`}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-white"
                  >
                    <Icon size={17} />
                  </a>
                )
              })}
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="mt-4 inline-block text-[13.5px] text-slate-400 transition-colors hover:text-white"
            >
              {profile.email}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-6 sm:flex-row">
          <p className="text-[13px] text-slate-500">
            © {year} {profile.name}. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5 text-[13px] text-slate-500">
            Designed &amp; Built with
            <Heart size={13} className="text-violet-400" fill="currentColor" aria-hidden="true" />
            Care.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="group grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
          >
            <ArrowUp size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
