import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import Botao from '../components/Botao'

function Login() {
  const navegar = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  useEffect(() => {
    async function testarConexao() {
      const { data, error } = await supabase.auth.getSession()
      if (error) {
        console.log('Erro ao consultar o Supabase:', error.message)
      } else {
        console.log('Cliente Supabase inicializado!')
        console.log('Sessão atual:', data.session)
      }
    }

    testarConexao()
  }, [])

  async function entrar(evento) {
    evento.preventDefault()

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: senha
    })

    if (error) {
      alert('E-mail ou senha incorretos!')
      return
    }

    navegar('/dashboard')
  }

  return (
    <div className="tela-login">
      <form className="box-login" onSubmit={entrar}>
        <h1>Prefeitura Municipal</h1>
        <p>Portal de Gestão Tributária - IPTU</p>

        <label>E-mail Institucional</label>
        <input
          type="email"
          placeholder="servidor@prefeitura.gov.br"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Senha</label>
        <input
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <Botao texto="Acessar Sistema" tipo="submit" />
      </form>
    </div>
  )
}

export default Login