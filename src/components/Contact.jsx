const CHANNELS = [
  { label: 'Email', value: 'hemrajpatil5257@gmail.com', href: 'mailto:hemrajpatil5257@gmail.com' },
  { label: 'Phone', value: '+91 91306 03602', href: 'tel:+919130603602' },
  { label: 'LinkedIn', value: 'linkedin.com/in/hemrajpatil', href: 'https://linkedin.com' },
]

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">06 · Arrivals</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-night-50 sm:text-3xl">
          Let's build something reliable.
        </h2>
        <p className="mt-4 max-w-xl text-night-200">
          Open to frontend developer roles and freelance work. Fastest way to reach me is email —
          I usually reply within a day.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {CHANNELS.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              className="group rounded-md border border-night-500/50 bg-night-800/40 px-5 py-4 transition-colors hover:border-teal/50"
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-night-400 group-hover:text-teal">
                {channel.label}
              </p>
              <p className="mt-1 break-words font-mono text-sm text-night-100">{channel.value}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
