import { useEffect, useRef, useState } from 'react'
import StudentDirectory from './StudentDirectory.jsx'
import './App.css'

/* ── accent CSS var helpers ── */
function hueToVars(h) {
  return {
    '--accent':    `hsl(${h},100%,35%)`,
    '--accent-hi': `hsl(${h},100%,60%)`,
    '--accent-dk': `hsl(${h},100%,8%)`,
    '--glow':      `hsla(${h},100%,50%,0.65)`,
    '--glow-soft': `hsla(${h},100%,50%,0.3)`,
    '--hover':     `hsl(${h},100%,55%)`,
    '--stone-hi':  `hsl(${h},20%,25%)`,
  }
}
function applyVars(vars) {
  const r = document.documentElement.style
  Object.entries(vars).forEach(([k, v]) => r.setProperty(k, v))
}
function resetVars() {
  ;['--accent','--accent-hi','--accent-dk','--glow','--glow-soft','--hover','--stone-hi']
    .forEach(k => document.documentElement.style.removeProperty(k))
}

/* ── background filter palette ── */
const BG_LIST = [
  { key: 'red',    color: '#cc0000', label: 'RED',  filter: 'contrast(1.15) saturate(1.4)' },
  { key: 'green',  color: '#39ff14', label: 'GRN',  filter: 'grayscale(1) sepia(1) hue-rotate(70deg) saturate(2.5) contrast(1.2)' },
  { key: 'blue',   color: '#0066ff', label: 'BLU',  filter: 'grayscale(1) sepia(1) hue-rotate(190deg) saturate(3) contrast(1.2)' },
  { key: 'purple', color: '#aa00ff', label: 'PUR',  filter: 'grayscale(1) sepia(1) hue-rotate(240deg) saturate(2.5) contrast(1.2)' },
  { key: 'gold',   color: '#ffcc00', label: 'GLD',  filter: 'grayscale(1) sepia(1) hue-rotate(15deg) saturate(4) contrast(1.1)' },
  { key: 'cyan',   color: '#00ffee', label: 'CYN',  filter: 'grayscale(1) sepia(1) hue-rotate(150deg) saturate(3) contrast(1.2)' },
  { key: 'pink',   color: '#ff00aa', label: 'PNK',  filter: 'grayscale(1) sepia(1) hue-rotate(290deg) saturate(3) contrast(1.2)' },
  { key: 'bw',     color: '#ffffff', label: 'B/W',  filter: 'grayscale(1) contrast(1.3) brightness(0.85)' },
  { key: 'auto',   color: 'rainbow', label: '🌈',   filter: null },
]

export default function App() {
  const [loggedIn,  setLoggedIn]  = useState(false)
  const [username,  setUsername]  = useState('')
  const [password,  setPassword]  = useState('')
  const [showPanel, setShowPanel] = useState(false)
  const [themeMode, setThemeMode] = useState('red')   // 'red'|'custom'|'auto'
  const [customHue, setCustomHue] = useState(180)
  const [bgMode,    setBgMode]    = useState('red')
  const [autoBgFilter, setAutoBgFilter] = useState(BG_LIST[0].filter)
  const bgFilter = bgMode === 'auto' ? autoBgFilter : BG_LIST.find(b => b.key === bgMode).filter

  const accentHueRef  = useRef(0)
  const bgHueRef      = useRef(0)
  const panelRef      = useRef(null)

  /* Center the background spotlight on the mouse. */
  useEffect(() => {
    const move = (e) => {
      const s = document.documentElement.style
      s.setProperty('--mx', e.clientX + 'px')
      s.setProperty('--my', e.clientY + 'px')
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  /* close panel on outside click */
  useEffect(() => {
    const h = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setShowPanel(false)
    }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  /* accent auto cycling */
  useEffect(() => {
    if (themeMode === 'auto') {
      const timer = setInterval(() => {
        accentHueRef.current = (accentHueRef.current + 1) % 360
        applyVars(hueToVars(accentHueRef.current))
      }, 25)
      return () => clearInterval(timer)
    } else if (themeMode === 'red') {
      resetVars()
    } else {
      applyVars(hueToVars(customHue))
    }
  }, [themeMode, customHue])

  /* bg auto cycling */
  useEffect(() => {
    if (bgMode !== 'auto') return
    const timer = setInterval(() => {
      bgHueRef.current = (bgHueRef.current + 1) % 360
      setAutoBgFilter(`grayscale(1) sepia(1) hue-rotate(${bgHueRef.current}deg) saturate(2.8) contrast(1.2)`)
    }, 30)
    return () => clearInterval(timer)
  }, [bgMode])

  const handleLogin  = (e) => { e.preventDefault(); if (username.trim() && password.trim()) setLoggedIn(true) }
  const handleLogout = ()  => { setLoggedIn(false); setUsername(''); setPassword('') }

  return (
    <div className="app">
      {/* bg video — filter controlled by state (inline), scale by CSS animation */}
      <video className="bg-video" src="/bg.mp4" autoPlay loop muted playsInline
        style={{ filter: bgFilter }} />
      <div className="bg-shade" />
      <div className="horror-scene" aria-hidden="true">
        <span className="bat"><i /></span>
        <span className="bat"><i /></span>
        <span className="bat"><i /></span>
        <span className="bat"><i /></span>
        <span className="bat"><i /></span>
      </div>

      <nav>
        <h1 data-text="♛ ROSHAN">♛ ROSHAN</h1>
        <div className="nav-right">

          {/* ── THEME PANEL ── */}
          <div className="theme-wrap" ref={panelRef}>
            <button
              className={`nav-btn dark-btn ${themeMode === 'auto' ? 'auto-active' : ''}`}
              onClick={() => setShowPanel(p => !p)}
            >🎨 THEME</button>

            {showPanel && (
              <div className="theme-panel">

                {/* ACCENT SECTION */}
                <p className="panel-label">▸ ACCENT COLOR</p>
                <div className="theme-presets">
                  <button className={`preset-btn ${themeMode === 'red' ? 'active' : ''}`}
                    style={{ '--c': '#b30000' }} onClick={() => setThemeMode('red')}>🔴 RED</button>
                  <button className={`preset-btn auto-btn ${themeMode === 'auto' ? 'active' : ''}`}
                    onClick={() => setThemeMode('auto')}>⚡ AUTO</button>
                </div>
                <div className="hue-row">
                  <input type="range" min="0" max="359" value={customHue} className="hue-strip"
                    onChange={e => { setCustomHue(Number(e.target.value)); setThemeMode('custom') }} />
                  <div className="hue-swatch" style={{ background: `hsl(${customHue},100%,50%)` }} />
                </div>

                {/* BG PALETTE SECTION */}
                <p className="panel-label" style={{ marginTop: '1rem' }}>▸ BG PALETTE</p>
                <div className="bg-palette">
                  {BG_LIST.map(b => (
                    <button
                      key={b.key}
                      className={`bg-swatch ${bgMode === b.key ? 'active' : ''}`}
                      title={b.label}
                      onClick={() => setBgMode(b.key)}
                      style={b.color !== 'rainbow'
                        ? { background: b.color, '--bc': b.color }
                        : { background: 'linear-gradient(135deg,red,orange,yellow,green,cyan,blue,violet)', '--bc': '#fff' }
                      }
                    >
                      <span className="swatch-label">{b.label}</span>
                      {bgMode === b.key && <span className="swatch-check">✓</span>}
                    </button>
                  ))}
                </div>

              </div>
            )}
          </div>

          {loggedIn
            ? <button className="nav-btn" onClick={handleLogout}>LOGOUT</button>
            : <button className="nav-btn" onClick={() => {}}>LOGIN</button>}
        </div>
      </nav>

      <div className={`layout${loggedIn ? ' dashboard-layout' : ''}`}>
        <main>
          {loggedIn ? (
            <StudentDirectory username={username} />
          ) : (
            <section className="login-card" aria-labelledby="login-heading">
              <div className="pixel-pumpkin" aria-hidden="true">
                <span className="pumpkin-stem" />
                <span className="pumpkin-body" />
                <span className="pumpkin-face">
                  <span className="pumpkin-eye" />
                  <span className="pumpkin-eye" />
                  <span className="pumpkin-mouth" />
                </span>
              </div>
              <h2 className="card-title" id="login-heading">■ Login.exe</h2>
              <form onSubmit={handleLogin}>
                <label htmlFor="login-username">USERNAME</label>
                <input id="login-username" type="text" value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="enter username" autoComplete="off" />
                <label htmlFor="login-password">PASSWORD</label>
                <input id="login-password" type="password" value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="enter password" />
                <button type="submit">LOGIN</button>
              </form>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
