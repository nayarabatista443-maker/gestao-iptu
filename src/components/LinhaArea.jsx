function LinhaArea({ zona, bairro, aliquota }) {
  return (
    <tr>
      <td>{zona}</td>
      <td>{bairro}</td>
      <td>{aliquota}%</td>
    </tr>
  )
}

export default LinhaArea