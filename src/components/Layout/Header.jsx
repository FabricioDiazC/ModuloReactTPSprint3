import React from 'react'
import NavBar from './Navbar'
import ThemeButton from '../ThemeButton'


const Header = ({setIsModalOpen}) => {
  const onOpenModal = () => setIsModalOpen(true)

   return (
    <div className='w-full bg-sky-950 flex justify-end items-center px-4'>
      <NavBar/>
        <div className="flex items-center gap-4">
          <ThemeButton />
          <button
          className='bg-amber-500 p-2 rounded-md text-white cursor-pointer'
          onClick={onOpenModal} 
          >
              Ver Carrito

          </button>
        </div> 
    </div>
  )
}

export default Header