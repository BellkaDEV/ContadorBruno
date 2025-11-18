import { useState } from 'react'
import Botao from './Botao.jsx'

function App() {
  const [valor, setValor] = useState(0)
  const cor = valor > 0 ? 'green' : valor < 0 ? 'red' : 'black'

  return (
    <div className="container">
      <h1>Contador React</h1>
      <div className="display" style={{ color: cor }}>{valor}</div>
      <div className="botoes">
        <Botao texto="+" acao={() => setValor(v => v + 1)} />
        <Botao texto="–" acao={() => setValor(v => v - 1)} />
        <Botao texto="Zerar" acao={() => setValor(0)} />
      </div>
      <p className="credit">kalleb fernandes e Pedro Azevedo</p>
    </div>
  )
}

export default App
