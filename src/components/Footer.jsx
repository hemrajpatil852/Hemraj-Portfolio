export default function Footer() {
  return (
    <footer className="border-t border-night-500/40 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-xs text-night-400 sm:flex-row">
        <span>© {new Date().getFullYear()} Hemraj Patil.</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-teal" />
          All systems operational
        </span>
      </div>
    </footer>
  )
}
