/* ---------------------------------------------------------------------------
 * SITE CONFIG — the single place to edit your real content.
 *
 * Replace anything marked with `EDIT:` below (social URLs, email, projects,
 * testimonials, form endpoint) and the whole site updates.
 * ------------------------------------------------------------------------- */

export const profile = {
  name: 'Sanket Potle',
  initials: 'SP',
  role: 'Freelance Front-End Developer',
  location: 'India', // EDIT: your location
  tagline:
    'I build fast, responsive and user-friendly websites for startups, small businesses, agencies and individual clients.',
  // EDIT: contact placeholders — swap for your real address / username
  email: 'hello@sanketpotle.dev',
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-username', username: '@your-username' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username', username: 'in/your-username' },
    { label: 'Instagram', href: 'https://www.instagram.com/your-username', username: '@your-username' },
  ],
}

/**
 * CONTACT FORM — disabled until you configure a real endpoint.
 *
 * Paste any form-service endpoint (Formspree, Web3Forms, Getform, your own API)
 * into `endpoint`. While it is an empty string, the form validates and shows a
 * clear "not connected yet" state instead of pretending to send.
 */
export const contactForm = {
  endpoint: '', // EDIT: e.g. 'https://formspree.io/f/yourFormId'
  method: 'POST',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const services = [
  {
    icon: 'Smartphone',
    title: 'Responsive Website Development',
    description:
      'Pixel-accurate layouts that adapt beautifully from phones to ultrawide displays — no broken grids, no sideways scrolling.',
    points: ['Mobile-first build', 'Fluid typography & spacing', 'Cross-browser checks'],
  },
  {
    icon: 'Atom',
    title: 'React.js Development',
    description:
      'Component-driven web applications with clean state management, predictable data flow and code that is easy to extend.',
    points: ['Reusable components', 'Redux Toolkit / Context', 'REST API integration'],
  },
  {
    icon: 'Rocket',
    title: 'Landing Page Design & Development',
    description:
      'High-converting landing pages with a clear message, strong hierarchy and micro-interactions that guide visitors to act.',
    points: ['Conversion-focused layout', 'Fast load speed', 'SEO-ready structure'],
  },
  {
    icon: 'RefreshCw',
    title: 'Website Redesign',
    description:
      'Your existing site, reimagined — a modern visual system, clearer navigation and a fresher brand feel without losing what works.',
    points: ['UI audit & plan', 'Modern design system', 'Preserve existing content'],
  },
  {
    icon: 'Wrench',
    title: 'Website Bug Fixing',
    description:
      'Broken layouts, console errors, odd mobile glitches — diagnosed and fixed properly, with the root cause addressed.',
    points: ['Layout & JS debugging', 'Console error cleanup', 'Responsive fixes'],
  },
  {
    icon: 'ShieldCheck',
    title: 'Website Maintenance',
    description:
      'Ongoing care for your site: updates, small changes, performance tuning and quick support when something needs attention.',
    points: ['Content & feature updates', 'Performance tuning', 'Reliable turnaround'],
  },
]

/**
 * PROJECTS — realistic sample content, no fake client results or URLs.
 * EDIT: replace each entry with your real project, then flip `available`
 * to true once the live/repo links are real. While false, the buttons render
 * as clearly-labelled placeholders instead of dead links.
 */
export const projects = [
  {
    id: 'balloons-decor',
    title: 'The Balloons Decor',
    category: 'Business Website',
    description:
      'Website for a Mumbai balloon and event decoration studio: services, an occasion-filtered gallery, Instagram feed and an enquiry form that opens a prefilled WhatsApp message.',
    tech: ['React.js', 'Responsive Design', 'SEO'],
    gradient: 'from-pink-500/80 via-rose-400/60 to-amber-400/80',
    accent: '#f472b6',
    liveUrl: 'https://theballonsdecor.vercel.app/',
    image: '/projects/balloons-decor.jpg',
    repoUrl: '',
    featured: true,
  },
  {
    id: 'kidba-school',
    title: 'Kidba Kindergarten',
    category: 'React Web Application',
    description:
      'A kindergarten website built in React with course listings, a shop and a blog, designed to be friendly and easy to browse for parents.',
    tech: ['React.js', 'JavaScript', 'CSS3'],
    gradient: 'from-lime-400/70 via-emerald-400/60 to-sky-500/80',
    accent: '#a3e635',
    liveUrl: 'https://kidba-scholl.vercel.app/',
    image: '/projects/kidba.jpg',
    repoUrl: '',
    featured: true,
  },
  {
    id: 'travel-website',
    title: 'Travel Website',
    category: 'Website Development',
    description:
      'A destination discovery site with curated trip cards, filterable packages and an enquiry flow — built as a fully responsive marketing experience.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    gradient: 'from-sky-500/80 via-cyan-400/60 to-indigo-500/80',
    accent: '#38bdf8',
    liveUrl: '', // EDIT: 'https://your-live-demo-url'
    repoUrl: '', // EDIT: 'https://github.com/your-username/repo'
    featured: true,
  },
  {
    id: 'ecommerce-products',
    title: 'E-commerce Product Website',
    category: 'Responsive Web Design',
    description:
      'Product catalogue with category filtering, image galleries and a cart-ready layout, designed to stay crisp on every screen size.',
    tech: ['React.js', 'Tailwind CSS', 'REST API'],
    gradient: 'from-violet-500/80 via-fuchsia-400/60 to-purple-600/80',
    accent: '#a78bfa',
    liveUrl: '',
    repoUrl: '',
    featured: true,
  },
  {
    id: 'business-landing',
    title: 'Business Landing Page',
    category: 'Landing Page',
    description:
      'A single-page landing experience for a service business: clear value proposition, benefit sections, FAQ and a focused call-to-action.',
    tech: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    gradient: 'from-emerald-400/70 via-teal-400/60 to-cyan-500/80',
    accent: '#34d399',
    liveUrl: '',
    repoUrl: '',
    featured: false,
  },
  {
    id: 'react-dashboard',
    title: 'React Product Dashboard',
    category: 'React Web Application',
    description:
      'An analytics-style dashboard with charts, sortable tables, dark UI and shared state handled by Redux Toolkit.',
    tech: ['React.js', 'Redux Toolkit', 'Chart UI'],
    gradient: 'from-amber-400/70 via-orange-400/60 to-rose-500/80',
    accent: '#fb923c',
    liveUrl: '',
    repoUrl: '',
    featured: false,
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'Code2',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  },
  {
    title: 'Styling',
    icon: 'Palette',
    skills: ['Tailwind CSS', 'Bootstrap', 'Responsive Design'],
  },
  {
    title: 'State & APIs',
    icon: 'Database',
    skills: ['Redux Toolkit', 'Context API', 'REST APIs', 'Axios'],
  },
  {
    title: 'Tools',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Discovery & Requirements',
    description:
      'We talk through your goals, audience and must-haves. I ask the questions that prevent rework later and agree on the scope up front.',
  },
  {
    step: '02',
    title: 'Planning & UI Design',
    description:
      'Structure, wireframes and a visual direction — typography, colour and layout decided before a single component gets built.',
  },
  {
    step: '03',
    title: 'Development & Testing',
    description:
      'Clean, component-based code built iteratively, tested across screen sizes and browsers with performance kept in mind.',
  },
  {
    step: '04',
    title: 'Delivery & Support',
    description:
      'You get a polished, documented handover — plus follow-up support for tweaks, content updates and anything that needs attention.',
  },
]

/**
 * TESTIMONIALS — intentionally empty so nothing fake ships.
 * EDIT: add real feedback only. Each entry: { quote, name, role, company }.
 * The section renders a graceful empty state until you add at least one.
 */
export const testimonials = []
