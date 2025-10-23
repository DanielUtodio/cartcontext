import React from 'react'
import "../css/modal.css"

const Modal = () => {
    return (
        <div className='modal'>
            <div className="prod-info"></div>
            <h3 className="prod-name">name</h3>
            <p className="price">price</p>
            <section className="interractions">
                <div className="holder">
                    <div className="quantity">
                        <button className="control">-</button>
                        <span>1</span>
                        <button className="control">+</button>
                    </div>
                    <div className="proceed">
                        <button className="checkout-btn">checkout</button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Modal
