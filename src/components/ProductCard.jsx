import React from "react";

const ProductCard = ({ product, addToCarrito }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img
        src={`/assets/imgProducts/${product.img}.jpg`}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <p className="p-4 text-lg font-semibold">{product.name}</p>

      <div className="p-4 pt-0 flex justify-center">
        <button
          className=" bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-700 transition-colors cursor-pointer"
          onClick={() => addToCarrito(product)}
        >
          Agregar al Carrito
        </button>
      </div>  

    </div>
  );
};

export default ProductCard;