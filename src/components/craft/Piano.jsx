import { useEffect, useRef, useState } from 'react'
import { piano } from '../../data'

const KEYS = [
  ['C4', 261.63], ['C#4', 277.18], ['D4', 293.66], ['D#4', 311.13], ['E4', 329.63],
  ['F4', 349.23], ['F#4', 369.99], ['G4', 392.0], ['G#4', 415.3], ['A4', 440.0],
  ['A#4', 466.16], ['B4', 493.88], ['C5', 523.25],
]

const parseTune = (s) => s.trim().split(/\s+/).map((t) => { const [n, b = '1'] = t.split(':'); return { n, b: +b || 1 } })

export default function Piano() {
  const audio = useRef(null), cv = useRef(null), raf = useRef(0), until = useRef(0), timers = useRef([])
  const [down, setDown] = useState(() => new Set())
  const [playing, setPlaying] = useState(null)
  const [total, setTotal] = useState(0)

  const draw = (buf) => {
    const c = cv.current; if (!c) return
    const g = c.getContext('2d'), { width: w, height: h } = c
    g.clearRect(0, 0, w, h)
    g.strokeStyle = getComputedStyle(c).color; g.lineWidth = 2.5; g.lineJoin = 'round'
    g.beginPath()
    for (let i = 0; i < (buf ? buf.length : 2); i++) {
      const x = buf ? (i / (buf.length - 1)) * w : i * w
      const y = buf ? (buf[i] / 255) * h : h / 2
      i ? g.lineTo(x, y) : g.moveTo(x, y)
    }
    g.stroke()
  }
  const loop = () => {
    const { a } = audio.current, buf = new Uint8Array(a.fftSize)
    a.getByteTimeDomainData(buf); draw(buf)
    if (performance.now() < until.current) raf.current = requestAnimationFrame(loop)
    else { raf.current = 0; draw(null) }
  }
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => { draw(null); return () => { cancelAnimationFrame(raf.current); clearTimers() } }, [])

  const ensure = () => {
    if (!audio.current) {
      const c = new (window.AudioContext || window.webkitAudioContext)()
      const a = c.createAnalyser(); a.fftSize = 1024
      const m = c.createGain(); m.gain.value = 0.9; m.connect(a); a.connect(c.destination)
      audio.current = { c, a, m }
    }
    if (audio.current.c.state === 'suspended') audio.current.c.resume()
    return audio.current
  }

  // dur (seconds) is set for tune notes; manual presses ring out for ~1.4s.
  const play = (name, freq, dur) => {
    const { c, m } = ensure(), now = c.currentTime
    const hold = dur ? Math.max(0.12, dur * 0.9) : 1.15
    const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain()
    o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = freq; o2.frequency.value = freq * 2
    g.gain.setValueAtTime(0.0001, now)
    g.gain.exponentialRampToValueAtTime(0.3, now + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, now + hold + 0.25)
    o.connect(g); o2.connect(g); g.connect(m)
    o.start(now); o2.start(now); o.stop(now + hold + 0.3); o2.stop(now + hold + 0.3)
    setDown((s) => new Set(s).add(name))
    setTimeout(() => setDown((s) => { const n = new Set(s); n.delete(name); return n }), dur ? Math.max(110, dur * 880) : 170)
    until.current = performance.now() + (hold + 0.4) * 1000
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  const stop = () => { clearTimers(); setPlaying(null) }
  const startTune = (i) => {
    clearTimers()
    const t = piano.learning[i], beat = 60 / (t.bpm || 100)
    let at = 0
    parseTune(t.tune).forEach(({ n, b }) => {
      const d = b * beat, k = KEYS.find((x) => x[0] === n)
      if (k) timers.current.push(setTimeout(() => play(k[0], k[1], d), at * 1000))
      at += d
    })
    timers.current.push(setTimeout(() => setPlaying(null), at * 1000 + 350))
    ensure() // inside the click, so the browser allows audio
    setTotal(at); setPlaying(i)
  }

  const onKey = (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
    const k = KEYS.find((x) => x[2] === e.key.toLowerCase())
    if (k) { e.preventDefault(); play(k[0], k[1]) }
  }

  let whites = 0
  return (
    <div className="two">
      <div>
        <p className="muted small">{piano.intro}</p>
        <canvas ref={cv} className="scope" width="800" height="90" aria-hidden="true" />
        <div className="keys" tabIndex={0} role="group" aria-label="One octave piano keyboard" data-captures onKeyDown={onKey}>
          {KEYS.map(([name, freq, hot]) => {
            const black = name.includes('#')
            if (!black) whites++
            return (
              <button key={name} tabIndex={-1} aria-label={name}
                className={`key ${black ? 'black' : 'white'} ${down.has(name) ? 'down' : ''}`}
                style={black ? { left: `calc(${whites * 12.5}% - 3.4%)` } : undefined}
                onPointerDown={(e) => { e.currentTarget.releasePointerCapture?.(e.pointerId); e.preventDefault(); play(name, freq) }}
                onPointerEnter={(e) => { if (e.buttons === 1) play(name, freq) }}>
                <span className="mono">{hot}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div>
        <h4 className="mono muted">Currently learning</h4>
        <ul className="plain">
          {piano.learning.map((l, i) => (
            <li key={l.piece} className={`${l.tune ? 'has-tune' : ''} ${playing === i ? 'playing' : ''}`}>
              <div><strong>{l.piece}</strong><br /><span className="muted">{l.composer}</span></div>
              {l.tune && (
                <button className={`play mono ${playing === i ? 'on' : ''}`} aria-pressed={playing === i}
                  aria-label={`${playing === i ? 'Stop' : 'Play'} ${l.piece}`}
                  onClick={() => (playing === i ? stop() : startTune(i))}>
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                    {playing === i ? <rect x="1" y="1" width="8" height="8" fill="currentColor" /> : <path d="M2 1l7 4-7 4z" fill="currentColor" />}
                  </svg>
                  {playing === i ? 'Stop' : 'Play'}
                </button>
              )}
              {playing === i && <div className="prog" aria-hidden="true"><i style={{ '--dur': `${total}s` }} /></div>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}