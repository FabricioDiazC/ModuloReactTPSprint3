import { createContext, useState, useEffect, useContext } from "react";

// 1. Crear el Contexto
export const CartContext = createContext();

// Hook personalizado para consumir el contexto más fácilmente
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe ser usado dentro de un CartProvider");
  }
  return context;
};

// 2. Crear el Proveedor del Contexto
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Error al parsear el carrito de localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // FUNCIÓN CORREGIDA
  const addToCart = (product) => {
    setCart((prevCart) => {
      // Primero, buscamos si el producto ya existe en el carrito.
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        // Si existe, usamos .map() para crear un nuevo array.
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 } // Inmutabilidad: creamos un NUEVO objeto para el producto actualizado.
            : item // Devolvemos los otros productos sin cambios.
        );
      } else {
        // Si no existe, creamos un nuevo array agregando el producto con cantidad 1.
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((product) => product.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      setCart((prevCart) =>
        prevCart.map((product) =>
          product.id === productId ? { ...product, quantity: newQuantity } : product
        )
      );
    }
  };
    
  const clearCart = () => {
    setCart([]);
  };

  const totalPrice = cart.reduce((total, product) => total + product.price * product.quantity, 0);

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};