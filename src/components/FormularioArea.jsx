import { useState } from 'react'
import { supabase } from '../supabase'
import Botao from './Botao'

function FormularioArea({ aoSalvar }) {
  const [zona, setZona] = useState('')
  const [bairro, setBairro] = useState('')
  const [aliquota, setAliquota] = useState('')

  async function salvarArea(e) {
    e.preventDefault()

    if (!zona || !bairro || !aliquota) {
      alert('Preencha todos os campos da área!')
      return
    }

    const { error } = await supabase
      .from('areas_contribuicao')
      .insert([{ zona, bairro, aliquota: parseFloat(aliquota) }])

    if (error) {
      alert('Erro ao cadastrar área: ' + error.message)
      return
    }

    setZona('')
    setBairro('')
    setAliquota('')
    aoSalvar()
  }

  return (
    <form className="card-formulario" onSubmit={salvarArea}>
      <h2>Nova Área de Contribuição</h2>

      <label>Zona Fiscal</label>
      <input
        type="text"
        placeholder="Ex: Zona Urbana 01"
        value={zona}
        onChange={(e) => setZona(e.target.value)}
      />

      <label>Bairro / Setor</label>
      <input
        type="text"
        placeholder="Ex: Centro"
        value={bairro}
        onChange={(e) => setBairro(e.target.value)}
      />

      <label>Alíquota (%)</label>
      <input
        type="number"
        step="0.01"
        placeholder="Ex: 1.5"
        value={aliquota}
        onChange={(e) => setAliquota(e.target.value)}
      />

      <Botao texto="Cadastrar Área" tipo="submit" />
    </form>
  )
}

export default FormularioArea