import { useRef, useState } from 'react'
import { experience } from '../data'
import { clamp01, reduced, useFrameScroll } from '../hooks'

export default function Experience() {
  const ref = useRef(null)
  const [lit, setLit] = useState(0)
  useFrameScroll(ref, (r) => {
    const p = reduced() ? 1 : clamp01((innerHeight * 0.65 - r.top) / r.height)
    ref.current.style.setProperty('--rp', p.toFixed(3))
    const n = reduced() ? experience.length : Math.round(p * experience.length * 1.15 + 0.35)
    setLit((v) => { const k = Math.min(experience.length, n); return k === v ? v : k })
  })
  return (
    <ol className="timeline" ref={ref}>
      <i className="rail" aria-hidden="true"><i className="fill" /></i>
      {experience.map((e, i) => (
        <li key={e.range} className={i < lit ? 'on' : ''} data-r>
          <i className="node" aria-hidden="true" />
          <span className="mono muted when">{e.range}</span>
          <div>
            <h3>{e.role}<span className="muted">, {e.org}</span></h3>
            <ul className="bullets">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </li>
      ))}
    </ol>
  )
}
