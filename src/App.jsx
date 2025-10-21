import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/inicio/Inicio'
import Catalogo from './pages/Catalogo'
import Navbar from './components/navbar/Navbar'
import Carrito from './pages/carrito/Carrito'
import './App.css'
import Footer from './components/footer/Footer'
import RutaProtegida from './components/RutaProtegida'
import IniciarSesion from './pages/IniciarSesion/IniciarSesion'
import Pagar from './pages/pagar/Pagar'
import ProductoDetalle from './components/ProductoDetalle'

function App() {
  return (
    <>
      <div>
        <Navbar/>
        <Routes>
          <Route path='/' element = {<Inicio/>} />
          <Route path='/catalogo' element = {<Catalogo/>} />
          <Route path='/carrito' element = {<RutaProtegida>
            <Carrito/>
          </RutaProtegida>} />
          <Route path='/login' element = {<IniciarSesion/>} />
          <Route path='/productos/:id' element={<ProductoDetalle />} />
          <Route path='/productos/:categoria/:id' element={<ProductoDetalle />} />
          <Route path='/pagar' element = {<RutaProtegida>
            <Pagar/>
          </RutaProtegida>} />
        </Routes>
        <Footer/>
      </div>
    </>
  )
}

export default App
