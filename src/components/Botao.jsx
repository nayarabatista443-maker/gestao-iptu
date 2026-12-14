function Botao({ texto, onClick, tipo = 'button', classe = 'botao-padrao' }) {
  return (
    <button type={tipo} onClick={onClick} className={classe}>
      {texto}
    </button>
  )
}

export default Botao