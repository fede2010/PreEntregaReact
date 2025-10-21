import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CarritoContext } from "../../context/CarritoContext";
import { AuthContext } from "../../context/AuthContext";
import './Pagar.css'; // Nuevo archivo de estilos

export default function Pagar() {
  const { carrito, vaciarCarrito } = useContext(CarritoContext);
  const { usuario, cerrarSesion } = useContext(AuthContext);
  const navigate = useNavigate();

  const total = carrito.reduce(
    (suma, producto) => suma + Number(producto.precio) * producto.cantidad,
    0
  );

  const comprar = () => {
    alert("¡Compra realizada con éxito!");
    vaciarCarrito();
    navigate("/catalogo");
  };

  return (
    <div className="pagar-container">
      
      {/* Info del usuario */}
      <section className="usuario-info">
        <h2>{usuario.nombre}</h2>
        <p>Email: {usuario.email}</p>
        <button className="btn" onClick={cerrarSesion}>Cerrar sesión</button>
      </section>

      <hr />

      {/* Carrito */}
      <section className="carrito-info">
        <h2>Tu compra:</h2>

        {carrito.length > 0 ? (
          <div className="productos-lista">
            {carrito.map((producto) => (
              <div key={producto.id} className="producto-item">
                <img src={producto.imagen} alt={producto.nombre} />
                <div className="producto-detalle">
                  <span className="producto-nombre">{producto.nombre}</span>
                  <span className="producto-cantidad">x{producto.cantidad}</span>
                  <strong className="producto-precio">${producto.precio * producto.cantidad}</strong>
                </div>
              </div>
            ))}
            <h3 className="total">Total a pagar: ${total}</h3>
          </div>
        ) : (
          <p>No hay productos en el carrito</p>
        )}
      </section>

      {/* Botones */}
      <section className="acciones">
        {carrito.length > 0 && (
          <button className="btn btn-comprar" onClick={comprar}>Confirmar y Pagar</button>
        )}
        <button className="btn" onClick={() => navigate("/catalogo")}>
          {carrito.length > 0 ? "Seguir Comprando" : "Volver a Productos"}
        </button>
      </section>
    </div>
  );
}
