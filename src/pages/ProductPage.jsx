import React, { useContext } from 'react'
import Card from '../components/Card'
import products from '../data/productstest'
import "../css/productpage.css"
import { cartContext } from '../utils/context'

const ProductPage = () => {
    const { addCart } = useContext(cartContext)
    return (
        <div className='page'>
            {products.map((product) => (
                <Card 
                key={product.id}
                image={product.image}
                name={product.name}
                deliveryInfo={product.deliveryInfo}
                price={product.price}
                onClick={()=>addCart(product)}
                />
            ))}
        </div>
    )
}

export default ProductPage
