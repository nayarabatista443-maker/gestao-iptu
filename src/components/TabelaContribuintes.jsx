import LinhaContribuinte from './LinhaContribuinte'

function TabelaContribuintes({ contribuintes }) {
  return (
    <div className="container-tabela">
      <table>
        <thead>
          <tr>
            <th>Contribuinte</th>
            <th>CPF / CNPJ</th>
            <th>Inscrição Imobiliária</th>
            <th>Valor IPTU</th>
          </tr>
        </thead>
        <tbody>
          {contribuintes.map((item) => (
            <LinhaContribuinte
              key={item.id}
              nome={item.nome}
              cpfCnpj={item.cpf_cnpj}
              inscricao={item.inscricao_imobiliaria}
              valorIptu={item.valor_iptu}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TabelaContribuintes