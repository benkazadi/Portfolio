import { skills, projects } from '../data'

export default function Skills({ active, setActive }) {
  const sel = Object.values(skills).flat().find((s) => s.name === active)
  const hoverable = () => matchMedia('(hover: hover)').matches
  return (
    <div className="matrix">
      {Object.entries(skills).map(([domain, list], di) => (
        <div className="col" key={domain} data-r style={{ '--i': di }}>
          <h3 className="col-h"><span>{domain}</span><span className="mono muted">{String(list.length).padStart(2, '0')}</span></h3>
          <ul>
            {list.map((s) => (
              <li key={s.name}>
                <button className={`skill ${active === s.name ? 'on' : ''}`} aria-pressed={active === s.name}
                  onClick={() => setActive(active === s.name ? null : s.name)}
                  onPointerEnter={() => hoverable() && setActive(s.name)} onPointerLeave={() => hoverable() && setActive(null)}
                  onFocus={() => setActive(s.name)} onBlur={() => setActive(null)}>
                  <span className="nm">{s.name}</span>
                  <span className="use" aria-hidden="true">{projects.map((p) => <i key={p.id} className={s.used.includes(p.id) ? 'on' : ''} title={p.title} />)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="readout-line mono" aria-live="polite" data-r>
        {sel
          ? <><span>{sel.note}</span><span className="muted">Used in {sel.used.map((id) => projects.find((p) => p.id === id)?.title).join(', ')}. Matching rows are lit in the index above.</span></>
          : <span className="muted">Hover or select a skill. Each square is a project; filled means it was used there.</span>}
      </p>
    </div>
  )
}
