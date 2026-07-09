const EDUCATION = [
  {
    school: 'D Y Patil School of Management, Pune',
    location: 'Pune, MH',
    degree: 'Master Of Computer Application (MCA)',
    // period: '2020 — 2022',
  },
  {
    school: 'R C Patel Arts, Commerce And Science College, Shirpur',
    location: 'Shirpur, MH',
    degree: 'Bachelor Of Computer Application (BCA)',
    // period: '2017 — 2020',
  },
  {
    school: 'D.R. Junior College, Nandurbar',
    location: 'Nandurbar, MH',
    degree: 'Grade 12th',
    // period: '2016 — 2017',
  },
]

export default function Education() {
  return (
    <section id="education" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">05 · Education</p>

        <div className="mt-10 overflow-hidden rounded-md border border-night-500/50 bg-night-800/40 shadow-lg shadow-black/20 transition-colors duration-300 hover:border-night-400/60">
          {/* accent bar, echoes Hero/Experience gradient */}
          <div className="h-[3px] w-full bg-gradient-to-r from-teal via-teal/40 to-amber" />

          <div className="border-b border-night-500/50 px-6 py-4">
            <span className="inline-flex items-center gap-2 rounded-sm border border-teal/40 bg-teal/5 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-teal">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              Education history
            </span>
          </div>

          <ul className="relative px-6 py-6 sm:px-8">
            {/* connecting flight path */}
            <span
              aria-hidden="true"
              className="absolute bottom-8 left-[15px] top-8 hidden w-px bg-gradient-to-b from-teal/60 via-night-500/60 to-amber/60 sm:block"
            />

            {EDUCATION.map((entry, i) => (
              <li key={entry.school} className="group relative py-5 first:pt-0 last:pb-0 sm:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[1.6rem] hidden h-2.5 w-2.5 -translate-x-[calc(50%-0.5px)] rounded-full border-2 border-night-800 bg-night-400 transition-colors duration-200 group-hover:bg-teal sm:block"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-base font-semibold text-night-50 sm:text-lg">
                    {entry.school}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-widest text-night-400">
                    {entry.location}
                  </span>
                </div>

                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-display text-sm italic text-amber">{entry.degree}</p>
                  <span className="font-mono text-xs tracking-widest text-night-300">
                    {entry.period}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}