
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    const [menuAberto, setMenuAberto] = useState(false)

    return (
        <header>
            <nav>
                <Link to='/'><img src="/images/verdoraLogo.png" alt="Logo Verdora" /></Link>

                <button
                    className="btnMenu"
                    onClick={() => setMenuAberto(!menuAberto)}
                >
                    <i className={`bi ${menuAberto ? 'bi-x-lg' : 'bi-list'}`}></i>
                </button>

                <ul className={menuAberto ? 'ativo' : ''}>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/#sobre">Sobre</Link></li>
                    <li><Link to="/catalogo">Produtos</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar
