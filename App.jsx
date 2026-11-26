import Produto from "./components/Produto"
import {useState, useEffect} from "react"
function App() {
  const id = 1
  const [nome, setNome] = useState("")
  const [data, setData] = useState("")
  const [valor, setValor] = useState("")
  async function buscarProduto(id) {
    const resposta = await fetch(`http://localhost:3000/produtos/${id}`)
    const json = await resposta.json()
    setNome(json.nome); setData(json.data); setValor(json.valor)
  }
  useEffect(() => {buscarProduto(id)}, [])
  return (
    <>
      <header>
        <h1>Detalhes</h1>
      </header>
      <main>
        <Produto nome={nome} data={data} valor={valor} id={id}/>
      </main>
    </>
  )
}

export default App
