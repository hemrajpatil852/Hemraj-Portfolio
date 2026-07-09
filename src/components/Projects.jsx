import { useRef } from 'react'

const PROJECTS = [
  {
    code: 'PNQ → BOOK',
    title: 'Flight Booking System',
    period: 'June 2024 — Present',
    stack: ['React', 'Tailwind CSS', 'Material-UI', 'JSON', 'XML'],
    points: [
      'Built a flight booking interface using React, Tailwind CSS, and Material‑UI with real-time API integration.',
      'Managed application state with Redux across flights, gates, and payment steps.',
      'Applied object-oriented and modular design principles for reusable, maintainable components.',
      'Created dynamic UI components to streamline booking and filtering, improving navigation clarity.',
    ],
  },
  {
    code: 'PNQ → FARE',
    title: 'FareX Analytics Dashboard',
    period: 'January 2026 — Present',
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'REST APIs', 'Axios'],
    points: [
      'Developed a responsive analytics dashboard with cards, charts, and data tables using React.js.',
      'Integrated REST APIs to surface real-time API usage, customer data, and analytics.',
      'Managed application state using Redux Toolkit for filters, dashboards, and pagination.',
      'Built reusable UI components with Material‑UI and Tailwind CSS for a scalable frontend.',
    ],
  },
]

function BoardingPass({ project }) {
  const cardRef = useRef(null)

  // Subtle tilt-toward-cursor, like lifting a boarding pass off the counter.
  // Skipped entirely for touch/reduced-motion so it never fights a tap.
  function handleMouseMove(e) {
    const card = cardRef.current
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 3}deg) translateY(-2px)`
  }

  function handleMouseLeave() {
    const card = cardRef.current
    if (!card) return
    card.style.transform = ''
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="grid overflow-hidden rounded-md border border-night-500/50 bg-night-800/50 shadow-lg shadow-black/20 transition-transform duration-200 ease-out will-change-transform sm:grid-cols-[1fr_180px]"
    >
      <div className="p-6 sm:p-7">
        <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-night-400">
          <span>Boarding pass</span>
          <span>{project.period}</span>
        </div>
        <h3 className="font-display text-xl font-semibold text-night-50">{project.title}</h3>
        <ul className="mt-4 space-y-2.5">
          {project.points.map((point) => (
            <li key={point} className="stub-divider pl-4 text-sm leading-relaxed text-night-200">
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-amber/30 bg-amber/5 px-2.5 py-1 font-mono text-[11px] text-amber"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex flex-col items-center justify-center gap-3 border-t border-dashed border-night-500/60 bg-night-900/60 px-6 py-6 sm:border-l sm:border-t-0">
        <span
          aria-hidden="true"
          className="absolute -left-2.5 -top-2.5 hidden h-5 w-5 rounded-full bg-night-900 sm:block"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-2.5 -left-2.5 hidden h-5 w-5 rounded-full bg-night-900 sm:block"
        />
        <span className="font-mono text-xs tracking-widest text-teal">{project.code}</span>
        <div className="h-10 w-full bg-[repeating-linear-gradient(90deg,theme(colors.night.200)_0,theme(colors.night.200)_2px,transparent_2px,transparent_5px)] opacity-70" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-night-400">Class · Frontend</span>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">04 · Projects</p>
        {/* <h2 className="mt-2 font-display text-2xl font-semibold text-night-50 sm:text-3xl">
          Recent departures
        </h2> */}

        <div className="mt-10 space-y-8">
          {PROJECTS.map((project) => (
            <BoardingPass key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
