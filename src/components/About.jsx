import { CheckCircle2, CodeXml, Zap, Users, Search } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile, skillGroups } from '../data/site'

const highlights = [
  { icon: CodeXml, title: 'Clean, readable code', text: 'Component-based structure that is easy to extend later.' },
  { icon: Zap, title: 'Performance minded', text: 'Lean pages that load quickly and stay smooth on mobile.' },
  { icon: Search, title: 'Attention to detail', text: 'Spacing, alignment and edge cases — the small things that matter.' },
  { icon: Users, title: 'Easy to work with', text: 'Clear communication, honest timelines and collaborative problem-solving.' },
]

export default function About() {
  const totalSkills = skillGroups.reduce((n, g) => n + g.skills.length, 0)

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="About Me"
          title="A developer who cares about the"
          highlight="details."
          description="I enjoy turning ideas into interfaces that feel effortless to use — and I like being involved in the whole journey, from first sketch to final polish."
          align="left"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          {/* Bio */}
          <div className="space-y-5">
            <Reveal>
              <p className="text-[15px] leading-relaxed text-slate-300 sm:text-base">
                Hi, I&apos;m <span className="font-semibold text-white">{profile.name}</span> — a
                freelance front-end developer who is genuinely passionate about building clean
                user interfaces, responsive layouts and great user experiences. Most of my work
                lives in <span className="text-sky-300">React</span>,{' '}
                <span className="text-violet-300">Tailwind CSS</span> and modern JavaScript.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-[15px] leading-relaxed text-slate-400 sm:text-base">
                I work best as a partner, not just a pair of hands. I ask questions before I
                write code, sweat the responsive details, and treat bugs as puzzles worth
                solving properly — not patching over. Whether you need a single landing page or
                a multi-section web application, you will get a site that is fast, accessible
                and genuinely nice to use.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <ul className="grid gap-3 pt-2 sm:grid-cols-2">
                {highlights.map(({ icon: Icon, title, text }) => (
                  <li
                    key={title}
                    className="glass group flex items-start gap-3 rounded-2xl p-4 transition-colors duration-300 hover:border-white/20"
                  >
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-500/20 to-violet-600/20 text-sky-300 transition-colors duration-300 group-hover:text-sky-200">
                      <Icon size={17} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">{title}</span>
                      <span className="mt-0.5 block text-[13px] leading-relaxed text-slate-400">
                        {text}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Quick-facts card */}
          <Reveal delay={120} className="relative">
            <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="glow-orb -right-16 -top-16 h-56 w-56 bg-violet-600/20"
              />
              <h3 className="relative font-display text-lg font-semibold text-white">
                At a glance
              </h3>

              <dl className="relative mt-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <dt className="text-sm text-slate-400">Role</dt>
                  <dd className="text-sm font-medium text-white">{profile.role}</dd>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <dt className="text-sm text-slate-400">Based in</dt>
                  <dd className="text-sm font-medium text-white">{profile.location}</dd>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <dt className="text-sm text-slate-400">Toolkit</dt>
                  <dd className="text-sm font-medium text-white">{totalSkills}+ technologies</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-slate-400">Availability</dt>
                  <dd className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
                    Open to projects
                  </dd>
                </div>
              </dl>

              <div className="relative mt-7 space-y-2.5 border-t border-white/10 pt-6">
                {[
                  'Clean, maintainable components',
                  'Mobile-first, tested on real breakpoints',
                  'Handover help and post-launch support',
                ].map((item) => (
                  <p key={item} className="flex items-center gap-2.5 text-[13px] text-slate-300">
                    <CheckCircle2 size={15} className="shrink-0 text-emerald-400" />
                    {item}
                  </p>
                ))}
              </div>

              <a
                href="#contact"
                className="relative mt-8 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#06070c] transition-colors duration-300 hover:bg-sky-100"
              >
                Start a conversation
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
