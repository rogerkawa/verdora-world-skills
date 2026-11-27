
import { useParams, Link, useNavigate } from 'react-router-dom'
import data from '../../data/db.json'
import './CatalogoProdutos.css'

const CatalogoProdutos = () => {
    const { categoria } = useParams()
    const navigate = useNavigate()

    const normalizar = (texto) => {
        return texto
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
    }

    const dados = data.filter((item) => (
        normalizar(item.categoria) === normalizar(decodeURIComponent(categoria))
    ))

    return (
        <main className="catalogoProdutos">

            <header className="catalogoHeader">
                <h1>{dados[0]?.categoria || 'Categoria não encontrada'}</h1>
                <p>{dados.length} produtos encontrados</p>
            </header>

            <section className="catalogoGrid">

                {dados.length > 0 ? (
                    dados.map((item) => (
                        <Link
                            to={`/produto/${item.id}`}
                            className="cardProduto"
                            key={item.id}
                        >
                            <img src={item.imagem} alt={item.nome} />

                            <div className="cardProdutoInfo">
                                <h3>{item.nome}</h3>

                                <div className="precos">
                                    <span className="precoAntigo">
                                        R$ {item.valor.toFixed(2).replace('.', ',')}
                                    </span>
                                    <strong>
                                        R$ {item.valorDesconto.toFixed(2).replace('.', ',')}
                                    </strong>
                                </div>

                                <p>{item.parcelamento}</p>

                                <span>ver mais</span>
                            </div>
                        </Link>
                    ))
                ) : (
                    <p>Nenhum produto encontrado nesta categoria.</p>
                )}

                <button
                className="btnVoltar"
                onClick={() => navigate(-1)}
            >
                VOLTAR
            </button>

            </section>

        </main>
    )
}

export default CatalogoProdutos
