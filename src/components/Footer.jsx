import { useState } from 'react'
import { profile } from '../data'
import { useLocalTime } from '../hooks'

export default function Footer({ sections, toggleTheme }) {
  const [copied, setCopied] = useState(false)
  const time = useLocalTime(profile.timeZone)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email) } catch { /* clipboard blocked */ }
    setCopied(true); setTimeout(() => setCopied(false), 1800)
  }
  return (
    <footer id="contact" className="foot wrap" aria-labelledby="h-contact">
      <div className="sec-head" data-r>
        <span className="mono marker"><b>{String(sections.length).padStart(2, '0')}</b> // CONTACT</span><i className="rule" />
        <span className="mono muted">{profile.city} {time}</span>
      </div>
      <h2 id="h-contact" className="mask big" data-r><span>Let’s build something precise.</span></h2>
      <p className="lede" data-r>{profile.availability}. Email is fastest, and I reply within two working days.</p>
      <div className="email-row" data-r>
        <button className="email" onClick={copy} aria-label={`Copy email address ${profile.email}`}>{profile.email}</button>
        <span className={`toast mono ${copied ? 'show' : ''}`} role="status">{copied ? 'Copied' : ''}</span>
      </div>
      <div className="foot-grid">
        <div data-r><h4 className="mono muted">Navigate</h4><ul>{sections.slice(0, -1).map(([id, l]) => <li key={id}><a href={`#${id}`}>{l}</a></li>)}</ul></div>
        <div data-r style={{ '--i': 1 }}><h4 className="mono muted">Elsewhere</h4><ul>{profile.socials.map((s) => <li key={s.label}><a href={s.href} rel="noopener noreferrer">{s.label}</a></li>)}</ul></div>
        <div data-r style={{ '--i': 2 }}><h4 className="mono muted">Colophon</h4><p className="small muted">Set in Inter and JetBrains Mono. Built with React and Vite. No trackers, no cookies.</p></div>
      </div>
      <div className="wordmark" aria-hidden="true" data-r>{profile.name}</div>
      <div className="foot-base mono muted">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="keys-hint"><kbd>T</kbd> theme <kbd>A</kbd> accent <kbd>1</kbd>–<kbd>{sections.length}</kbd> sections</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
