// A thin route line with a drifting plane marker — echoes a flight-tracker
// map, used sparingly between sections rather than as constant chrome.
export default function FlightRoute({ code = '' }) {
  return (
    <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-2 opacity-70">
      <span className="font-mono text-[10px] uppercase tracking-widest text-night-400">{code}</span>
      <div className="relative h-px flex-1 bg-[repeating-linear-gradient(90deg,theme(colors.night.400)_0,theme(colors.night.400)_6px,transparent_6px,transparent_14px)]">
        <span className="absolute -top-2 left-1/2 -translate-x-1/2 animate-drift text-teal">✈</span>
      </div>
    </div>
  )
}
