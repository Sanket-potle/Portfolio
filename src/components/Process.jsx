import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { processSteps } from '../data/site'

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Work Process"
          title="Four steps from idea to"
          highlight="launch."
          description="A simple, transparent workflow so you always know what is happening, what I need from you and what comes next."
        />

        {/* Steps */}
        <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* connector line (desktop only) */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block"
          />

          {processSteps.map((item, i) => (
            <Reveal key={item.step} delay={i * 110} className="h-full">
              <li className="group relative flex h-full flex-col rounded-3xl glass p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20">
                <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/15 to-violet-600/15 font-display text-lg font-bold text-white ring-1 ring-white/10 transition-all duration-500 group-hover:from-sky-500/25 group-hover:to-violet-600/25">
                  {item.step}
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-sky-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </span>

                <h3 className="relative mt-5 font-display text-base font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="relative mt-2.5 text-[13.5px] leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
