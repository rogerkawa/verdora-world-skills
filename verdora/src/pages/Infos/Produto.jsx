
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import data from '../../data/db.json'
import './Produto.css'

const Produto = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const [quantidade, setQuantidade] = useState(1)

    const produto = data.find((item) => String(item.id) === id)

    if (!produto) {
        return (
            <div className="produtoNaoEncontrado">
                <p>Produto não encontrado.</p>
                <button onClick={() => navigate(-1)}>Voltar</button>
            </div>
        )
    }

    return (
        <main className="paginaProduto">

            <section className="produtoImagem">
                <img src={produto.imagem} alt={produto.nome} />
            </section>

            <section className="produtoConteudo">

                <h1>{produto.nome}</h1>

                <div className="produtoDescricao">
                    <span>DESCRIÇÃO</span>
                    <p>{produto.descricao}</p>
                </div>

                <div className="produtoPreco">
                    <span>{produto.valorDesconto}</span>
                    {produto.parcelamento && (
                        <span>{produto.parcelamento}</span>
                    )}
                </div>

                <div className="produtoQuantidade">
                    <span>QUANTIDADE</span>

                    <div className="controleQuantidade">
                        <button
                            onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
                            aria-label="Diminuir quantidade"
                        >
                            -
                        </button>

                        <span>{quantidade}</span>

                        <button
                            onClick={() => setQuantidade((q) => q + 1)}
                            aria-label="Aumentar quantidade"
                        >
                            +
                        </button>
                    </div>
                </div>

                <button className="btnCarrinho" onClick={()=> alert('Produto adicionado ao carrinho')}>
                    ADICIONAR AO CARRINHO
                </button>

                <div className="produtoInformacoes">
                    <span>INFORMAÇÕES RELEVANTES</span>
                    <ul>
                        {produto.informacoes.map((informacoes, index)=>(
                            <li key={index}>{informacoes}</li>
                        ))}
                    </ul>
                </div>

            </section>

            <button
                className="btnVoltar"
                onClick={() => navigate(-1)}
            >
                VOLTAR
            </button>

        </main>
    )
}

export default Produto
