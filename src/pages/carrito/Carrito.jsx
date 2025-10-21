import React, { useContext } from 'react';
import { CarritoContext } from '../../context/CarritoContext';
import './Carrito.css';
import { useNavigate } from "react-router-dom";

function Carrito() {
  const { carrito, eliminarDelCarrito, vaciarCarrito } = useContext(CarritoContext);

  const navigate = useNavigate();

  const irAPagar = () => {
    navigate("/pagar", { state: { carrito } });
  };

  return (
    <div className="carrito-container">
      <h1 className="carrito-titulo">Carrito de Compras</h1>

      {carrito.length === 0 ? (
        <p className="carrito-vacio">El carrito está vacío.</p>
      ) : (
        <div className="carrito-lista">
          {carrito.map((producto) => (
            <div className="carrito-item" key={producto.id}>
              <h3>{producto.nombre}</h3>
              <p>Precio: ${producto.precio}</p>
              <p>Cantidad: {producto.cantidad}</p>
              <button onClick={() => eliminarDelCarrito(producto.id)}>Eliminar</button>
            </div>
          ))}
        </div>
      )}

      {carrito.length > 0 && (
        <>
        <button className="vaciar-carrito" onClick={() => vaciarCarrito()}>
          Vaciar Carrito
        </button>
        <button onClick={() => irAPagar()}>Pagar</button>
        
        </>
      )}
    </div>
  );
}

export default Carrito;
