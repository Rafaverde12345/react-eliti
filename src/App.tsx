import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [numero, setNumero] = useState(0)
  const [inputValue,setInputValue] = useState('')

  function add() {
    setNumero(numero + 1)
  }

  function tuNumero() {
    const newNumber = parseInt(inputValue) || 0
    setNumero(numero + newNumber)
    setInputValue('')

  }
  
  return (
    <>

      <h1>Contador</h1>

      <p>{numero}</p>
      <button onClick={add}>mais</button>
      <input
      type='number'
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      ></input>
      <button onClick={tuNumero}>Agg</button>
    </>
  )
}

export default App
