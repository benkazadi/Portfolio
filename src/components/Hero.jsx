import { useEffect, useRef } from 'react'
import { profile } from '../data'
import { canHover, useLocalTime } from '../hooks'

function Magnetic({ children }) {
  const ref = useRef(null)
  const move = (e) => {
    if (!canHover()) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.28}px, ${(e.clientY - (r.top + r.height / 2)) * 0.4}px)`
  }
  return <span className="magnetic" ref={ref} onPointerMove={move} onPointerLeave={() => { ref.current.style.transform = '' }}>{children}</span>
}

function Line({ text, d, letters, muted }) {
  return (
    <span className={`line ${muted ? 'muted' : ''}`}>
      <span className="inner" style={{ '--d': d }}>
        {text.split(' ').map((w, wi) => (
          <span className="word" key={wi}>
            {[...w].map((c, ci) => <span key={ci} className="l" ref={(el) => el && letters.current.push(el)}>{c}</span>)}{' '}
          </span>
        ))}
      </span>
    </span>
  )
}

export default function Hero() {
  const time = useLocalTime(profile.timeZone)
  const letters = useRef([])
  const sp = useRef(null), vp = useRef(null)
  letters.current = []

  useEffect(() => {
    let raf = 0
    const f = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      if (sp.current) sp.current.textContent = String(Math.round((scrollY / Math.max(1, max)) * 100)).padStart(2, '0') + '%'
      if (vp.current) vp.current.textContent = `${innerWidth}×${innerHeight}`
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(f) }
    f(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])

  const move = (e) => {
    if (!canHover()) return
    letters.current.forEach((el) => {
      const r = el.getBoundingClientRect()
      const p = Math.max(0, 1 - Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) / 180)
      el.style.setProperty('--p', p.toFixed(3))
    })
  }
  const leave = () => letters.current.forEach((el) => el.style.setProperty('--p', 0))

  return (
    <header id="top" className="hero wrap" onPointerMove={move} onPointerLeave={leave}>
      <div className="hero-grid">
        <div className="hero-main">
          <p className="status mono" role="status">
            <span className={`dot ${profile.available ? 'on' : ''}`} aria-hidden="true" />{profile.availability}
          </p>
          <h1 aria-label={`${profile.name}, ${profile.role}`}>
            <span aria-hidden="true">
              <Line text={profile.name} d={0} letters={letters} />
              <Line text={`${profile.role}.`} d={110} letters={letters} muted />
            </span>
          </h1>
          <p className="lede hero-in" style={{ '--d': 380 }}>{profile.statement}</p>
          <div className="cta-row hero-in" style={{ '--d': 480 }}>
            <Magnetic><a className="btn primary" href="#contact">Start a conversation</a></Magnetic>
            <a className="btn" href="#work">See selected work</a>
          </div>
        </div>
        <dl className="panel mono hero-in" style={{ '--d': 560 }} aria-label="Live readout">
          <i className="tick tl" /><i className="tick tr" /><i className="tick bl" /><i className="tick br" />
          <div><dt className="muted">Local time</dt><dd>{profile.city} {time}</dd></div>
          <div><dt className="muted">Status</dt><dd>{profile.available ? 'Available' : 'Booked'}</dd></div>
          <div><dt className="muted">Scrolled</dt><dd ref={sp}>00%</dd></div>
          <div><dt className="muted">Viewport</dt><dd ref={vp}>0×0</dd></div>
        </dl>
      </div>
      <div className="marquee hero-in" style={{ '--d': 700 }} aria-label="Technologies">
        <div className="track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1 || undefined}>
              {profile.stack.map((s) => <li key={s} className="mono"><i />{s}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </header>
  )
}
