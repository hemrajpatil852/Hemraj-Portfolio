const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-night-500/60 bg-night-900/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-sm tracking-widest text-teal">
          HEMRAJ PATIL<span className="text-night-300">/DEVLOPVER</span>
        </a>
        <ul className="hidden gap-8 font-mono text-xs uppercase tracking-widest text-night-200 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-teal">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {/* <a
          href="#contact"
          className="rounded-sm border border-amber/50 px-4 py-2 font-mono text-xs uppercase tracking-widest text-amber transition-colors hover:bg-amber hover:text-night-900"
        >
          Call
        </a> */}
      </nav>
    </header>
  )
}
