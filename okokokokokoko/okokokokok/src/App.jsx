import { useState } from 'react'
import './App.css'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div>
      <nav>
        <h1>♛</h1>
      </nav>
      <div>
        <aside>Sidebar</aside>
        <main>
          <section>
            <p>Roshannnnnnnnnn</p>
            <hr />
            <p>This is a reusable card component with dark mode.</p>
            <button onClick={() => setDarkMode(!darkMode)}>Dark Mode: {darkMode ? 'ON' : 'OFF'}</button>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
