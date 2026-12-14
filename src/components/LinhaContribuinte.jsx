function LinhaContribuinte({ nome, cpfCnpj, inscricao, valorIptu }) {
  return (
    <tr>
      <td>{nome}</td>
      <td>{cpfCnpj}</td>
      <td>{inscricao}</td>
      <td>R$ {Number(valorIptu).toFixed(2)}</td>
    </tr>
  )
}

export default LinhaContribuinte