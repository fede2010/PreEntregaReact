import React, { createContext } from 'react'
import { useState } from 'react';


export const CarritoContext = createContext();


export function CarritoProvider({children}) {

const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    setCarrito(prevCarrito => {
      
      const productoExistente = prevCarrito.find(p => p.id === producto.id);

      if (productoExistente) {

        return prevCarrito.map(p =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      } else {

        return [...prevCarrito, { ...producto, cantidad: 1 }];
      }
    });
  };

  const eliminarDelCarrito = (productoId) => {
    setCarrito(carrito.filter(producto => producto.id !== productoId));
  }
  
  const vaciarCarrito = () => {
    setCarrito([]);
  }

  const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  const value = {carrito, setCarrito, agregarAlCarrito, eliminarDelCarrito, vaciarCarrito, cantidadTotal };


  return (
    <CarritoContext.Provider value={value}>
      {children}
    </CarritoContext.Provider>
  )
}