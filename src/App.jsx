import { Analytics } from "@vercel/analytics/react"
import { useCallback, useEffect, useState } from 'react'
import Backdrop from './components/Backdrop'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Section from './components/Section'
import About from './components/About'
import Work from './components/Work'
import Skills from './components/Skills'
import Craft from './components/Craft'
import Writing from './components/Writing'
import Footer from './components/Footer'
import { accents, projects, skills } from './data'
import { reduced } from './hooks'

const SECTIONS = [['about', 'About'], ['work', 'Work'], ['skills', 'Toolkit'], ['craft', 'Craft'], ['writing', 'Writing'], ['contact', 'Contact']]
const root = document.documentElement

export default function App() {
  const [theme, setTheme] = useState(root.dataset.theme)
  const [hue, setHueState] = useState(() => parseFloat(getComputedStyle(root).getPropertyValue('--hue')) || 152)
  const [skill, setSkill] = useState(null)
  const [active, setActive] = useState('')

  const setHue = useCallback((h) => {
    root.style.setProperty('--hue', h); setHueState(h)
    try { localStorage.setItem('hue', h) } catch {}
  }, [])
  const toggleTheme = useCallback(() => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
    const apply = () => { root.dataset.theme = next; setTheme(next); try { localStorage.setItem('theme', next) } catch {} }
    if (document.startViewTransition && !reduced()) document.startViewTransition(apply); else apply()
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, textarea, [data-captures]')) return
      const k = e.key.toLowerCase()
      if (k === 't') toggleTheme()
      else if (k === 'a') { const i = accents.findIndex((a) => Math.abs(a.hue - hue) < 1); setHue(accents[(i + 1) % accents.length].hue) }
      else if (/^[1-7]$/.test(k)) document.getElementById(SECTIONS[+k - 1][0])?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' })
    }
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey)
  }, [toggleTheme, setHue, hue])

  useEffect(() => {
    const pending = new Set()
    const show = (el) => { el.setAttribute('data-in', ''); pending.delete(el); reveal.unobserve(el) }
    const reveal = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) show(e.target) }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 })
    document.querySelectorAll('[data-r]').forEach((el) => { pending.add(el); reveal.observe(el) })
    const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    SECTIONS.forEach(([id]) => { const el = document.getElementById(id); el && spy.observe(el) })
    const sp = () => {
      root.style.setProperty('--sp', (scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4))
      pending.forEach((el) => { if (el.getBoundingClientRect().bottom < 0) show(el) }) // jumped past it
    }
    sp(); addEventListener('scroll', sp, { passive: true })
    return () => { reveal.disconnect(); spy.disconnect(); removeEventListener('scroll', sp) }
  }, [])

  const used = skill ? Object.values(skills).flat().find((s) => s.name === skill)?.used ?? [] : []
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Backdrop />
      <Nav sections={SECTIONS} active={active} theme={theme} toggleTheme={toggleTheme} hue={hue} setHue={setHue} />
      <Hero />
      <main>
        <Section i={1} id="about" label="About" title="Engineer first, with an eye for detail."><About /></Section>
        <Section i={2} id="work" label="Work" title="Selected work" meta={`${projects.length} projects`}><Work highlight={used} /></Section>
        <Section i={3} id="skills" label="Toolkit" title="Tools I reach for"><Skills active={skill} setActive={setSkill} /></Section>
        <Section i={5} id="craft" label="Craft" title="Off-screen craft" meta="piano / chess / art"><Craft /></Section>
        <Section i={6} id="writing" label="Writing" title="Notes"><Writing /></Section>
      </main>
      <Footer sections={SECTIONS} toggleTheme={toggleTheme} />
      <Analytics />
    </>
  )
}