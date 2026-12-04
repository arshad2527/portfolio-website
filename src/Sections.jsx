import { useEffect, useRef, useState } from 'react'
import { Ic, Logo, Head, Led } from './ui.jsx'
import { SVC, TYPES, WHEN, TOOLS, EMAIL, GH, IN, FV, UP } from './data.js'

const PROJECTS = [
  { t: 'Inkwell', m: 'Blog platform · Next.js, Node.js', d: 'A blog platform where users publish posts and viewers read them. I planned it with a PRD, TRD and app flow first.', a: ['Writers and readers', 'PRD and TRD'], v: 'blog' },
  { t: 'Atmosly', m: 'Weather web app · UI and UX', d: 'Home, login, register and forgot-password screens, designed to feel calm.', a: ['Web app', 'Calm UI'], v: 'weather' },
  { t: 'Chat UI', m: 'AI chat · Flask, Ollama, JavaScript', d: 'A ChatGPT-style frontend for a Qwen model I run myself with Flask and Ollama.', a: ['Self-hosted', 'Qwen model'], v: 'chat' },
]
const Mock = ({ v }) => v === 'blog'
  ? <div className="mock"><s className="h" style={{ width: '60%' }} />{[88, 72, 80].map((w, i) => <div className="row" key={i}><i /><s style={{ width: w + '%' }} /></div>)}</div>
  : v === 'weather'
    ? <div className="mock wx"><div><b>24°</b><span>Clear skies</span></div><i className="sun" /><div className="days">{[60, 80, 45, 70, 55].map((h, i) => <s key={i} style={{ height: h + '%' }} />)}</div></div>
    : <div className="mock"><span className="bub me">Explain recursion simply</span><span className="bub">Think of a function that calls itself until a stop condition is met.</span><span className="bub typing"><i /><i /><i /></span></div>

export function Work() {
  const pin = useRef(null), refs = useRef([]), [active, setActive] = useState(0)
  useEffect(() => {
    let raf = 0, last = -1
    const run = () => {
      raf = 0
      const r = pin.current.getBoundingClientRect(), span = r.height - innerHeight
      const p = Math.min(1, Math.max(0, -r.top / span)), n = PROJECTS.length - 1
      const t = Math.min(1, Math.max(0, (p - .06) / .88)) * n
      refs.current.forEach((el, i) => {
        if (!el) return
        el.style.setProperty('--e', i === 0 ? 1 : Math.min(1, Math.max(0, t - (i - 1))).toFixed(3))
        el.style.setProperty('--r', Math.min(1, Math.max(0, t - i)).toFixed(3))
        el.style.zIndex = i + 1
      })
      const a = Math.round(t); if (a !== last) { last = a; setActive(a) }
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    run(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
  return (
    <section className="sec" id="work">
      <div className="wrap"><Head tag="Projects" lines={['Things I’ve', 'built so far.']} text="Three projects, from a blog platform to a chat interface for a model I run myself. Scroll to flip through them." /></div>
      <div className="pin" ref={pin}><div className="stage">
        <div className="ind" aria-hidden="true">{PROJECTS.map((p, i) => <span key={p.t} className={i === active ? 'on' : ''}>N° 0{i + 1}<em> {p.t}</em></span>)}</div>
        <div className="deck">
          {PROJECTS.map((p, i) => (
            <article className={'panel q' + (i + 1)} ref={el => (refs.current[i] = el)} key={p.t}>
              <div className="tix card">
                <header><b className="no"><small>N°</small>0{i + 1}</b><span>{i + 1} of {PROJECTS.length}</span></header>
                <p className="meta"><Ic n="pin" />{p.m}</p>
                <h3>{p.t}</h3><p className="d">{p.d}</p>
                <div className="foot"><span><Ic n="home" />{p.a[0]}</span><span><Ic n="clock" />{p.a[1]}</span></div>
                <a className="btn o" href={GH} target="_blank" rel="noopener noreferrer">View project<Ic n="out" /></a>
              </div>
              <div className="vis" aria-hidden="true"><Mock v={p.v} /></div>
            </article>
          ))}
        </div>
      </div></div>
    </section>
  )
}

export const Services = ({ brief, set }) => (
  <section className="sec" id="services"><div className="wrap">
    <Head tag="Services" lines={['What I can', 'do for you.']} text="Six things I can take off your plate, from first bot to final cut. Tap the plus to put one on your order." />
    <div className="menu card">
      {SVC.map(([h, p]) => {
        const on = brief.service === h
        return (
          <div className="item" key={h}>
            <div className="ih"><h3>{h}</h3><i className="lead" /><button className={'plus' + (on ? ' on' : '')} aria-pressed={on} aria-label={(on ? 'Selected: ' : 'Add ') + h} onClick={() => set({ ...brief, service: h })}><Ic n={on ? 'check' : 'plus'} /></button></div>
            <p>{p}</p>
          </div>
        )
      })}
    </div>
  </div></section>
)

const RECEIPT = [['Chatbots, AI agents, n8n', 'Build'], ['Python', 'Code'], ['Power BI', 'Data'], ['CapCut, Photoshop', 'Design'], ['Blogging, landing pages, app testing', 'Ship']]
export const Tools = () => (
  <section className="sec" id="tools"><div className="wrap">
    <Head tag="Toolbox" lines={['Tools of', 'the trade.']} text="The tools I reach for most, across bots, data, video and writing." />
    <div className="two tools">
      <ul className="stickers">{TOOLS.map((t, i) => <li key={t} className={'s' + (i % 5)}>{t}</li>)}</ul>
      <div className="receipt card"><h3>Toolbox</h3><ul>{RECEIPT.map(([a, b]) => <li key={b}><span>{a}</span><b>{b}</b></li>)}</ul></div>
    </div>
  </div></section>
)

export function Contact({ brief, set }) {
  const [note, setNote] = useState('')
  const sel = (l, k, o) => <label>{l}<select value={brief[k]} onChange={e => set({ ...brief, [k]: e.target.value })}>{o.map(x => <option key={x}>{x}</option>)}</select></label>
  const submit = e => {
    e.preventDefault(); const f = new FormData(e.target)
    const msg = `Hi Arshad,\n\n${f.get('message')}\n\nService: ${brief.service}\nAbout: ${brief.kind}\nTimeline: ${brief.when}\nOrganisation: ${f.get('org') || 'n/a'}\n\n${f.get('name')} (${f.get('email')})`
    if (EMAIL) location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(brief.service)}&body=${encodeURIComponent(msg)}`
    else { navigator.clipboard?.writeText(msg); setNote('Message copied. Paste it into a Fiverr or Upwork chat.') }
  }
  const info = [['Fiverr', 'fiverr.com/arshad__007', FV], ['Upwork', 'Upwork profile', UP], ['GitHub', 'github.com/Arshad0078', GH], ['LinkedIn', 'linkedin.com/in/arshad-ahmed', IN]]
  return (
    <section className="sec contact" id="contact"><div className="wrap two">
      <div>
        <p className="tag">Contact</p>
        <h2 data-rise><span className="ln"><span className="in" style={{ '--i': 0 }}>Say</span></span><span className="ln"><span className="in" style={{ '--i': 1 }}>hello.</span></span></h2>
        <p className="lede">Tell me what you are working on, and I will get back to you.</p>
        {info.map(([l, v, h]) => <a className="info" key={l} href={h} target="_blank" rel="noopener noreferrer"><span>{l}</span>{v}</a>)}
      </div>
      <form className="card form" onSubmit={submit}>
        <label>Your name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label>
        {sel('Service', 'service', SVC.map(s => s[0]))}{sel('I am writing about', 'kind', TYPES)}
        <label>Organisation (optional)<input name="org" /></label>{sel('Timeline', 'when', WHEN)}
        <label className="full">Your message<textarea name="message" rows="5" required /></label>
        <p className="note">{note || (EMAIL ? 'Sending opens your email app with the message ready.' : 'Sending copies your message so you can paste it into Fiverr or Upwork.')}</p>
        <button className="btn o send" type="submit">Send message<Ic n="out" /></button>
      </form>
    </div></section>
  )
}

export const Footer = () => (
  <footer className="foot2"><div className="check" aria-hidden="true" /><div className="wrap">
    <div className="giant" aria-hidden="true">HELLO!</div>
    <div className="fgrid">
      <div><a className="brand" href="#top"><Logo />Arshad<sup>®</sup></a><p>Chatbots, automation, video and content for freelance clients.</p></div>
      <div><h4>Navigate</h4><a href="#work">Projects</a><a href="#about">About</a><a href="#services">Services</a><a href="#tools">Toolbox</a></div>
      <div><h4>Elsewhere</h4><a href={FV}>Fiverr</a><a href={UP}>Upwork</a><a href={GH}>GitHub</a><a href={IN}>LinkedIn</a></div>
      <div><h4>Right now</h4><Led label="Now" text="OPEN" /></div>
    </div>
    <div className="legal"><span>© 2026 Arshad</span><a href="#top">Back to the top</a></div>
  </div></footer>
)
