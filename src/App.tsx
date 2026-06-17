import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section 
        id="center"
        style={{
          backgroundColor: count > 10 ? '#c8f0d8' : 'var(--bg)',
          transition: 'background-color 0.3s ease'
        }}
      >
        <div>
          <h1>Comece agora</h1>
          <p>
            Edite <code>src/App.tsx</code> e salve para testar <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Contagem: {count}
        </button>
      </section>

      
    </>
  )
}

export default App
