import { useEffect, useState } from 'react'

// A thin route strip pinned to the top of the viewport. The plane's position
// mirrors scroll progress, and the altitude readout ties reading progress to
// a flight-tracker metaphor rather than a generic progress bar.
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let ticking = false

    const update = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      setProgress(pct)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const altitude = Math.round(progress * 350)

  return (
    <div className="pointer-events-none fixed left-0 right-0 top-16 z-40 hidden sm:block" aria-hidden="true">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="relative h-px w-full bg-[repeating-linear-gradient(90deg,theme(colors.night.500)_0,theme(colors.night.500)_5px,transparent_5px,transparent_11px)]">
          <span
            className="absolute -top-3 -translate-x-1/2 text-sm text-teal transition-[left] duration-150 ease-out"
            style={{ left: `${progress * 100}%` }}
          >
            ✈
          </span>
        </div>
        <span
          className="absolute -translate-x-1/2 font-mono text-[9px] uppercase tracking-widest text-night-400 transition-[left] duration-150 ease-out"
          style={{ left: `${Math.min(94, Math.max(6, progress * 100))}%`, top: '10px' }}
        >
          FL{altitude}
        </span>
      </div>
    </div>
  )
}
