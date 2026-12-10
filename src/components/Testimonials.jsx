import { MessageSquareQuote, Quote } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { testimonials } from '../data/site'

/**
 * Testimonials — renders real client feedback only.
 * While `testimonials` is empty (see src/data/site.js), an honest empty
 * state is shown instead of fabricated quotes.
 */
export default function Testimonials() {
  const hasTestimonials = testimonials.length > 0

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative py-24 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="glow-orb right-[-8rem] bottom-0 h-[380px] w-[380px] bg-sky-700/10" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Testimonials"
          title="What clients"
          highlight="say."
          description="Kind words from the people I've built for."
        />

        {hasTestimonials ? (
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, i) => (
              <Reveal key={item.name} delay={i * 90} className="h-full">
                <figure className="group relative flex h-full flex-col rounded-3xl glass p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-white/20 sm:p-7">
                  <Quote
                    size={26}
                    className="text-sky-400/70"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-4 text-[14px] leading-relaxed text-slate-300">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 border-t border-white/10 pt-5">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-sky-500/30 to-violet-600/30 font-display text-sm font-bold text-white">
                      {item.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">
                        {item.name}
                      </span>
                      <span className="block text-xs text-slate-400">
                        {[item.role, item.company].filter(Boolean).join(' · ')}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={120}>
            <div className="mx-auto mt-14 flex max-w-2xl flex-col items-center rounded-3xl border border-dashed border-white/12 bg-white/[0.02] p-10 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-sky-500/15 to-violet-600/15 text-sky-300 ring-1 ring-white/10">
                <MessageSquareQuote size={22} />
              </span>
              <p className="mt-5 font-display text-base font-semibold text-white">
                Client testimonials coming soon
              </p>
              <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-slate-400">
                I'm collecting feedback from recent clients. In the meantime, take a look
                at the live projects above or get in touch to talk about yours.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[13px] font-semibold text-slate-200 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.08]"
              >
                Start a conversation
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
