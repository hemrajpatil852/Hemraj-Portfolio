import TerminalCard from './TerminalCard'

export default function About() {
  return (
    <section id="about" className="px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[200px_1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">01 · About</p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-night-50 sm:text-3xl">
              I build interfaces that make complex systems feel simple.
            </h2>
            <p className="mt-5 leading-relaxed text-night-200">
              I'm a frontend developer with 2+ years of experience building scalable web applications
              with JavaScript (ES6+), React.js, and Tailwind CSS. Most of that time has been spent inside
              the fast-moving world of travel tech - flight search, booking flows, and reservation systems
              where performance and reliability aren't optional.
            </p>
            <p className="mt-4 leading-relaxed text-night-200">
              I care about component-based architecture, performance optimization, and the small
              interaction details that make a booking flow feel trustworthy rather than fragile. Outside
              of shipping features, I focus on cross-device consistency and cutting load times without
              cutting corners.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-widest text-night-300">
              <span className="rounded-sm border border-night-500/60 px-3 py-1.5">MCA, D.Y. Patil</span>
              <span className="rounded-sm border border-night-500/60 px-3 py-1.5">Pune, India</span>
              {/* <span className="rounded-sm border border-night-500/60 px-3 py-1.5">Employee of the Quarter</span> */}
            </div>
          </div>
          <TerminalCard />
        </div>
      </div>
    </section>
  )
}
