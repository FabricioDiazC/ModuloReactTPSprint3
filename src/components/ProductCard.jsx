import React from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const {addToCart} = useCart();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden flex flex-col justify-between transition-colors duration-300">
      <img
        src={`/assets/imgProducts/${product.img}.jpg`}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <p className="p-4 text-lg font-semibold text-gray-900 dark:text-white">{product.name}</p>
      <p className="p-4 text-lg font-semibold text-gray-900 dark:text-white">{`$${product.price}`}</p>

      <div className="p-4 pt-0 flex justify-center">
        <button
          className=" bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-700 transition-colors cursor-pointer"
          onClick={() => addToCart(product)}
        >
          Agregar al Carrito
        </button>
      </div>  

    </div>
  );
};

export default ProductCard;