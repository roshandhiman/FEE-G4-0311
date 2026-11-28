import { useEffect, useState } from 'react'
import './App.css'

const MENU = ['Home', 'About', 'Projects', 'Contact']

function App() {
  const [darkMode, setDarkMode] = useState(false)
  useEffect(() => {
    const move = (e) => {
      const root = document.documentElement.style
      root.setProperty('--mx', e.clientX + 'px')
      root.setProperty('--my', e.clientY + 'px')
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <video className="bg-video" src="/bg.mp4" autoPlay loop muted playsInline />
      <div className="bg-shade" />
      <nav>
        <h1 data-text="♛ ROSHAN">♛ ROSHAN</h1>
      </nav>
      <div className="layout">
        <aside>
          <ul>
            {MENU.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
        <main>
          <section>
            <p>Roshannnnnnnnnn</p>
            <hr />
            <p>This is a reusable card component with dark mode.</p>
            <button onClick={() => setDarkMode(!darkMode)}>
              Dark Mode: {darkMode ? 'ON' : 'OFF'}
            </button>
          </section>
        </main>
      </div>
    </div>
  )
}
export default App