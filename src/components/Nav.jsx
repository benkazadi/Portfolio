import { useEffect, useRef, useState } from 'react'
import { accents, profile } from '../data'

function Accent({ hue, setHue }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const out = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    addEventListener('pointerdown', out); addEventListener('keydown', esc)
    return () => { removeEventListener('pointerdown', out); removeEventListener('keydown', esc) }
  }, [open])
  return (
    <div className="accent" ref={ref}>
      <button className="icon" aria-label="Change accent colour" aria-expanded={open} onClick={() => setOpen(!open)}><i className="swatch" /></button>
      {open && (
        <div className="pop" role="group" aria-label="Accent colour">
          <div className="swatches">
            {accents.map((a) => (
              <button key={a.name} className={`sw ${Math.abs(a.hue - hue) < 1 ? 'on' : ''}`} style={{ '--h': a.hue }} aria-label={a.name} aria-pressed={Math.abs(a.hue - hue) < 1} onClick={() => setHue(a.hue)} />
            ))}
          </div>
          <label className="mono muted hue-row">Custom hue
            <input type="range" min="0" max="360" value={Math.round(hue)} onChange={(e) => setHue(+e.target.value)} />
          </label>
        </div>
      )}
    </div>
  )
}

export default function Nav({ sections, active, theme, toggleTheme, hue, setHue }) {
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    if (!menu) return
    const esc = (e) => e.key === 'Escape' && setMenu(false)
    addEventListener('keydown', esc); return () => removeEventListener('keydown', esc)
  }, [menu])
  return (
    <header className="nav">
      <div className="nav-in wrap">
        <a className="brand" href="#top" aria-label={`${profile.name}, back to top`}><i />{profile.initials}</a>
        <nav className="links" aria-label="Sections">
          {sections.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}><span className="mono">{i + 1}</span>{label}</a>
          ))}
        </nav>
        <div className="tools">
          <Accent hue={hue} setHue={setHue} />
          <button className="icon" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M8 2a6 6 0 0 0 0 12z" fill="currentColor" /></svg>
          </button>
          <button className="icon burger" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu(!menu)}><i /><i /></button>
        </div>
      </div>
      <i className="sp" aria-hidden="true" />
      <div className={`sheet ${menu ? 'open' : ''}`} aria-hidden={!menu} inert={!menu}>
        {sections.map(([id, label], i) => (
          <a key={id} href={`#${id}`} onClick={() => setMenu(false)}><span className="mono muted">{String(i + 1).padStart(2, '0')}</span>{label}</a>
        ))}
      </div>
    </header>
  )
}
