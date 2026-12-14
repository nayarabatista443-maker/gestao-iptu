import { useState } from 'react'
import { supabase } from '../supabase'
import Botao from './Botao'

function FormularioContribuinte({ aoSalvar }) {
  const [nome, setNome] = useState('')
  const [cpfCnpj, setCpfCnpj] = useState('')
  const [inscricao, setInscricao] = useState('')
  const [valorIptu, setValorIptu] = useState('')

  async function salvarContribuinte(e) {
    e.preventDefault()

    if (!nome || !cpfCnpj || !inscricao || !valorIptu) {
      alert('Preencha todos os campos do contribuinte!')
      return
    }

    const { error } = await supabase
      .from('contribuintes')
      .insert([
        {
          nome,
          cpf_cnpj: cpfCnpj,
          inscricao_imobiliaria: inscricao,
          valor_iptu: parseFloat(valorIptu)
        }
      ])

    if (error) {
      alert('Erro ao cadastrar contribuinte: ' + error.message)
      return
    }

    setNome('')
    setCpfCnpj('')
    setInscricao('')
    setValorIptu('')
    aoSalvar()
  }

  return (
    <form className="card-formulario" onSubmit={salvarContribuinte}>
      <h2>Cadastrar Contribuinte</h2>

      <label>Nome Completo / Razão Social</label>
      <input
        type="text"
        placeholder="Digite o nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <label>CPF / CNPJ</label>
      <input
        type="text"
        placeholder="000.000.000-00"
        value={cpfCnpj}
        onChange={(e) => setCpfCnpj(e.target.value)}
      />

      <label>Inscrição Imobiliária</label>
      <input
        type="text"
        placeholder="Ex: 01.04.128.0045"
        value={inscricao}
        onChange={(e) => setInscricao(e.target.value)}
      />

      <label>Valor do IPTU (R$)</label>
      <input
        type="number"
        step="0.01"
        placeholder="Ex: 850.00"
        value={valorIptu}
        onChange={(e) => setValorIptu(e.target.value)}
      />

      <Botao texto="Salvar Contribuinte" tipo="submit" />
    </form>
  )
}

export default FormularioContribuinte