import React, { useState } from 'react'
import Header from './components/Layout/Header'
import Footer from './components/Layout/Footer'
import CarritoModal from './components/CarritoModal'
import ProductList from './components/ProductList'

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)


  return (
    <div className="bg-gray-100 dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <Header setIsModalOpen = {setIsModalOpen} />
      <main>
        <ProductList/>
      </main>
      <CarritoModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
      

      <Footer />
    </div>
  )
}

export default App