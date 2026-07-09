export default function Education() {
  return (
    <section id="education" className="border-y border-night-500/40 bg-night-800/40 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">05 · Education</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-night-50 sm:text-3xl">Credentials</h2>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-md border border-night-500/50 bg-night-900/40 px-6 py-5">
          <div>
            <h3 className="font-display text-lg text-night-50">Master of Computer Applications (MCA)</h3>
            <p className="font-mono text-sm text-night-300">D.Y. Patil School of Management</p>
          </div>
          <span className="rounded-sm border border-night-500/60 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-night-300">
            Graduate
          </span>
        </div>
      </div>
    </section>
  )
}
