import React from 'react'
import Button from './Button'
import { useCart } from '../context/CartContext'

const CarritoModal = ({isModalOpen, setIsModalOpen}) => {

    const { cart, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

    const onClose = () => setIsModalOpen(false);

 return (
    <>
      {isModalOpen && (
        <div className='fixed top-0 left-0 w-full h-full bg-black/75 flex justify-center items-center z-50'>
          <div className='bg-white p-6 rounded-md w-11/12 md:w-1/2 lg:w-1/3'>
            <div className='flex justify-between items-center mb-4 border-b pb-2'>
              <h2 className='text-2xl font-bold'>Mi Carrito</h2>
              <button onClick={onClose} className='text-2xl font-bold'>&times;</button>
            </div>
            
            <div className='max-h-96 overflow-y-auto'>
              {cart.length === 0 ? (
                <p>No hay artículos en el carrito.</p>
              ) : (
                cart.map(product => (
                  <div key={product.id} className='flex items-center justify-between mb-4 border-b pb-2'>
                    <div className='flex items-center'>
                      <img src={`/assets/imgProducts/${product.img}.jpg`} alt={product.name} className='w-20 h-20 object-cover rounded mr-4' />
                      <div>
                        <h3 className='text-lg font-semibold'>{product.name}</h3>
                        <p className='text-gray-600'>${product.price} c/u</p>
                      </div>
                    </div>
                    <div className='flex items-center gap-2'>
                      {/* Botones para modificar cantidad */}
                      <button onClick={() => updateQuantity(product.id, product.quantity - 1)} className='bg-gray-200 px-2 rounded'>-</button>
                      <span>{product.quantity}</span>
                      <button onClick={() => updateQuantity(product.id, product.quantity + 1)} className='bg-gray-200 px-2 rounded'>+</button>
                      
                      {/* Botón para eliminar */}
                      <Button
                        text="Eliminar"
                        onClick={() => removeFromCart(product.id)}
                        color="red"
                        className="text-xs"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {/* Total y botones de acción */}
            {cart.length > 0 && (
              <div className='mt-4 pt-4 border-t'>
                <h3 className='text-xl font-bold text-right mb-4'>Total: ${totalPrice.toFixed(2)}</h3>
                <div className='flex justify-between'>
                  <Button
                    text="Limpiar Carrito"
                    onClick={clearCart}
                    color="amber"
                  />
                   <Button
                    text="Cerrar"
                    onClick={onClose}
                    color="amber"
                  />
                </div>
              </div>
            )}
            
            {cart.length === 0 && (
                 <div className='mt-4 flex justify-end'>
                    <Button
                        text="Cerrar"
                        onClick={onClose}
                        color="amber"
                    />
                 </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default CarritoModal;