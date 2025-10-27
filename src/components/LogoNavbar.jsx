import React from 'react'
import logoCarrito from '/las-compras-en-linea.png'

const LogoNavbar = () => {
  return (
    <div className='flex items-center gap-2 p-2 cursor-pointer'>
                <img
                    src={logoCarrito}
                    alt='logo calabaza navbar'
                    className='w-12 h-12 invert'
                />
                <p className='text-white font-bold text-lg'>CARTamarca</p>
            </div>
  )
}

export default LogoNavbar