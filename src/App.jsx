import React, { useEffect, useState } from 'react'
import Header from './components/Layout/Header'
import Footer from './components/Layout/Footer'
import CarritoModal from './components/CarritoModal'
import ProductList from './components/ProductList'

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [carrito, setCarrito] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("carrito")) || [];
    setCarrito(saved);
  }, []);

  return (
    <>
      <Header setIsModalOpen = {setIsModalOpen} />

      <ProductList
        carrito={carrito}
        setCarrito={setCarrito}
      />

      <CarritoModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        carrito={carrito}
        setCarrito={setCarrito}
      />
      

      <Footer />
    </>
  )
}

export default App