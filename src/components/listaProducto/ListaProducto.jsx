import React, { useState, useEffect, useContext } from 'react';
import { CarritoContext } from '../../context/CarritoContext';
import './ListaProducto.css';
import { Link } from 'react-router-dom';

function ListaProducto() {

  const [productos, setProductos] = useState([]);
  const { carrito, agregarAlCarrito } = useContext(CarritoContext);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://68f72485f7fb897c6614a633.mockapi.io/tt/api/productos")
      .then(respuesta => respuesta.json())
      .then(datos => { setProductos(datos); setCargando(false); })
      .catch(err => { console.error("Error: ", err); setError("Error al cargar los productos."); setCargando(false); });
  }, []);

  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="productos-container">
      {productos.map((producto) => {

        // Cantidad de este producto en el carrito
        const cantidadEnCarrito = carrito.find(p => p.id === producto.id)?.cantidad || 0;

        return (
          <div key={producto.id} className="producto-card">
            <img src={producto.imagen} alt={producto.nombre} className="producto-imagen" />
            <h2 className="producto-nombre">{producto.nombre}</h2>
            <p className="producto-descripcion">{producto.descripcion}</p>
            <p className="producto-precio">Precio: ${producto.precio}</p>

            {/* Badge con la cantidad */}
            {cantidadEnCarrito > 0 && (
              <span className="producto-badge">{cantidadEnCarrito}</span>
            )}

            <Link to={`/productos/${producto.categoria || 'sin-categoria'}/${producto.id}`} state={{ producto }}>
              <button>Más detalles</button>
            </Link>

            <button
              className="producto-boton"
              onClick={() => agregarAlCarrito(producto)}
            >
              🛒 Agregar al carrito
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default ListaProducto;
