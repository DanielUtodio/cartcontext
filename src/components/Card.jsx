import React from 'react'
import '../../src/css/card.css'
const Card = ({ image, name, deliveryInfo, price, onClick }) => {
    return (            
            <div className='card'>
                <div className="the-product">
                <img src={image} alt={name} />
            </div>
            <h3 className="the-product-name">{name}</h3>
            <small className="due-delivery">{deliveryInfo}</small>
            <strong className="price">{price}</strong>
            <button onClick={onClick} className="add">add to cart</button>
            </div>
        
    )
}

export default Card
