import { useRef } from 'react'
import { about, profile } from '../data'
import { clamp01, reduced, useFrameScroll } from '../hooks'

export default function About() {
  const ref = useRef(null)
  useFrameScroll(ref, (r) => {
    const p = reduced() ? 1 : clamp01((innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.3))
    ref.current.style.setProperty('--p', p.toFixed(3))
  })
  const words = about.statement.split(' ')
  return (
    <div className="about">
      <p ref={ref} className="lit">
        {words.map((w, i) => <span key={i} style={{ '--w': (i / words.length).toFixed(3) }}>{w} </span>)}
      </p>
      <div className="about-side">
        <figure className="portrait" data-r>
          <div className="frame">
            {about.photo ? <img src={about.photo} alt={profile.name} /> : <span className="mono-mark" aria-hidden="true">{profile.initials}</span>}
            <i className="tick tl" /><i className="tick tr" /><i className="tick bl" /><i className="tick br" />
          </div>
          <figcaption className="mono muted">{about.caption}</figcaption>
        </figure>
      </div>
    </div>
  )
}
