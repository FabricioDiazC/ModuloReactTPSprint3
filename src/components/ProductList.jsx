import React from 'react'
import products from '../api/products.json'
import ProductCard from './ProductCard'

const ProductList = () => {

    

  return (
    <>
    <div 
        >
            <div className='p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                {
                    products.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
            </div>
        </div>
    </>
  )
}

export default ProductList