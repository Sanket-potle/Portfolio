import { Github, Linkedin, Instagram, ArrowRight, Sparkles } from 'lucide-react'
import Reveal from './Reveal'
import { profile } from '../data/site'

const iconFor = (label) => {
  if (label === 'Github' || label === 'GitHub') return Github
  if (label === 'LinkedIn') return Linkedin
  return Instagram
}

/** Ambient background: aurora orbs, grid, noise-free glow. */
function BackgroundFX() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* base vignettes */}
      <div className="glow-orb -left-40 -top-40 h-[520px] w-[520px] bg-sky-600/25 animate-float-slow" />
      <div className="glow-orb right-[-10rem] top-24 h-[460px] w-[460px] bg-violet-600/25 animate-float-slower" />
      <div className="glow-orb bottom-[-14rem] left-1/3 h-[420px] w-[420px] bg-indigo-600/15 animate-pulse-soft" />

      {/* grid + radial fade */}
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,rgba(0,0,0,0.85),transparent_75%)]" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-[#05060a]" />
    </div>
  )
}

/** Code-window visual used as the hero "illustration". */
function CodeWindow() {
  return (
    <div className="relative">
      {/* glow behind the window */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-sky-500/25 via-transparent to-violet-600/25 blur-2xl"
      />

      <div className="glass relative overflow-hidden rounded-2xl shadow-2xl shadow-black/60">
        {/* title bar */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate font-mono text-[11px] text-slate-400">
            Hero.jsx — sanket/portfolio
          </span>
        </div>

        {/* code body */}
        <div className="space-y-1.5 p-4 font-mono text-[11.5px] leading-relaxed sm:p-5 sm:text-xs">
          <p className="text-slate-500">
            <span className="text-violet-400">const</span>{' '}
            <span className="text-sky-300">developer</span>{' '}
            <span className="text-slate-500">=</span>{' '}
            <span className="text-emerald-300">{'{'}</span>
          </p>
          <p className="pl-4">
            <span className="text-slate-400">name:</span>{' '}
            <span className="text-amber-200">'Sanket Potle'</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-4">
            <span className="text-slate-400">stack:</span>{' '}
            <span className="text-amber-200">['React', 'Bootstrap', 'JavaScript']</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-4">
            <span className="text-slate-400">focus:</span>{' '}
            <span className="text-amber-200">'clean UI + great UX'</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="pl-4">
            <span className="text-slate-400">available:</span>{' '}
            <span className="text-emerald-300">true</span>
          </p>
          <p className="text-emerald-300">{'}'}</p>
          <p className="pt-2 text-slate-500">
            <span className="text-violet-400">export default</span>{' '}
            <span className="text-sky-300">developer</span>
            <span className="text-slate-500">;</span>
            <span className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 bg-sky-400 animate-blink" />
          </p>
        </div>

        {/* status strip */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 bg-white/[0.02] px-4 py-3 text-[11px] text-slate-400 sm:px-5">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            0 errors
          </span>
          <span>Responsive ✓</span>
          <span>Accessible ✓</span>
          <span className="ml-auto font-mono text-slate-500">main*</span>
        </div>
      </div>

      {/* floating chips */}
      <div className="glass absolute -left-3 top-16 hidden rounded-xl px-3 py-2 font-mono text-[11px] text-slate-200 shadow-xl animate-float-slow sm:block">
        &lt;Responsive /&gt;
      </div>
      <div className="glass absolute -right-3 bottom-14 hidden rounded-xl px-3 py-2 font-mono text-[11px] text-slate-200 shadow-xl animate-float-slower sm:block">
        npm run build ✓
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      <BackgroundFX />

      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
        {/* Copy column */}
        <div className="max-w-2xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-[12px] font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for Freelance Projects
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1
              id="hero-title"
              className="mt-6 font-display text-[2.35rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.1rem]"
            >
              I Build Modern Websites That{' '}
              <span className="text-gradient">Turn Ideas Into Reality.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              I&apos;m {profile.name}, a freelance front-end developer. I build{' '}
              <span className="text-slate-200">fast, responsive</span> and{' '}
              <span className="text-slate-200">user-friendly</span> websites for
              businesses and individuals — from landing pages to full React
              applications.
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={230}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-sky-600/30"
              >
                View My Work
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
              >
                Let&apos;s Work Together
                <Sparkles
                  size={16}
                  className="text-violet-300 transition-transform duration-300 group-hover:rotate-12"
                />
              </a>
            </div>
          </Reveal>

          {/* Socials */}
          <Reveal delay={300}>
            <div className="mt-9 flex items-center gap-4">
              <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Find me on
              </span>
              <div className="flex items-center gap-2.5">
                {profile.socials.map((social) => {
                  const Icon = iconFor(social.label)
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${profile.name} on ${social.label}`}
                      className="group grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-white"
                    >
                      <Icon size={17} />
                    </a>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Visual column */}
        <Reveal delay={220} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <CodeWindow />
        </Reveal>
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-slate-300 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/15 p-1">
          <span className="h-1.5 w-1 rounded-full bg-sky-400 animate-blink" />
        </span>
      </a>
    </section>
  )
}
