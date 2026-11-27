import './Footer.css'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <footer>
            <div className="gridFooter">
                <div>
                    <img src="/images/logo-verdora-clara.png" alt="Logo Verdora" />
                </div>
                <div>
                    <div className="footerSessoes">
                        <h3>sessões</h3>
                        <Link to='/'>Home</Link>
                        <Link to='/#sobre'>Sobre</Link>
                        <Link to='/catalogo'>Produtos</Link>
                    </div>
                </div>
                <div>
                    <div className="footerSessoes">
                        <h3>contatos</h3>
                        <Link><i className="bi bi-telephone-fill"> </i>(98) 9 9999-9999</Link>
                        <Link><i className="bi bi-envelope"> </i>email@email.com</Link>
                        <Link><i className="bi bi-instagram"> </i>@verdora</Link>
                    </div>
                </div>
                <div>
                    <p>Junte-se a nós
                        e faça parte da família
                        verdora</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer