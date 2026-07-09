const CHANNELS = [
  {
    label: 'Email',
    value: 'hemrajpatil5257@gmail.com',
    href: 'mailto:hemrajpatil5257@gmail.com',
    prompt: 'email',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+91 91306 03602',
    href: 'tel:+919130603602',
    prompt: 'call',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.11 4.18 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13.99.36 1.96.68 2.89a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.19-1.24a2 2 0 0 1 2.11-.45c.93.32 1.9.55 2.89.68A2 2 0 0 1 22 16.92Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/hemrajpatil',
    href: 'https://linkedin.com',
    prompt: 'connect',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.4 8.75h3.12V21H3.4V8.75Zm6.06 0h2.99v1.68h.04c.42-.77 1.44-1.58 2.96-1.58 3.16 0 3.75 2 3.75 4.63V21h-3.12v-5.9c0-1.4-.03-3.21-1.98-3.21-1.98 0-2.28 1.5-2.28 3.11V21H9.46V8.75Z" />
      </svg>
    ),
  },
]

function TerminalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 9 3 3-3 3" />
      <path d="M13 15h4" />
    </svg>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">06 · Arrivals</p>

        <div className="mt-6 overflow-hidden rounded-md border border-night-500/50 bg-night-800/40 shadow-lg shadow-black/20">
          {/* accent bar, matches other sections */}
          <div className="h-[3px] w-full bg-gradient-to-r from-teal via-teal/40 to-amber" />

          {/* terminal-style header bar */}
          <div className="flex items-center justify-between border-b border-night-500/50 bg-night-900/60 px-5 py-3">
            <div className="flex items-center gap-2 font-mono text-xs text-night-400">
              <TerminalIcon />
              <span>~/hemraj-patil/status</span>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-teal">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
              </span>
              Open to work
            </span>
          </div>

          <div className="px-6 py-8 sm:px-8">
            <h2 className="font-display text-2xl font-semibold text-night-50 sm:text-3xl">
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-4 max-w-xl text-night-200">
              Open to frontend developer roles and freelance work. Fastest way to reach me is
              email — I usually reply within a day.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {CHANNELS.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="group relative overflow-hidden rounded-md border border-night-500/50 bg-night-900/50 px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/50 hover:bg-night-900/80"
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-night-500 group-hover:text-teal">
                    <span className="text-teal/70 group-hover:text-teal">$</span>
                    <span>{channel.prompt}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2.5">
                    <span className="h-4 w-4 shrink-0 text-night-400 transition-colors group-hover:text-teal">
                      {channel.icon}
                    </span>
                    <p className="break-words font-mono text-sm text-night-100">
                      {channel.value}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-teal transition-transform duration-300 group-hover:scale-x-100"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}