
import CardsCategories from '../../components/CardsCategories/CardsCategories'
import CardsProdutos from '../../components/CardsProdutos/CardsProdutos'
import './Home.css'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
const Home = () => {
     useEffect(() => {
        if (window.location.hash === '#sobre') {
            document.getElementById('sobre')?.scrollIntoView({
                behavior: 'smooth'
            });
        }
    }, []);
    return (
        <div>
            <div className="hero">
                <div>
                    <div className='heroTxt'>
                        <h1>
                            cultive o verde, viva de forma vibrante com <span>verdora.</span>
                        </h1>
                        <p>especializada na venda de plantas ornamentais e acessórios para
                            decoração de ambientes internos.</p>
                    </div>

                    <Link to='/catalogo'>ver mais produtos</Link>
                </div>
            </div>
            <section className='category'>
                <div className="categoryContainer">
                    <h2>categorias</h2>
                    <div className="categoryCards">
                        <CardsCategories image={'/images/card4.png'} category={'plantas ornamentais'} />
                        <CardsCategories image={'/images/card2.png'} category={'vasos e cachepots'} />
                        <CardsCategories image={'/images/card1.png'} category={'acessórios decorativos'} />
                    </div>
                    <Link to='/catalogo'>ver mais</Link>

                </div>
            </section>

            <section className='productsMain'>

                <div className="productsContainer">
                    <h2>produtos</h2>
                    <div className="productsCards">
                        <CardsProdutos image={'/images/costela-de-adao.png'} product='costela-de-adão' />
                        <CardsProdutos image={'/images/cachepot-aurea.webp'} product='cachepot áurea' />
                        <CardsProdutos image={'/images/escultura-organica-1.png'} product='escultura orgânica' />
                    </div>

                    <Link to='/catalogo'>ver outros</Link>
                </div>
            </section>

            <section className='sobre' id='sobre'>
                <div className="sobreContainer">
                    <h2>sobre</h2>
                    <div className="infosSobre">
                        <div>
                            <article>
                                <div className="iconsSobre">
                                    <i className="bi bi-flower2"></i>
                                </div>
                                <div>
                                    <p>Paixão pelo Verde Acreditamos
                                        que as plantas transformam ambientes
                                        e tornam a vida mais leve.</p>
                                </div>
                            </article>
                            <article>
                                <div className="iconsSobre">
                                    <i className="bi bi-flower2"></i>
                                </div>
                                <div>
                                    <p>Qualidade em Cada Detalhe
                                        Selecionamos plantas e acessórios
                                        com cuidado para levar beleza até você.</p>
                                </div>
                            </article>
                        </div>
                        <div>
                            <img src="/images/vasoVerdora.png" alt="" />
                        </div>
                        <div>
                            <article>
                                <div className="iconsSobre">
                                    <i className="bi bi-flower2"></i>
                                </div>
                                <div>
                                    <p>Ambientes com Vida Inspiramos você a
                                        criar espaços acolhedores, naturais e
                                        cheios de personalidade.</p>
                                </div>
                            </article>
                            <article>
                                <div className="iconsSobre">
                                    <i className="bi bi-flower2"></i>
                                </div>
                                <div>
                                    <p>Compromisso com Você Oferecemos produtos
                                        e atendimento pensados para cultivar
                                        sua satisfação.</p>
                                </div>
                            </article>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home