import { useEffect } from 'react'
import { canHover, reduced } from '../hooks'

// Matte dot grid; dots near the cursor light up in the accent colour.
export default function Backdrop() {
  useEffect(() => {
    if (!canHover() || reduced()) return
    const root = document.documentElement
    let raf = 0
    const on = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => { root.style.setProperty('--mx', e.clientX + 'px'); root.style.setProperty('--my', e.clientY + 'px') })
    }
    addEventListener('pointermove', on, { passive: true })
    return () => { removeEventListener('pointermove', on); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div className="backdrop" aria-hidden="true">
      <i className="dots" /><i className="dots lit" /><i className="guides" /><i className="grain" />
    </div>
  )
}
