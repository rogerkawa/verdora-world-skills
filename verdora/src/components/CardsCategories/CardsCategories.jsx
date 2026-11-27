import './CardsCategories.css'
import { Link } from 'react-router-dom'

const CardsCategories = ({ image, category }) => {

    const normalizar = (texto) => {
        return texto
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
    }

    return (
        <div className="cardCategory">
            <Link to={`/catalogo/${encodeURIComponent(normalizar(category.trim()))}`}>
                <div>
                    <img src={image} alt={category} />
                </div>

                <div className="cardText">
                    <span>{category}</span>
                </div>
            </Link>
        </div>
    )
}

export default CardsCategories