const GROUPS = [
  {
    label: 'Frontend',
    // code: 'GATE A',
    accent: 'from-teal to-teal/20',
    dot: 'bg-teal',
    chip: 'border-teal/30 bg-teal/5 text-teal hover:border-teal/70 hover:bg-teal/10',
    items: ['JavaScript (ES6+)', 'React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Material-UI', 'Axios'],
  },
  {
    label: 'Tools & Platforms',
    // code: 'GATE B',
    accent: 'from-amber to-amber/20',
    dot: 'bg-amber',
    chip: 'border-amber/30 bg-amber/5 text-amber hover:border-amber/70 hover:bg-amber/10',
    items: ['Git', 'GitHub', 'GitLab', 'JSON', 'XML'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="border-y border-night-500/40 bg-night-800/40 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">02 · Skills</p>
        {/* <h2 className="mt-2 font-display text-2xl font-semibold text-night-50 sm:text-3xl">
          Tools of the trade
        </h2> */}

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {GROUPS.map((group) => (
            <div
              key={group.label}
              className="group overflow-hidden rounded-md border border-night-500/50 bg-night-900/40 transition-colors duration-300 hover:border-night-400/70"
            >
              {/* accent bar */}
              <div className={`h-[3px] w-full bg-gradient-to-r ${group.accent}`} />

              <div className="p-6">
                <div className="mb-5 flex items-center justify-between">
                  {/* <span className="inline-flex items-center gap-2 rounded-sm border border-night-500/60 bg-night-800/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-night-300">
                    <span className={`h-1.5 w-1.5 rounded-full ${group.dot}`} />
                    {group.code}
                  </span> */}
                  <span className="font-mono text-[10px] uppercase tracking-widest text-night-500">
                    {String(group.items.length).padStart(2, '0')} skills
                  </span>
                </div>

                <h3 className="mb-4 font-display text-lg text-night-50">{group.label}</h3>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className={`cursor-default rounded-sm border px-3 py-1.5 font-mono text-xs transition-all duration-200 hover:-translate-y-0.5 ${group.chip}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}