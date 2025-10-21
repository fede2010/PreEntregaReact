import React from 'react';
import "../inicio/inicio.css";
import { Link } from 'react-router-dom';

function Inicio() {

  const productosDestacados = [
    { id: 1, nombre: "Producto 1", precio: 9999.99, categoria: "electronica", imagen: "https://placehold.co/200x150.png?text=Producto+1" },
    { id: 2, nombre: "Producto 2", precio: 14900.99, categoria: "electronica", imagen: "https://placehold.co/200x150.png?text=Producto+2" },
    { id: 3, nombre: "Producto 3", precio: 7900.99, categoria: "electronica", imagen: "https://placehold.co/200x150.png?text=Producto+3" },
  ];

  return (
    <div className="inicio-container">
      
      {/* Hero */}
      <section className="hero">
        <h1>Bienvenido a su Ecommerce de Electrónica</h1>
        <h2>Compra electrónica de calidad, entrega rápida y segura</h2>
        <Link to="/catalogo">
          <button className="btn-explorar">Explorar Productos</button>
        </Link>
      </section>

      {/* Productos destacados */}
      <section className="destacados">
        <h2>Productos Destacados</h2>
        <div className="productos-grid">
          {productosDestacados.map((producto) => (
            <div key={producto.id} className="producto-card">
              <img src={producto.imagen} alt={producto.nombre} />
              <h3>{producto.nombre}</h3>
              <p>${producto.precio}</p>
              <Link to={`/productos/${producto.categoria}/${producto.id}`} state={{ producto }}>
                <button>Más detalles</button>
              </Link>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default Inicio;
