import SplitFlap from './SplitFlap'

const ROW =
  'grid grid-cols-[80px_1fr] items-baseline gap-4 border-t border-night-500/50 py-3 first:border-t-0'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-radar-grid bg-grid px-6 pb-20 pt-16 md:pt-18"
    >
      {/* Ambient glow + a plane drifting the width of the hero, behind everything */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-teal/10 blur-[120px]" />
        <div className="absolute right-0 top-24 h-[280px] w-[280px] rounded-full bg-amber/10 blur-[110px]" />
        <span className="hero-plane absolute top-[18%] text-lg text-teal/40">✈</span>
      </div>
      <style>{`
        @keyframes fly-across {
          0%   { transform: translateX(-8vw) translateY(0); opacity: 0; }
          8%   { opacity: 0.7; }
          50%  { transform: translateX(55vw) translateY(-14px); }
          92%  { opacity: 0.7; }
          100% { transform: translateX(115vw) translateY(0); opacity: 0; }
        }
        .hero-plane { animation: fly-across 16s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hero-plane { animation: none; opacity: 0; }
        }
      `}</style>

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-6 flex animate-rise items-center gap-3 font-mono text-xs uppercase tracking-widest text-teal">
          <span className="h-2 w-2 animate-blink rounded-full bg-teal" />
          Now boarding · Pune, India
        </div>

        <div className="animate-rise overflow-hidden rounded-md border border-night-500/60 bg-night-700/60 shadow-2xl shadow-black/40">
          <div className="h-[3px] w-full bg-gradient-to-r from-teal via-teal/40 to-amber" />

          <div className="flex items-center justify-between border-b border-night-500/60 px-6 py-4 font-mono text-xs uppercase tracking-widest text-night-300">
            <span>Departures</span>
            <span>Terminal · Frontend</span>
          </div>

          <div className="px-6 py-8">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-amber">
              Software Engineer
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.05] text-night-50 sm:text-4xl md:text-5xl">
              <SplitFlap text="HEMRAJ PATIL" />
            </h1>

            <div className=" font-mono text-sm">
              <div className={ROW}>
                <span className="text-night-300">ROLE</span>
                <span className="text-night-100">Software Engineer — React.js · JavaScript (ES6+)</span>
              </div>
              <div className={ROW}>
                <span className="text-night-300">DOMAIN</span>
                <span className="inline-flex items-center gap-2 text-night-100">
                  <span aria-hidden="true">✈</span>
                  Airline · Travel-tech
                </span>
              </div>
              <div className={ROW}>
                <span className="text-night-300">STACK</span>
                <span className="text-night-100">
                  JavaScript (ES6+) · React.js · HTML5 · CSS3 · Tailwind CSS · Material‑UI · Axios
                </span>
              </div>
              <div className={ROW}>
                <span className="text-night-300">TOOLS</span>
                <span className="text-night-100">Git · GitHub · GitLab · JSON · XML</span>
              </div>
              <div className={ROW}>
                <span className="text-night-300">STATUS</span>
                <span className="inline-flex items-center gap-2 text-teal">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                  Available for opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        <p className="animate-rise delay-150 mx-auto mt-10 max-w-2xl text-balance text-center text-night-200 sm:text-lg">
          2+ years building fast, accessible interfaces for flight-booking and fare-analytics platforms -
          from component-based architecture to sub‑2s load times.
        </p>

        <div className="animate-rise delay-300 mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="rounded-sm bg-amber px-6 py-3 font-mono text-xs uppercase tracking-widest text-night-900 shadow-lg shadow-amber/0 transition-all hover:-translate-y-0.5 hover:shadow-amber/30"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-sm border border-night-400/60 px-6 py-3 font-mono text-xs uppercase tracking-widest text-night-100 transition-colors hover:border-teal hover:text-teal"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  )
}