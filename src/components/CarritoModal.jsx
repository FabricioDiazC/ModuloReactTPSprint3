import React from 'react'
import Button from './Button'

const CarritoModal = ({isModalOpen, setIsModalOpen, carrito, setCarrito}) => {
    const onClose = () => setIsModalOpen(false)

    const removerFromCarrito = (id) => {
        setCarrito(carrito.filter(product => product.id !== id))

    }

const limpiarCarrito = () => {
    setCarrito([]);
}

  return (
    <>
        {
            isModalOpen &&
            <div className='fixed top-0 left-0 w-full h-full bg-black/75 bg-opacity-50 flex justify-center items-center'>
                <div className='bg-white p-4 rounded-md'>
                    <h2 className='text-2xl mb-4'> Mi Carrito</h2>
                    <div className='max-h-96 overflow-y-auto'>
                        {
                            carrito.length === 0 ? ( 
                                <p>No hay articulos en el carrito</p>
                            ) : (
                                    carrito.map(product => (
                                    //Poner como componente
                                    <div key={product.id} className='mb-4 border-b pb-2'>
                                        <img src={`/assets/imgProducts/${product.img}.jpg`} alt={product.name} className='w-32 mb-2'/>
                                        <h3 className='text-xl font-semibold'>{product.name}</h3>
                                        <Button
                                            text="Borrar del Carrito"
                                            onClick={() => removerFromCarrito(product.id)}
                                            color="red"
                                        />
                                    </div>
                                ))
                            )
                        }

                    
                    </div>
                    <button 
                        onClick={limpiarCarrito} className='bg-amber-500 p-2 rounded-xl mt-3'>Limpiar carrito</button>
                    <button onClick={onClose} className='bg-amber-500 p-2 rounded-xl mt-3'>Cerrar</button>
                </div>
                
            </div>
        }
    </>
  )
}

export default CarritoModal