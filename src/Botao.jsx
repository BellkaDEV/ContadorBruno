function Botao({ texto, acao }) {
  return (
    <button className="botao" title={texto} onClick={acao}>
      {texto}
    </button>
  )
}

export default Botao
