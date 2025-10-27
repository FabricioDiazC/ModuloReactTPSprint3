import React from 'react'
import products from '../api/products.json'
import ProductCard from './ProductCard'

const ProductList = ({carrito, setCarrito}) => {

    const addToCarrito = (product) => {
        setCarrito([...carrito, product]);
        localStorage.setItem("carrito", JSON.stringify([...carrito, product]));
    }

  return (
    <>
    <div 
        >
            <div className='p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {/* Aquí va la lista de peliculas, o sea mapearlas */}
                {
                    products.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            addToCarrito={addToCarrito}
                        />
                    ))}
            </div>
        </div>
    </>
  )
}

export default ProductList