import { useEffect, useRef, useState } from 'react'
import { projects, domains } from '../data'
import { canHover } from '../hooks'
import Wire from './Wire'

export default function Work({ highlight }) {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(null)
  const [hov, setHov] = useState(null)
  const card = useRef(null)

  useEffect(() => {
    if (!canHover()) return
    let raf = 0
    const mv = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = card.current; if (!el) return
        const x = Math.min(e.clientX + 28, innerWidth - el.offsetWidth - 16)
        const y = Math.min(Math.max(e.clientY - el.offsetHeight / 2, 76), innerHeight - el.offsetHeight - 16)
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      })
    }
    addEventListener('pointermove', mv, { passive: true })
    return () => { removeEventListener('pointermove', mv); cancelAnimationFrame(raf) }
  }, [])

  const shown = projects.find((p) => p.id === hov)
  const count = (d) => (d === 'All' ? projects.length : projects.filter((p) => p.domain === d).length)

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by domain" data-r>
        {['All', ...domains].map((d) => (
          <button key={d} className="chip mono" aria-pressed={filter === d} onClick={() => { setFilter(d); setOpen(null) }}>{d}<sup>{count(d)}</sup></button>
        ))}
      </div>
      <ul className="index">
        {projects.map((p, i) => {
          const gone = filter !== 'All' && p.domain !== filter
          const isOpen = open === p.id && !gone
          const hl = highlight.includes(p.id)
          const dim = highlight.length > 0 && !hl
          return (
            <li key={p.id} className={`row ${gone ? 'gone' : ''} ${isOpen ? 'open' : ''} ${hl ? 'hl' : ''} ${dim ? 'dim' : ''}`} inert={gone} data-r style={{ '--i': i }}
              onPointerEnter={() => canHover() && setHov(p.id)} onPointerLeave={() => setHov(null)}>
              <div className="rc"><div className="rc-in">
                <button className="row-head" aria-expanded={isOpen} aria-controls={`d-${p.id}`} onClick={() => setOpen(isOpen ? null : p.id)}>
                  <span className="mono muted idx">{String(i + 1).padStart(2, '0')}</span>
                  <span className="title">{p.title}</span>
                  <span className="summary">{p.summary}</span>
                  <span className="mono muted meta">{p.domain} {p.year}</span>
                  <svg className="arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M5 13L13 5M6 5h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                </button>
                <div id={`d-${p.id}`} className="drawer" inert={!isOpen}>
                  <div className="drawer-in"><div className="drawer-body">
                    <div className="inline-wire"><Wire kind={p.kind} /></div>
                    <div>
                      <p>{p.notes}</p>
                      <ul className="pills mono">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                      <div className="plinks mono">{p.demo && <a href={p.demo} target='blank'>Live demo</a>}<a href={p.repo} target='blank'>Source</a></div>
                    </div>
                  </div></div>
                </div>
              </div></div>
            </li>
          )
        })}
      </ul>
      <div className={`float-card ${shown ? 'on' : ''}`} ref={card} aria-hidden="true">
        <Wire kind={shown?.kind ?? 'table'} />
        <span className="mono muted">{shown?.title ?? ''}</span>
      </div>
    </>
  )
}
