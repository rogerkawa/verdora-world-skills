
import { useState } from 'react'
import data from '../../data/db.json'
import ItensCatalogo from "../../components/ItensCatalogo/ItensCatalogo"
import './Catalogo.css'
import { useNavigate } from 'react-router-dom'

const Catalago = () => {
    const [pesquisa, setPesquisa] = useState('')
    const navigate = useNavigate()

    const normalizar = (texto) => {
        return texto
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
    }

    const produtosEncontrados = data.filter((item) => {
        const termo = normalizar(pesquisa.trim())

        return (
            normalizar(item.nome).includes(termo) ||
            normalizar(item.categoria).includes(termo)
        )
    })

    return (
        <div className="catalogo">

            <div className="txtCatalogo">
                <h2>catálogo</h2>
                <p>
                    Explore nosso catálogo e descubra plantas ornamentais e acessórios
                    que transformam qualquer ambiente em um espaço mais verde,
                    aconchegante e cheio de vida.
                </p>
            </div>
            <button
            className='btnVoltarHome'
            onClick={()=> navigate(-1)}>voltar</button>

            <div className="search">
                <div>
                    <span>pesquisar</span>
                </div>

                <div>
                    <i className="bi bi-search"></i>

                    <input
                        type="text"
                        placeholder="Buscar produtos..."
                        value={pesquisa}
                        onChange={(e) => setPesquisa(e.target.value)}
                    />

                    {pesquisa && (
                        <button
                            type="button"
                            onClick={() => setPesquisa('')}
                            aria-label="Limpar pesquisa"
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>
                    )}
                </div>
            </div>

            {produtosEncontrados.length > 0 ? (
                <div className="produtosCatalogos">

                    <ItensCatalogo
                        categoria="Acessórios decorativos"
                        pesquisa={pesquisa}
                    />

                    <ItensCatalogo
                        categoria="Plantas ornamentais"
                        pesquisa={pesquisa}
                    />

                    <ItensCatalogo
                        categoria="Vasos e cachepots"
                        pesquisa={pesquisa}
                    />

                </div>
            ) : (
                <div className="semResultados">
                    <i className="bi bi-search"></i>
                    <h3>Nenhum produto encontrado</h3>
                    <p>
                        Não encontramos produtos correspondentes a "{pesquisa}".
                        Tente pesquisar por outro nome ou categoria.
                    </p>

                    <button onClick={() => setPesquisa('')}>
                        Limpar pesquisa
                    </button>
                </div>
            )}

        </div>
    )
}

export default Catalago
