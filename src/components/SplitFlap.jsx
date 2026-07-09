import { useEffect, useRef, useState } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 -.,/'

// Departure-board style split-flap text reveal.
// Each character cycles through random glyphs before locking to its target,
// staggered left-to-right, mirroring an airport board refreshing a row.
export default function SplitFlap({ text, className = '', delay = 0, speed = 28 }) {
  const [display, setDisplay] = useState(() => text.split('').map(() => ' '))
  const reduceMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (reduceMotion.current) {
      setDisplay(text.split(''))
      return
    }

    let timeouts = []
    const chars = text.split('')

    chars.forEach((target, i) => {
      const startDelay = delay + i * 45
      const ticks = 6 + Math.floor(Math.random() * 5)
      for (let t = 0; t < ticks; t++) {
        timeouts.push(
          setTimeout(() => {
            setDisplay((prev) => {
              const next = [...prev]
              next[i] = target === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]
              return next
            })
          }, startDelay + t * speed)
        )
      }
      timeouts.push(
        setTimeout(() => {
          setDisplay((prev) => {
            const next = [...prev]
            next[i] = target
            return next
          })
        }, startDelay + ticks * speed)
      )
    })

    return () => timeouts.forEach(clearTimeout)
  }, [text, delay, speed])

  return (
    <span className={`split-flap ${className}`} aria-label={text}>
      {display.map((ch, i) => (
        <span key={i} aria-hidden="true">
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  )
}
