import React, { useContext } from "react"
import { cartContext } from "./utils/context"
import "./css/cart.css"
import "./css/modal.css"
const CartPage = () => {
    const { cart, remove } = useContext(cartContext)
    console.log(cart)
    return (
        <div className='cart'>
            {cart.map((item)=> (
                <div key={item.id} className="item">
                    <div className="prod-info">
                        <img src={item.image} alt={item.name} />
                    </div>
                    <button onClick={()=> remove(item.id)} className="checkout-btn">remove</button>
                </div>
            ))}
        </div>
    )
}

export default CartPage
