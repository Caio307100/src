function Produto(props) {
    return(
        <div>
            <p>Nome:{props.nome}</p>
            <p>Data:{props.data}</p>
            <p>Valor:{props.valor}</p>
            <p>Id:{props.id}</p>
        </div>
    )
}
export default Produto