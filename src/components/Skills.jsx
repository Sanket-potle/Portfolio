import { Code2, Palette, Database, Wrench } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/site'

const ICONS = { Code2, Palette, Database, Wrench }

/** Infinite marquee strip of core tech — pure CSS, pauses on hover. */
function SkillMarquee({ items }) {
  const row = [...items, ...items] // duplicate for seamless loop

  return (
    <div
      aria-hidden="true"
      className="mask-fade-x relative mt-14 overflow-hidden border-y border-white/8 py-4"
    >
      <div className="flex w-max gap-3 animate-marquee hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 text-[13px] font-medium text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const allSkills = skillGroups.flatMap((group) => group.skills)

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="glow-orb left-[-8rem] top-1/4 h-[400px] w-[400px] bg-sky-700/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Technical Skills"
          title="My everyday"
          highlight="toolkit."
          description="Technologies I use to design, build and ship modern front-end projects — organised by what they are for, with no made-up proficiency bars."
        />

        {/* Grouped skill cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => {
            const Icon = ICONS[group.icon] ?? Code2
            return (
              <Reveal key={group.title} delay={i * 90} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-14 -bottom-16 h-40 w-40 rounded-full bg-violet-600/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-sky-500/20 to-violet-600/20 text-sky-300 ring-1 ring-white/10">
                    <Icon size={19} />
                  </span>

                  <h3 className="relative mt-4 font-display text-base font-semibold text-white">
                    {group.title}
                  </h3>

                  <ul className="relative mt-4 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[12px] font-medium text-slate-300 transition-colors duration-300 group-hover:border-white/15"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={140}>
          <SkillMarquee items={allSkills} />
        </Reveal>
      </div>
    </section>
  )
}
