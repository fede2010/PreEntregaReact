import React from 'react'
import { createContext } from 'react'
import { useState } from 'react';
import { useContext } from 'react';
import { CarritoContext } from './CarritoContext';

export const AuthContext = createContext(false);

export function AuthProvider({children}) {

    const [auth, setAuth] = useState(false);
    const [usuario, setUsuario] = useState({ nombre: "", email: "" });

    const {vaciarCarrito} = useContext(CarritoContext)

      // Función para cerrar sesión
    const cerrarSesion = () => {
      setAuth(false);
      setUsuario({ nombre: "", email: "" });
      vaciarCarrito(); 
    };

    const value = {auth, setAuth, usuario, setUsuario, cerrarSesion };

  return (
    <AuthContext.Provider value = {value}>
        {children}
    </AuthContext.Provider>
  )
}