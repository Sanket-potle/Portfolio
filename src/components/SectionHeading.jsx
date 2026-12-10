import Reveal from './Reveal'

/**
 * Consistent section header: kicker pill, headline with optional gradient
 * highlight, and optional supporting description.
 */
export default function SectionHeading({
  kicker,
  title,
  highlight,
  description,
  align = 'center',
}) {
  const centered = align === 'center'

  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <span
          className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300 backdrop-blur ${
            centered ? 'mx-auto' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-violet-500" />
          {kicker}
        </span>
      </Reveal>

      <Reveal delay={80}>
        <h2 className="mt-5 text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[2.75rem]">
          {title}
          {highlight ? <span className="text-gradient"> {highlight}</span> : null}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={140}>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
