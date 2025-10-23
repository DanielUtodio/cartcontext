import React, {createContext, useState } from "react";
export const cartContext = createContext(null)

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([])
    const addCart = (product) => {
        setCart((prev) => [...prev, product])
    }
    const remove = (id) => {
         setCart((prevCart)=> prevCart.filter((item)=> item.id !== id))
    }
    return (
        <cartContext.Provider value={{cart, addCart, remove}}>
            {children}
        </cartContext.Provider>
    )
}
