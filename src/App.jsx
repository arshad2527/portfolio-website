import { useEffect, useState } from 'react'
import photo from './assets/arshad.jpg'
import { Ic, Logo, Rise, Head, Led, toggleTheme } from './ui.jsx'
import { SVC, TYPES, WHEN, TOOLS, TAPE1 } from './data.js'
import { Work, Services, Tools, Contact, Footer } from './Sections.jsx'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

function useScrollFx() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('[data-rise]').forEach(el => io.observe(el))
    const lits = [...document.querySelectorAll('[data-lit]')]
    let raf = 0
    const run = () => { raf = 0; lits.forEach(e => { const r = e.getBoundingClientRect(); e.style.setProperty('--l', clamp((.92 - (r.top + r.height / 2) / innerHeight) / .3).toFixed(3)) }) }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    run(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { io.disconnect(); removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
}

const LINKS = [['work', 'Projects'], ['about', 'About'], ['services', 'Services'], ['tools', 'Toolbox'], ['contact', 'Contact']]

function Nav() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  useEffect(() => { const on = () => setOpen(false); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on) }, [])
  const flip = e => { const next = theme === 'dark' ? 'light' : 'dark'; setTheme(next); toggleTheme(e, next) }
  return (
    <header className="nav"><div className="bar">
      <a className="brand" href="#top"><Logo />Arshad<sup>®</sup></a>
      <nav className="links" aria-label="Sections">{LINKS.map(([id, l]) => <a key={id} href={'#' + id}>{l}</a>)}</nav>
      <div className="right">
        <Led />
        <button className="dn" data-t={theme} onClick={flip} aria-label="Switch day or night"><i /><span>{theme === 'dark' ? 'Night' : 'Day'}</span></button>
        <a className="btn o hide-s" href="#contact">Hire me</a>
        <button className="burger" onClick={() => setOpen(o => !o)} aria-label="Menu" aria-expanded={open}><Ic n={open ? 'x' : 'menu'} /></button>
      </div>
    </div>
    <nav className="drop" data-open={open || undefined} aria-label="Mobile">{LINKS.map(([id, l]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{l}</a>)}<a className="btn o" href="#contact" onClick={() => setOpen(false)}>Hire me</a></nav>
    </header>
  )
}

const star = Array.from({ length: 32 }, (_, i) => { const a = i * Math.PI / 16, r = i % 2 ? 43 : 50; return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}` }).join(' ')

function Hero() {
  return (
    <section className="hero" id="top"><div className="wrap hgrid">
      <div className="hl">
        <p className="eyebrow"><i />CS student · Open for freelance</p>
        <h1 data-rise>
          <span className="ln"><span className="in" style={{ '--i': 0 }}>I build</span></span>
          <span className="ln"><span className="in" style={{ '--i': 1 }}>smart <mark>things.</mark></span></span>
        </h1>
        <p className="intro">I’m Arshad, a CS student who also studied journalism. I build chatbots, AI agents and automations, edit video, and write. Open for freelance work.</p>
        <div className="cta"><a className="btn o" href="#work">See my work<Ic n="go" /></a><a className="btn" href="#contact">Start a project</a></div>
        <a className="ticket" href="#services"><b className="no"><small>N°</small>01</b><span><strong>What I build</strong><em>Chatbots, AI agents and n8n flows</em></span></a>
        <dl className="stats"><div><dt>Projects built</dt><dd>3</dd></div><div><dt>Services</dt><dd>6</dd></div><div><dt>Tools I use</dt><dd>10</dd></div></dl>
      </div>
      <div className="art" aria-hidden="false">
        <div className="sign"><Led label="Now" text="OPEN" /></div>
        <div className="burst"><svg viewBox="0 0 100 100"><polygon points={star} /></svg><span>Open for<br />work</span></div>
        <figure className="photo"><img src={photo} alt="Portrait of Arshad" width="720" height="900" /></figure>
        <span className="pull">Hire me</span>
        <div className="floor" />
      </div>
    </div></section>
  )
}

const Tape = ({ items, cls, pill }) => (
  <div className={'tape ' + cls} aria-hidden="true"><div className="track">
    {[0, 1].map(g => <div className="grp" key={g}>{pill && <em>{pill}</em>}{items.map(t => <span key={t}>{t}<i>✦</i></span>)}</div>)}
  </div></div>
)

const HATS = [
  ['Builder', 'Chatbots, agents and automations', 'Assistants that answer questions and finish tasks. n8n wires the tools together so the repetitive work runs itself.', ['n8n', 'Python', 'Chatbots', 'AI agents'], 'g'],
  ['Editor', 'Video, thumbnails and posters', 'CapCut for the cut, Photoshop for the graphics. Power BI turns messy sheets into numbers you can read at a glance.', ['CapCut', 'Photoshop', 'Power BI'], 'pk'],
  ['Writer', 'Articles and blog posts', 'I studied journalism, so I write the words around the work too: researched, plain language, no filler.', ['Blogging', 'Landing pages', 'App testing'], 'b'],
]
const Vis = ({ k }) => k === 'Builder'
  ? <div className="v chat"><span className="me">Where is my order?</span><span>It left the warehouse today. Want the tracking link?</span><span className="typing"><i /><i /><i /></span></div>
  : k === 'Editor'
    ? <div className="v clips"><b style={{ flex: 3 }} /><b style={{ flex: 2 }} /><b style={{ flex: 4 }} /><b className="g" style={{ flex: 1 }} /><b style={{ flex: 3 }} /><u /></div>
    : <div className="v doc"><s className="h" style={{ width: '48%' }} /><s /><s style={{ width: '92%' }} /><s style={{ width: '70%' }} /><s className="cur" style={{ width: '38%' }} /></div>

function About() {
  const [i, setI] = useState(0), [k, h, d, tools, c] = HATS[i]
  const lines = ['I’m a CS student who also studied journalism.', 'So I build chatbots, agents and automations,', 'and I write the words around them.', 'n8n wires the tools together.', 'Power BI makes the numbers readable.', 'CapCut and Photoshop make it look good.']
  return (
    <section className="sec" id="about"><div className="wrap">
      <Head tag="About" lines={['A bit', 'about me.']} text="One person, three hats: I build the bot, cut the video and write the words around it." />
      <div className="two">
        <div>
          <p className="story">{lines.map(l => <span key={l} data-lit>{l}</span>)}</p>
          <ul className="facts"><li>CS student</li><li>Studied journalism</li><li>Open for freelance</li></ul>
        </div>
        <div>
          <div className="steps" role="tablist">{HATS.map((x, n) => <button key={x[0]} role="tab" aria-selected={n === i} onClick={() => setI(n)}><b>{n + 1}</b>{x[0]}</button>)}</div>
          <article className="card board" key={k}>
            <header className={'bh ' + c}><b>N° 0{i + 1}</b><span>{k}</span></header>
            <div className="bb"><Vis k={k} /><h3>{h}</h3><p>{d}</p><ul className="chips">{tools.map(t => <li key={t}>{t}</li>)}</ul></div>
          </article>
        </div>
      </div>
    </div></section>
  )
}

export default function App() {
  const [brief, setBrief] = useState({ service: SVC[0][0], kind: TYPES[0], when: WHEN[0] })
  useScrollFx()
  return (<><Nav /><main><Hero /><div className="tapes"><Tape items={TAPE1} cls="t1" /><Tape items={TOOLS} cls="t2" pill="Tools I use" /></div><About /><Work /><Services brief={brief} set={setBrief} /><Tools /><Contact brief={brief} set={setBrief} /></main><Footer /></>)
}
