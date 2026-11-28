import { useEffect, useRef, useState } from 'react'
import './App.css'

function hueToVars(hue) {
  return {
    '--accent':     `hsl(${hue}, 100%, 35%)`,
    '--accent-hi':  `hsl(${hue}, 100%, 60%)`,
    '--accent-dk':  `hsl(${hue}, 100%, 8%)`,
    '--glow':       `hsla(${hue}, 100%, 50%, 0.65)`,
    '--glow-soft':  `hsla(${hue}, 100%, 50%, 0.3)`,
    '--hover':      `hsl(${hue}, 100%, 55%)`,
    '--stone-hi':   `hsl(${hue}, 20%, 25%)`,
  }
}

function applyVars(vars) {
  const root = document.documentElement.style
  Object.entries(vars).forEach(([k, v]) => root.setProperty(k, v))
}

function resetVars() {
  const root = document.documentElement.style
  ;['--accent','--accent-hi','--accent-dk','--glow','--glow-soft','--hover','--stone-hi']
    .forEach(v => root.removeProperty(v))
}

function App() {
  const [loggedIn,       setLoggedIn]       = useState(false)
  const [darkMode,       setDarkMode]       = useState(false)
  const [username,       setUsername]       = useState('')
  const [password,       setPassword]       = useState('')
  const [showPanel,      setShowPanel]      = useState(false)
  const [themeMode,      setThemeMode]      = useState('red')   // 'red'|'green'|'custom'|'auto'
  const [customHue,      setCustomHue]      = useState(180)

  const autoRef  = useRef(null)
  const hueRef   = useRef(0)
  const panelRef = useRef(null)

  /* mouse parallax */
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
    const handler = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setShowPanel(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  /* theme switching */
  useEffect(() => {
    clearInterval(autoRef.current)
    if (themeMode === 'red') {
      resetVars()
      setDarkMode(false)
    } else if (themeMode === 'green') {
      resetVars()
      setDarkMode(true)
    } else if (themeMode === 'custom') {
      setDarkMode(false)
      applyVars(hueToVars(customHue))
    } else if (themeMode === 'auto') {
      setDarkMode(false)
      autoRef.current = setInterval(() => {
        hueRef.current = (hueRef.current + 1) % 360
        applyVars(hueToVars(hueRef.current))
      }, 25)
    }
    return () => clearInterval(autoRef.current)
  }, [themeMode])

  /* live update on hue drag */
  useEffect(() => {
    if (themeMode === 'custom') applyVars(hueToVars(customHue))
  }, [customHue])

  const handleLogin = (e) => {
    e.preventDefault()
    if (username.trim() && password.trim()) setLoggedIn(true)
  }

  const handleLogout = () => {
    setLoggedIn(false)
    setUsername('')
    setPassword('')
  }

  const pickTheme = (mode) => {
    setThemeMode(mode)
    if (mode !== 'custom') setShowPanel(false)
  }

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <video className="bg-video" src="/bg.mp4" autoPlay loop muted playsInline />
      <div className="bg-shade" />

      <nav>
        <h1 data-text="♛ ROSHAN">♛ ROSHAN</h1>
        <div className="nav-right">

          {/* ── THEME PANEL ── */}
          <div className="theme-wrap" ref={panelRef}>
            <button
              className={`nav-btn dark-btn ${themeMode === 'auto' ? 'auto-active' : ''}`}
              onClick={() => setShowPanel(p => !p)}
            >
              🎨 THEME
            </button>

            {showPanel && (
              <div className="theme-panel">
                <p className="panel-label">▸ PRESET</p>
                <div className="theme-presets">
                  <button
                    className={`preset-btn ${themeMode === 'red' ? 'active' : ''}`}
                    style={{ '--c': '#b30000' }}
                    onClick={() => pickTheme('red')}
                  >🔴 RED</button>
                  <button
                    className={`preset-btn ${themeMode === 'green' ? 'active' : ''}`}
                    style={{ '--c': '#39ff14' }}
                    onClick={() => pickTheme('green')}
                  >🟢 GREEN</button>
                  <button
                    className={`preset-btn auto-btn ${themeMode === 'auto' ? 'active' : ''}`}
                    onClick={() => pickTheme('auto')}
                  >⚡ AUTO RGB</button>
                </div>

                <p className="panel-label" style={{ marginTop: '1rem' }}>▸ DRAG TO PICK COLOR</p>
                <div className="hue-row">
                  <input
                    type="range"
                    min="0" max="359"
                    value={customHue}
                    className="hue-strip"
                    onChange={e => { setCustomHue(Number(e.target.value)); setThemeMode('custom') }}
                  />
                  <div
                    className="hue-swatch"
                    style={{ background: `hsl(${customHue},100%,50%)` }}
                  />
                </div>
              </div>
            )}
          </div>

          {loggedIn
            ? <button className="nav-btn" onClick={handleLogout}>LOGOUT</button>
            : <button className="nav-btn" onClick={() => {}}>LOGIN</button>
          }
        </div>
      </nav>

      <div className="layout">
        <main>
          {loggedIn ? (
            <section>
              <p>Welcome, {username}!</p>
              <hr />
              <p>You are now logged in.</p>
            </section>
          ) : (
            <section>
              <form onSubmit={handleLogin}>
                <label>USERNAME</label>
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="enter username"
                  autoComplete="off"
                />
                <label>PASSWORD</label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="enter password"
                />
                <button type="submit">LOGIN</button>
              </form>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
export default App
