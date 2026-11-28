import { useState } from 'react'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <video className="bg-video" src="/bg.mp4" autoPlay loop muted playsInline />
      <div className="bg-shade" />

      <nav>
        <h1>♛</h1>
      </nav>

      <div className="layout">
        <aside>Sidebar</aside>
        <main>
          <section>
            <p>Roshannnnnnnnnn</p>
            <hr />
            <p>This is a reusable card component with dark mode.</p>
            <button
              className={darkMode ? 'dark' : ''}
              onClick={() => setDarkMode(!darkMode)}
            >
              Dark Mode: {darkMode ? 'ON' : 'OFF'}
            </button>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App