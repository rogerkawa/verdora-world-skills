import './CardsProdutos.css'
import { Link } from 'react-router-dom'
const CardsProdutos = ({image, product}) => {
  return (
    <div className="circleCards">
        <Link to='/catalogo'>
            <div>
                <div className='circleImg'>
                    <img src={image} alt="" />
                </div>
                <div className="circleCardText">
                    <span>{product}</span>
                </div>
            </div>
        </Link>
    </div>
  )
}

export default CardsProdutos