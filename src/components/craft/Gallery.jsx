import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { art } from '../../data'
import { reduced } from '../../hooks'

export default function Gallery() {
  const [i, setI] = useState(null)
  const thumbs = useRef([]), img = useRef(null), fromRect = useRef(null), closeBtn = useRef(null), opener = useRef(null)
  const strip = useRef(null), drag = useRef({ on: false, x: 0, left: 0, moved: false })

  const open = (idx) => { opener.current = thumbs.current[idx]; fromRect.current = thumbs.current[idx].getBoundingClientRect(); setI(idx) }
  const close = () => { setI(null); opener.current?.focus() }
  const step = (d) => setI((v) => (v + d + art.length) % art.length)

  useLayoutEffect(() => {
    if (i === null || !fromRect.current || !img.current) return
    const f = fromRect.current; fromRect.current = null
    if (reduced()) return
    const t = img.current.getBoundingClientRect(), s = f.width / t.width
    img.current.animate(
      [{ transform: `translate(${f.left - t.left - (t.width - f.width) / 2}px, ${f.top - t.top - (t.height - f.height) / 2}px) scale(${s})`, opacity: 0.4 }, { transform: 'none', opacity: 1 }],
      { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' })
  }, [i])

  useEffect(() => {
    if (i === null) return
    closeBtn.current?.focus()
    const k = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [i === null])

  const down = (e) => { if (e.pointerType !== 'mouse') return; const d = drag.current; d.on = true; d.moved = false; d.x = e.clientX; d.left = strip.current.scrollLeft }
  const move = (e) => { const d = drag.current; if (!d.on) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true; strip.current.scrollLeft = d.left - dx }
  const up = () => { drag.current.on = false }

  const a = i !== null ? art[i] : null
  return (
    <>
      <p className="muted small gallery-intro">
        Public-domain works I keep coming back to, a reference shelf for colour, value and composition. Click one to look closer.
      </p>
      <ul className="strip" ref={strip} tabIndex={0} aria-label="Artwork, scrollable" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
        {art.map((x, idx) => (
          <li key={x.title}>
            <button ref={(el) => (thumbs.current[idx] = el)} onClick={() => { if (!drag.current.moved) open(idx) }} aria-label={`Open ${x.title} by ${x.artist}`}>
              <img src={x.src} alt={`${x.title} by ${x.artist}, ${x.medium}`} loading="lazy" draggable="false" />
              <span className="mono muted cap">{x.artist} · {x.year}</span>
            </button>
          </li>
        ))}
      </ul>
      {a && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={a.title} onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img ref={img} src={a.src} alt={`${a.title} by ${a.artist}, ${a.medium}`} />
            <figcaption>
              <strong>{a.title}</strong> <span className="muted">{a.artist} · {a.medium}, {a.year}</span><br />
              <span className="muted small">{a.note}</span><br />
              <a className="mono small credit" href={a.credit} target="_blank" rel="noreferrer">Public domain · source ↗</a>
            </figcaption>
          </figure>
          <div className="lb-ctrl" onClick={(e) => e.stopPropagation()}>
            <button className="btn sm" onClick={() => step(-1)}>Previous</button>
            <button className="btn sm" onClick={() => step(1)}>Next</button>
            <button className="btn sm primary" ref={closeBtn} onClick={close}>Close</button>
          </div>
        </div>
      )}
    </>
  )
}
