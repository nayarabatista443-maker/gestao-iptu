import LinhaArea from './LinhaArea'

function TabelaAreas({ areas }) {
  return (
    <div className="container-tabela">
      <table>
        <thead>
          <tr>
            <th>Zona Fiscal</th>
            <th>Bairro / Setor</th>
            <th>Alíquota</th>
          </tr>
        </thead>
        <tbody>
          {areas.map((area) => (
            <LinhaArea
              key={area.id}
              zona={area.zona}
              bairro={area.bairro}
              aliquota={area.aliquota}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TabelaAreas