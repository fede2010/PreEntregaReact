import React from 'react'
import { Link } from 'react-router-dom'
import './navbar.css'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { CarritoContext } from '../../context/CarritoContext'

function Navbar() {

  const {auth, usuario} = useContext(AuthContext)
  const {cantidadTotal} = useContext(CarritoContext)

  return (
    <>
            <nav>
              <ul>
                <li><Link to="/">🏠 Inicio</Link></li>
                <li><Link to="/catalogo">📦 Catálogo</Link></li>
                <li><Link to="/carrito">🛒 {cantidadTotal > 0 && (
                <span className="carrito-badge">{cantidadTotal}</span>
                )}</Link></li>
                {auth ? ((<><span>Bienvenido 🔵 {usuario.nombre}</span> <li><Link to="/logout">🔴 Cerrar Sesión</Link></li></>)) : (<li><Link to="/login">🔴 Iniciar Sesión</Link></li>)}
              </ul>
            </nav>
    </>
  )
}

export default Navbar