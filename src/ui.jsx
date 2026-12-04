const D = {
  home: 'M3 11 12 3l9 8M5 10v10h14V10', out: 'M7 17 17 7M8 7h9v9', chev: 'm6 9 6 6 6-6', go: 'M5 12h14M13 6l6 6-6 6',
  pin: 'M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  menu: 'M4 8h16M4 16h16', x: 'M6 6l12 12M18 6 6 18', plus: 'M12 5v14M5 12h14', check: 'M5 12.5 10 17.5 19 7',
}
export const Ic = ({ n, ...p }) => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" {...p}><path d={D[n]} /></svg>
export const Logo = () => <svg className="logo" viewBox="0 0 64 64" aria-hidden="true"><rect x="3" y="3" width="58" height="58" rx="16" fill="#FF4E2A" stroke="#1C1813" strokeWidth="5" /><path d="M20 46 32 16l12 30M25 37h14" fill="none" stroke="#1C1813" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
export const Rise = ({ as: T = 'h2', lines }) => (
  <T data-rise>{lines.map((l, i) => <span className="ln" key={i}><span className="in" style={{ '--i': i }}>{l}</span></span>)}</T>
)
export const Head = ({ tag, lines, text }) => <div className="head"><div><p className="tag">{tag}</p><Rise lines={lines} /></div><p className="sub">{text}</p></div>
export const Led = ({ label = 'Status', text = 'OPEN' }) => <span className="led"><small>{label}</small><b>{text}</b></span>
export function toggleTheme(e, next) {
  const root = document.documentElement, apply = () => { root.dataset.theme = next }
  const r = e.currentTarget.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    document.startViewTransition(apply).ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {})
  else apply()
}
