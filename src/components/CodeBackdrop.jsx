// A fixed layer of faint code fragments behind the whole page — the
// "developer" counterpart to the flight-radar grid, at low enough opacity
// that it reads as texture, not content. Positions are fixed percentages
// so it feels like a backdrop, not competing with the real UI.
const TOKENS = [
  { t: '<Component />', top: '6%', left: '4%', color: 'teal', size: 'text-sm', rotate: '-4deg' },
  { t: 'const dev = () =>', top: '14%', left: '78%', color: 'amber', size: 'text-xs', rotate: '3deg' },
  { t: '{ display: flex }', top: '28%', left: '10%', color: 'night', size: 'text-xs', rotate: '-2deg' },
  { t: 'npm run build', top: '38%', left: '85%', color: 'teal', size: 'text-xs', rotate: '2deg' },
  { t: 'useState(null)', top: '48%', left: '2%', color: 'amber', size: 'text-sm', rotate: '-3deg' },
  { t: 'git commit -m "ship"', top: '58%', left: '72%', color: 'night', size: 'text-xs', rotate: '4deg' },
  { t: 'async / await', top: '68%', left: '8%', color: 'teal', size: 'text-xs', rotate: '-2deg' },
  { t: 'export default App', top: '78%', left: '80%', color: 'amber', size: 'text-xs', rotate: '2deg' },
  { t: '</>', top: '88%', left: '15%', color: 'teal', size: 'text-lg', rotate: '-6deg' },
  { t: 'Array.map()', top: '20%', left: '46%', color: 'night', size: 'text-xs', rotate: '3deg' },
  { t: 'status: 200 OK', top: '92%', left: '55%', color: 'amber', size: 'text-xs', rotate: '-3deg' },
]

const COLOR_CLASS = {
  teal: 'text-teal',
  amber: 'text-amber',
  night: 'text-night-300',
}

export default function CodeBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.06]"
      aria-hidden="true"
    >
      {TOKENS.map((token, i) => (
        <span
          key={i}
          className={`absolute whitespace-nowrap font-mono ${token.size} ${COLOR_CLASS[token.color]}`}
          style={{ top: token.top, left: token.left, transform: `rotate(${token.rotate})` }}
        >
          {token.t}
        </span>
      ))}
    </div>
  )
}
