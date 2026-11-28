import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    const move = (e) => {
      const root = document.documentElement.style
      root.setProperty('--mx', e.clientX + 'px')
      root.setProperty('--my', e.clientY + 'px')
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  const handleLogin = (e) => {
    e.preventDefault()
    if (username.trim() && password.trim()) setLoggedIn(true)
  }

  const handleLogout = () => {
    setLoggedIn(false)
    setUsername('')
    setPassword('')
  }

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <video className="bg-video" src="/bg.mp4" autoPlay loop muted playsInline />
      <div className="bg-shade" />
      <nav>
        <h1 data-text="♛ ROSHAN">♛ ROSHAN</h1>
        <div className="nav-right">
          <button className="nav-btn dark-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀ RED' : '🌙 GREEN'}
          </button>
          {loggedIn ? (
            <button className="nav-btn" onClick={handleLogout}>LOGOUT</button>
          ) : (
            <button className="nav-btn" onClick={() => {}}>LOGIN</button>
          )}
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
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="enter username"
                  autoComplete="off"
                />
                <label>PASSWORD</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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