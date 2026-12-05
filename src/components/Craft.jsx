import { useState } from 'react'
import Piano from './craft/Piano'
import ChessBoard from './craft/Chess'
import Gallery from './craft/Gallery'

const TABS = [['Piano', Piano], ['Chess', ChessBoard], ['Art', Gallery]]

export default function Craft() {
  const [tab, setTab] = useState(0)
  const onKey = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    const n = (tab + d + TABS.length) % TABS.length
    setTab(n); document.getElementById(`tab-${n}`)?.focus()
  }
  const Panel = TABS[tab][1]
  return (
    <div className="craft">
      <div className="tabs mono" role="tablist" aria-label="Hobbies" onKeyDown={onKey} data-r style={{ '--t': tab }}>
        {TABS.map(([label], i) => (
          <button key={label} id={`tab-${i}`} role="tab" aria-selected={tab === i} aria-controls="craft-panel" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}>
            <span className="muted">{String(i + 1).padStart(2, '0')}</span> {label}
          </button>
        ))}
        <i className="ind" aria-hidden="true" />
      </div>
      <div key={tab} id="craft-panel" className="panel-in" role="tabpanel" aria-labelledby={`tab-${tab}`}><Panel /></div>
    </div>
  )
}
