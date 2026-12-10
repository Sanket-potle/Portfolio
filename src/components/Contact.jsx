import { useState } from 'react'
import {
  Mail,
  Send,
  Github,
  Linkedin,
  Instagram,
  AlertCircle,
  CheckCircle2,
  Loader2,
  MapPin,
} from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile, contactForm } from '../data/site'

const PROJECT_TYPES = [
  'Website Development',
  'Responsive Web Design',
  'Landing Page',
  'React Web Application',
  'Website Redesign',
  'Bug Fixing',
  'Maintenance',
  'Other',
]

const BUDGET_RANGES = [
  'Under ₹15,000',
  '₹15,000 – ₹40,000',
  '₹40,000 – ₹1,00,000',
  'Above ₹1,00,000',
  'Not sure yet',
]

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram,
}

const EMPTY = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  message: '',
}

/** Lightweight client-side validation. Returns an errors object. */
function validate(values) {
  const errors = {}
  const name = values.name.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'Please tell me your name.'
  else if (name.length < 2) errors.name = 'Name looks too short.'

  if (!values.email.trim()) errors.email = 'Please add your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'That email address doesn’t look right.'

  if (!values.projectType) errors.projectType = 'Pick the closest project type.'

  if (!message) errors.message = 'Tell me a little about your project.'
  else if (message.length < 12) errors.message = 'A few more details will help (12+ characters).'

  return errors
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | unconfigured
  const [statusMessage, setStatusMessage] = useState('')

  const endpointReady = Boolean(contactForm.endpoint && contactForm.endpoint.trim())

  const update = (field) => (event) => {
    const { value } = event.target
    setValues((prev) => ({ ...prev, [field]: value }))
    // Clear this field's error as soon as the user edits it.
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.values(nextErrors).some(Boolean)) {
      setStatus('error')
      setStatusMessage('Please fix the highlighted fields and try again.')
      return
    }

    // No backend configured yet — be honest about it instead of pretending.
    if (!endpointReady) {
      setStatus('unconfigured')
      setStatusMessage(
        `Thanks! The online form isn’t accepting messages just yet, so please email me directly at ${profile.email}.`
      )
      return
    }

    try {
      setStatus('sending')
      setStatusMessage('')
      const response = await fetch(contactForm.endpoint, {
        method: contactForm.method || 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)

      setStatus('success')
      setStatusMessage('Thanks! Your message has been sent — I’ll reply as soon as I can.')
      setValues(EMPTY)
    } catch (err) {
      console.error('Contact form submission failed:', err)
      setStatus('error')
      setStatusMessage(
        'Something went wrong while sending. Please try again or email me directly.'
      )
    }
  }

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-[14px] text-white placeholder:text-slate-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500/40 ${errors[field] ? 'border-rose-400/60' : 'border-white/10 hover:border-white/20'
    }`

  const errorText = (field) =>
    errors[field] ? (
      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-rose-300">
        <AlertCircle size={12} />
        {errors[field]}
      </p>
    ) : null

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="glow-orb left-[-10rem] bottom-10 h-[420px] w-[420px] bg-violet-700/12" />
        <div className="glow-orb right-[-6rem] -top-24 h-[360px] w-[360px] bg-sky-700/12" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          kicker="Contact"
          title="Have a Project"
          highlight="in Mind?"
          description="Tell me what you're building, even if it's just an idea. I'll get back to you with honest thoughts on scope, timeline and the best way forward."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* ---- Contact info ---- */}
          <Reveal>
            <div className="glass flex h-full flex-col rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-white">
                Let&apos;s build something great together
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-400">
                Whether it&apos;s a brand-new site, a redesign or a stubborn bug — my inbox is
                open. I usually reply within one business day.
              </p>

              <div className="mt-7 space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:border-sky-400/30 hover:bg-sky-500/[0.06]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-500/20 to-violet-600/20 text-sky-300 ring-1 ring-white/10">
                    <Mail size={17} />
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-slate-500">
                      Email
                    </span>
                    <span className="block text-sm font-medium text-white group-hover:text-sky-200">
                      {profile.email}
                    </span>
                  </span>
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-sky-500/20 to-violet-600/20 text-violet-300 ring-1 ring-white/10">
                    <MapPin size={17} />
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-slate-500">
                      Location
                    </span>
                    <span className="block text-sm font-medium text-white">
                      {profile.location} · Remote friendly
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                  Prefer social?
                </p>
                <div className="mt-3 flex items-center gap-2.5">
                  {profile.socials.map((social) => {
                    const Icon = socialIcons[social.label] ?? Mail
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${profile.name} on ${social.label}`}
                        className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                      >
                        <Icon size={17} />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* ---- Form ---- */}
          <Reveal delay={120}>
            <form
              noValidate
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-6 sm:p-8"
              aria-describedby="contact-form-status"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-[13px] font-medium text-slate-300">
                    Your name <span className="text-sky-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={values.name}
                    onChange={update('name')}
                    aria-invalid={Boolean(errors.name)}
                    className={fieldClass('name')}
                  />
                  {errorText('name')}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-[13px] font-medium text-slate-300">
                    Email <span className="text-sky-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={update('email')}
                    aria-invalid={Boolean(errors.email)}
                    className={fieldClass('email')}
                  />
                  {errorText('email')}
                </div>

                <div>
                  <label htmlFor="contact-type" className="mb-1.5 block text-[13px] font-medium text-slate-300">
                    Project type <span className="text-sky-400">*</span>
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    value={values.projectType}
                    onChange={update('projectType')}
                    aria-invalid={Boolean(errors.projectType)}
                    className={`${fieldClass('projectType')} appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10 ${values.projectType ? 'text-white' : 'text-slate-500'
                      }`}
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                    }}
                  >
                    <option value="" disabled className="bg-[#0b0e17]">
                      Select a project type…
                    </option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#0b0e17]">
                        {type}
                      </option>
                    ))}
                  </select>
                  {errorText('projectType')}
                </div>

                <div>
                  <label htmlFor="contact-budget" className="mb-1.5 block text-[13px] font-medium text-slate-300">
                    Budget range
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={values.budget}
                    onChange={update('budget')}
                    className={`${fieldClass('budget')} appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10 ${values.budget ? 'text-white' : 'text-slate-500'
                      }`}
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                    }}
                  >
                    <option value="" disabled className="bg-[#0b0e17]">
                      Select a budget range…
                    </option>
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range} className="bg-[#0b0e17]">
                        {range}
                      </option>
                    ))}
                  </select>
                  {errorText('budget')}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="mb-1.5 block text-[13px] font-medium text-slate-300">
                    Project details <span className="text-sky-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="A quick overview of your project, goals and timeline…"
                    value={values.message}
                    onChange={update('message')}
                    aria-invalid={Boolean(errors.message)}
                    className={`${fieldClass('message')} resize-y`}
                  />
                  {errorText('message')}
                </div>
              </div>

              {/* status banner */}
              <div
                id="contact-form-status"
                role="status"
                aria-live="polite"
                className="min-h-0"
              >
                {status === 'success' && (
                  <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-[13px] text-emerald-200">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                    {statusMessage}
                  </p>
                )}
                {(status === 'error' || status === 'unconfigured') && (
                  <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-3 text-[13px] text-amber-200">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    {statusMessage}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-violet-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-sky-600/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>

                {!endpointReady && (
                  <p className="font-mono text-[11px] leading-relaxed text-slate-500">
                    form endpoint: not configured
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
