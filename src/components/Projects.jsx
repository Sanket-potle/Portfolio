import { ArrowUpRight, Github, MonitorPlay, Tag } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/site'

/**
 * Lightweight placeholder preview: an abstract browser mockup drawn with
 * divs, tinted per-project. Swap for real screenshots by replacing this
 * component body with an <img loading="lazy" /> using your project image.
 */
function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${project.gradient}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.6),transparent)]"
        />

        {/* real screenshot framed in a browser window */}
        <div className="absolute inset-x-6 top-14 overflow-hidden rounded-xl border border-white/15 bg-[#0a0c14] shadow-2xl shadow-black/50">
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/5 px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="ml-2 truncate font-mono text-[10px] text-white/45">
              {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </span>
          </div>
          <img
            src={project.image}
            alt={`${project.title} homepage`}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </div>

        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
          <Tag size={11} />
          {project.category}
        </span>
      </div>
    )
  }

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br ${project.gradient}`}
    >
      {/* grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.6),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent"
      />

      {/* fake browser window */}
      <div className="absolute inset-x-6 top-14 bottom-0 overflow-hidden rounded-t-xl border border-white/15 bg-[#0a0c14]/85 shadow-2xl shadow-black/50 backdrop-blur-sm">
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/5 px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          <span className="ml-2 h-1.5 w-24 rounded-full bg-white/10" />
        </div>
        <div className="space-y-2 p-3">
          <div className="h-2.5 w-2/3 rounded-full bg-white/15" />
          <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
          <div className="grid grid-cols-3 gap-2 pt-1.5">
            <div className="h-10 rounded-md bg-white/10" />
            <div className="h-10 rounded-md bg-white/10" />
            <div className="h-10 rounded-md bg-white/10" />
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/10" />
          <div className="h-1.5 w-5/6 rounded-full bg-white/10" />
        </div>
      </div>

      {/* category chip */}
      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
        <Tag size={11} />
        {project.category}
      </span>
    </div>
  )
}

/**
 * A link button that degrades gracefully: if the project has no URL yet
 * (placeholder project), it renders as a clearly-labelled disabled control
 * instead of a broken link.
 */
function ProjectAction({ href, icon: Icon, children, primary = false }) {
  const base =
    'inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-300'

  if (!href) return null

  return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        className={`${base} ${primary
            ? 'bg-white text-[#06070c] hover:bg-sky-100'
            : 'border border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/25 hover:bg-white/[0.08]'
          }`}
      >
        <Icon size={14} />
        {children}
      </a>
  )
}

function ProjectCard({ project, index }) {
  const hasLinks = Boolean(project.liveUrl || project.repoUrl)

  return (
    <Reveal delay={(index % 2) * 100}>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open ${project.title} live site`}
            className="block overflow-hidden"
          >
            <div className="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
              <ProjectPreview project={project} />
            </div>
          </a>
        ) : (
          <div className="overflow-hidden">
            <ProjectPreview project={project} />
          </div>
        )}

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-display text-xl font-semibold text-white">
            {project.title}
          </h3>

          <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-400">
            {project.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
            {hasLinks ? (
              <>
                <ProjectAction href={project.liveUrl} icon={MonitorPlay} primary>
                  Live Demo
                </ProjectAction>
                <ProjectAction href={project.repoUrl} icon={Github}>
                  View Code
                </ProjectAction>
              </>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/8 bg-white/[0.02] px-4 py-2 text-[12.5px] font-medium text-slate-400">
                Demo available on request
              </span>
            )}
          </div>
        </div>

        {/* hover arrow (only when there is somewhere to go) */}
        {project.liveUrl && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-5 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white text-[#06070c] opacity-0 shadow-lg transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight size={17} />
        </span>
        )}
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="glow-orb right-[-10rem] top-1/3 h-[420px] w-[420px] bg-violet-700/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Featured Projects"
          title="Selected"
          highlight="work."
          description="Live client work up top, followed by the kinds of projects I take on. Click a card to open the live site."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <Reveal delay={120} className="mt-12 text-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08]"
          >
            Want something similar? Let&apos;s talk
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
