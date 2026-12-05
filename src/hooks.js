import { useEffect, useState } from 'react'
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const canHover = () => matchMedia('(hover: hover) and (pointer: fine)').matches
export const clamp01 = (n) => Math.min(1, Math.max(0, n))

export function useLocalTime(tz) {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => { const id = setInterval(() => setT(fmt()), 1000); return () => clearInterval(id) }, [tz])
  return t
}

// Calls fn(rect) on scroll/resize, throttled to one call per frame.
export function useFrameScroll(ref, fn) {
  useEffect(() => {
    const el = ref.current; if (!el) return
    let raf = 0
    const run = () => { raf = 0; fn(el.getBoundingClientRect()) }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    run(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])
}
