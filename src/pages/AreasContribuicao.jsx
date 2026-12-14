import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import FormularioArea from '../components/FormularioArea'
import TabelaAreas from '../components/TabelaAreas'

function AreasContribuicao() {
  const [areas, setAreas] = useState([])

  async function buscarAreas() {
    const { data, error } = await supabase
      .from('areas_contribuicao')
      .select('*')
      .order('id', { ascending: false })

    if (!error && data) {
      setAreas(data)
    }
  }

  useEffect(() => {
    buscarAreas()
  }, [])

  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Áreas de Contribuição Territorial</h1>

      <div className="secao-grade">
        <FormularioArea aoSalvar={buscarAreas} />
        <TabelaAreas areas={areas} />
      </div>
    </PaginaLayout>
  )
}

export default AreasContribuicao