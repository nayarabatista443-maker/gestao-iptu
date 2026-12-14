import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import TabelaContribuintes from '../components/TabelaContribuintes'

function Dashboard() {
  const [contribuintes, setContribuintes] = useState([])
  const [totalAreas, setTotalAreas] = useState(0)

  useEffect(() => {
    async function carregarResumo() {
      const { data: dadosContribuintes } = await supabase
        .from('contribuintes')
        .select('*')
        .order('id', { ascending: false })

      const { data: dadosAreas } = await supabase
        .from('areas_contribuicao')
        .select('id')

      if (dadosContribuintes) {
        setContribuintes(dadosContribuintes)
      }

      if (dadosAreas) {
        setTotalAreas(dadosAreas.length)
      }
    }

    carregarResumo()
  }, [])

  const arrecadacaoTotal = contribuintes.reduce(
    (soma, item) => soma + Number(item.valor_iptu || 0),
    0
  )

  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Painel Geral - Arrecadação IPTU</h1>

      <div className="grade-cartoes">
        <CartaoIndicador titulo="Contribuintes" valor={contribuintes.length} />
        <CartaoIndicador titulo="Áreas Fiscais" valor={totalAreas} />
        <CartaoIndicador
          titulo="Previsão IPTU"
          valor={`R$ ${arrecadacaoTotal.toFixed(2)}`}
        />
      </div>

      <h2 className="titulo-pagina">Últimos Contribuintes Lançados</h2>
      <TabelaContribuintes contribuintes={contribuintes} />
    </PaginaLayout>
  )
}

export default Dashboard