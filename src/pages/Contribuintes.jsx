import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import FormularioContribuinte from '../components/FormularioContribuinte'
import TabelaContribuintes from '../components/TabelaContribuintes'

function Contribuintes() {
  const [contribuintes, setContribuintes] = useState([])

  async function buscarContribuintes() {
    const { data, error } = await supabase
      .from('contribuintes')
      .select('*')
      .order('id', { ascending: false })

    if (!error && data) {
      setContribuintes(data)
    }
  }

  useEffect(() => {
    buscarContribuintes()
  }, [])

  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Cadastro de Contribuintes IPTU</h1>

      <div className="secao-grade">
        <FormularioContribuinte aoSalvar={buscarContribuintes} />
        <TabelaContribuintes contribuintes={contribuintes} />
      </div>
    </PaginaLayout>
  )
}

export default Contribuintes