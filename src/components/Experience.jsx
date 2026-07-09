const HIGHLIGHTS = [
  'Developed and optimized responsive, scalable React.js web apps for a full-stack flight booking platform.',
  'Integrated REST and SOAP APIs for real-time flight search, booking, and reservation management, ensuring reliable data exchange and seamless end-to-end workflows.',
  'Engineered advanced search and filtering logic that significantly enhanced user experience and reduced average search time across high-traffic booking flows.',
  'Built a reusable UI component library using Tailwind CSS, standardizing design patterns across the codebase and improving team development efficiency by ~30%.',
  'Managed global application state using Redux, improving data-flow consistency and reducing prop-drilling complexity across the app.',
]

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">03 · Experience</p>
        {/* <h2 className="mt-2 font-display text-2xl font-semibold text-night-50 sm:text-3xl">Flight log</h2> */}

        <div className="mt-10 overflow-hidden rounded-md border border-night-500/50 bg-night-800/40 shadow-lg shadow-black/20 transition-colors duration-300 hover:border-night-400/60">
          {/* accent bar, echoes Hero's gradient */}
          <div className="h-[3px] w-full bg-gradient-to-r from-teal via-teal/40 to-amber" />

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-night-500/50 px-6 py-4">
            <div>
              <h3 className="font-display text-xl text-night-50">Software Developer</h3>
              <p className="mt-0.5 font-mono text-sm text-night-300">
                FareIntelligence · Flight booking platform
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-sm border border-teal/40 bg-teal/5 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              June 2024 — Present
            </span>
          </div>

          <ul className="grid gap-3 px-6 py-6 sm:grid-cols-2">
            {HIGHLIGHTS.map((point) => (
              <li
                key={point}
                className="group relative rounded-sm py-1 pl-5 text-sm leading-relaxed text-night-200 transition-colors duration-200 hover:text-night-50"
              >
                <span className="absolute left-0 top-[9px] h-1.5 w-1.5 rounded-full bg-night-500 transition-colors duration-200 group-hover:bg-teal" />
                {point}
              </li>
            ))}
          </ul>

          <div className="border-t border-night-500/50 bg-amber/[0.04] px-6 py-4">
            <span className="inline-flex items-center gap-2 rounded-sm bg-amber/10 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-amber">
              <span aria-hidden="true">🏆</span>
              Best Employee of the Quarter — recognized for high-impact feature contributions and
              team collaboration
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}