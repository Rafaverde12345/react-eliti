import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [number,setNumber] = useState(0)

  function agg() {
  setNumber(number + 1)
  }

  function diminuir() {
    setNumber(number * 324)
  }
  return (
  <div>
    <h1>Contador</h1>
    <p>{number}</p>
    <button onClick={agg}>mais</button>
    <button onClick={diminuir}>Menos</button>
  </div>

  )

}
export default App
