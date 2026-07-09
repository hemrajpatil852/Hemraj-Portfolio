import { useEffect, useRef, useState } from 'react'

// Colors pulled from the site's own palette (teal + amber) instead of a
// generic editor theme, so the "code" reads as part of this design system.
const KEYWORD = '#C586C0'   // const
const IDENT = '#5EEAD4'     // teal — variable name
const KEY = '#7DD3FC'       // property keys
const STRING = '#F2A65A'    // amber — string values
const PUNCT = '#7C89A3'     // muted — braces, colons, commas

// Each line pre-tokenized so the typewriter can reveal characters while
// keeping correct syntax colors, rather than typing plain white text.
const LINES = [
  [
    { t: 'const ', c: KEYWORD },
    { t: 'developer', c: IDENT },
    { t: ' = ', c: PUNCT },
    { t: '{', c: PUNCT },
  ],
  [
    { t: '  name', c: KEY },
    { t: ': ', c: PUNCT },
    { t: "'Hemraj Patil'", c: STRING },
    { t: ',', c: PUNCT },
  ],
  [
    { t: '  role', c: KEY },
    { t: ': ', c: PUNCT },
    { t: "'Frontend Developer'", c: STRING },
    { t: ',', c: PUNCT },
  ],
  [
    { t: '  stack', c: KEY },
    { t: ': [', c: PUNCT },
    { t: "'React'", c: STRING },
    { t: ', ', c: PUNCT },
    { t: "'Tailwind'", c: STRING },
    { t: ', ', c: PUNCT },
    { t: "'JS (ES6+)'", c: STRING },
    { t: '],', c: PUNCT },
  ],
  [
    { t: '  focus', c: KEY },
    { t: ': ', c: PUNCT },
    { t: "'flight booking & fare analytics'", c: STRING },
    { t: ',', c: PUNCT },
  ],
  [
    { t: '  status', c: KEY },
    { t: ': ', c: PUNCT },
    { t: "'available'", c: STRING },
    { t: ',', c: PUNCT },
  ],
  [{ t: '};', c: PUNCT }],
]

// Flatten each line's tokens into a per-character [{ch,color}] array —
// this is what actually gets revealed character by character.
const CHAR_LINES = LINES.map((tokens) =>
  tokens.flatMap((tok) => tok.t.split('').map((ch) => ({ ch, color: tok.c })))
)

export default function TerminalCard() {
  const [revealed, setRevealed] = useState(() => CHAR_LINES.map(() => 0))
  const [activeLine, setActiveLine] = useState(0)
  const started = useRef(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    const node = wrapRef.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(CHAR_LINES.map((l) => l.length))
      setActiveLine(CHAR_LINES.length)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          runTypewriter()
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  function runTypewriter() {
    let lineIndex = 0
    let charIndex = 0
    const counts = CHAR_LINES.map(() => 0)

    function step() {
      if (lineIndex >= CHAR_LINES.length) {
        setActiveLine(CHAR_LINES.length)
        return
      }
      setActiveLine(lineIndex)
      const line = CHAR_LINES[lineIndex]
      charIndex++
      counts[lineIndex] = charIndex
      setRevealed([...counts])

      if (charIndex < line.length) {
        setTimeout(step, 16)
      } else {
        lineIndex++
        charIndex = 0
        setTimeout(step, 110)
      }
    }
    step()
  }

  const isDone = activeLine >= CHAR_LINES.length

  return (
    <div
      ref={wrapRef}
      className="overflow-hidden rounded-lg border border-night-500/60 bg-[#0D1424] shadow-xl shadow-black/40 ring-1 ring-white/[0.02]"
    >
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-night-500/50 bg-night-800/60 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex items-center gap-1.5 rounded-t-sm border-b-2 border-teal/70 bg-night-900/60 px-2.5 py-1">
          <span className="rounded-[3px] bg-amber/20 px-1 font-mono text-[9px] font-bold text-amber">JS</span>
          <span className="font-mono text-[11px] text-night-200">profile.js</span>
        </div>
      </div>

      {/* Code body */}
      <pre className="m-0 flex min-h-[188px] gap-4 overflow-x-auto px-0 py-4 font-mono text-[13px] leading-6">
        {/* Gutter */}
        <div className="select-none border-r border-night-500/40 px-3 text-right text-night-500">
          {CHAR_LINES.map((_, i) => (
            <div key={i} className={i === activeLine && !isDone ? 'text-night-300' : ''}>
              {i + 1}
            </div>
          ))}
        </div>

        {/* Code */}
        <code className="flex-1 pr-5">
          {CHAR_LINES.map((chars, i) => (
            <div key={i}>
              {chars.slice(0, revealed[i]).map((c, j) => (
                <span key={j} style={{ color: c.color }}>
                  {c.ch}
                </span>
              ))}
              {!isDone && i === activeLine && (
                <span className="ml-0.5 inline-block h-[15px] w-[7px] translate-y-[2px] animate-blink bg-teal align-middle" />
              )}
            </div>
          ))}
          {isDone && (
            <span className="ml-0.5 inline-block h-[15px] w-[7px] translate-y-[2px] animate-blink bg-teal align-middle" />
          )}
        </code>
      </pre>
    </div>
  )
}