import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import Botao from './Botao'

function MenuLateral() {
  const navegar = useNavigate()

  function irParaDashboard(e) {
    e.preventDefault()
    navegar('/dashboard')
  }

  function irParaAreas(e) {
    e.preventDefault()
    navegar('/areas')
  }

  function irParaContribuintes(e) {
    e.preventDefault()
    navegar('/contribuintes')
  }

  async function sair() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      alert('Erro ao sair do sistema!')
      return
    }

    navegar('/login')
  }

  return (
    <aside className="menu-lateral">
      <div>
        <h2>Navegação</h2>
        <ul>
          <li>
            <a href="#" onClick={irParaDashboard}>Dashboard</a>
          </li>
          <li>
            <a href="#" onClick={irParaAreas}>Áreas de Contribuição</a>
          </li>
          <li>
            <a href="#" onClick={irParaContribuintes}>Contribuintes</a>
          </li>
        </ul>
      </div>

      <Botao texto="Sair" onClick={sair} classe="btn-sair" />
    </aside>
  )
}

export default MenuLateral