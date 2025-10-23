import React from 'react'
import "./css/App.css"
import ProductPage from './pages/ProductPage'
import { CartProvider } from './utils/context'
import CartPage from './CartPage'
// import Modal from './components/Modal'
const App = () => {
    return (
    <div className='app'>
        <CartProvider>
            <ProductPage />
            <CartPage />
        </CartProvider>
    </div>
    )
}

export default App
