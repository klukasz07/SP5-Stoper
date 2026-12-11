import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import 'bootstrap/dist/css/bootstrap.css'
import './App.css'

const [seconds, setSeconds] = useState(() => JSON.parse(localStorage.getItem('stopwatch') || 'null')?.seconds ?? 0);

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div class="btn-group" role="group">
      <button type="button" class="btn btn-success">Start</button>
      <button type="button" class="btn btn-danger" disabled>Stop</button>
      <button type="button" class="btn btn-secondary">Reset</button>
      <button type="button" class="btn btn-info" disabled>Okrążenie</button>
    </div>

    <button type="button" class="btn btn-outline-danger">Wyczyść pamięć</button>
    </>
  )
}

export default App