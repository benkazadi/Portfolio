import { writing } from '../data'

export default function Writing() {
  return (
    <ul className="notes">
      {writing.map((w, i) => (
        <li key={w.title} data-r style={{ '--i': i }}>
          <a href={w.href}>
            <span className="mono muted">{w.date}</span>
            <span className="nt">{w.title}</span>
            <span className="mono muted">{w.read}</span>
            <svg className="arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
