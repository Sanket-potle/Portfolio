import {
  ArrowUpRight,
  Smartphone,
  Atom,
  Rocket,
  RefreshCw,
  Wrench,
  ShieldCheck,
} from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { services } from '../data/site'

// Explicit map keeps the bundle tree-shakeable (no `import * as Icons`).
const ICONS = {
  Smartphone,
  Atom,
  Rocket,
  RefreshCw,
  Wrench,
  ShieldCheck,
}

function ServiceCard({ service, index }) {
  const Icon = ICONS[service.icon] ?? Smartphone

  return (
    <Reveal delay={(index % 3) * 90} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 sm:p-7">
        {/* spotlight sweep on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at 20% -10%, rgba(56,189,248,0.14), transparent 60%)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-52 w-52 rounded-full bg-violet-600/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        />

        <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-violet-600/20 text-sky-300 ring-1 ring-white/10 transition-all duration-500 group-hover:from-sky-500/30 group-hover:to-violet-600/30">
          <Icon size={21} />
        </span>

        <h3 className="relative mt-5 font-display text-lg font-semibold leading-snug text-white">
          {service.title}
        </h3>

        <p className="relative mt-2.5 text-[13.5px] leading-relaxed text-slate-400">
          {service.description}
        </p>

        <ul className="relative mt-5 flex flex-wrap gap-1.5">
          {service.points.map((point) => (
            <li
              key={point}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300"
            >
              {point}
            </li>
          ))}
        </ul>

        <span className="relative mt-auto inline-flex items-center gap-1 pt-6 text-[13px] font-medium text-sky-300 opacity-0 transition-all duration-400 group-hover:opacity-100">
          Discuss this service
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </article>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-24 sm:py-28">
      {/* section backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="glow-orb left-1/2 top-0 h-[380px] w-[680px] -translate-x-1/2 bg-sky-700/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Services"
          title="How I can"
          highlight="help you."
          description="Focused front-end services for startups, small businesses, agencies and individuals — pick a single service or combine a few into one project."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        <Reveal delay={120} className="mt-12">
          <p className="text-center text-sm text-slate-400">
            Not sure what you need?{' '}
            <a
              href="#contact"
              className="font-medium text-sky-300 underline-offset-4 transition-colors hover:text-sky-200 hover:underline"
            >
              Tell me about your project
            </a>{' '}
            and I&apos;ll point you in the right direction.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
