
import data from '../../data/db.json'
import { Link } from 'react-router-dom'
import './ItensCatalogo.css'

const ItensCatalogo = ({ categoria, pesquisa }) => {

    const normalizar = (texto) => {
        return texto
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
    }

    const dados = data.filter((item) => {
        const correspondeCategoria =
            normalizar(item.categoria) === normalizar(categoria)

        const termo = normalizar(pesquisa.trim())

        const correspondePesquisa =
            normalizar(item.nome).includes(termo) ||
            normalizar(item.categoria).includes(termo)

        return correspondeCategoria && correspondePesquisa
    })

    if (dados.length === 0) return null

    return (
        <div className="containerCatalogo">

            <div className="categoriaItem">
                <span>{categoria}</span>
            </div>

            <div className="gradeItensCatalogo">

                {dados.map((item) => (
                    <div className="cardCatalogo" key={item.id}>

                        <div className="imageItem">
                            <img src={item.imagem} alt={item.nome} />
                            <span>{item.desconto}% OFF</span>
                        </div>

                        <div className="infosItensCatalogo">
                            <span>{item.categoria}</span>

                            <p>{item.nome}</p>

                            <div>
                                <span>
                                    {item.valorDesconto.toLocaleString('pt-BR', {
                                        style: 'currency',
                                        currency: 'BRL'
                                    })}
                                </span>

                                <span>
                                    {item.valor.toLocaleString('pt-BR', {
                                        style: 'currency',
                                        currency: 'BRL'
                                    })}
                                </span>
                            </div>

                            <Link to={`/produto/${item.id}`}>
                                Ver mais
                            </Link>
                        </div>

                    </div>
                ))}

            </div>

        </div>
    )
}

export default ItensCatalogo
