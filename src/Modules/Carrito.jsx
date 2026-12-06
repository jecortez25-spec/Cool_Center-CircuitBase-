import React,{useState} from 'react';
import { Ticket } from './ValCmp.jsx';

export function Carrito({
  carrito,
  onVolver,
  onToggleSeleccion,
  onCambiarCantidad,
  onEliminar
}) {
  const [mostrarTicket, setmosttick]= useState(false);
  const productoseleccionado = carrito.filter((item) =>item.seleccionado);
  const total = carrito.reduce((acumulador, item) => {
    return item.seleccionado ? acumulador + item.precio * item.cantidad : acumulador;
  }, 0);
  const cantidadSeleccionada = carrito.reduce((acumulador, item) => {
    return item.seleccionado ? acumulador + item.cantidad : acumulador;
  }, 0);
  const mostconf = (orden) => {
    console.log("Pedido Confirmado", orden);
    alert(`!Gracias por su Compra`);
  }

  return (
    <div id="vista-carrito">
      <div className="carheader">
        <h2>Tu Carrito de Compras</h2>
        <button className="btn-volver" onClick={onVolver}>
          ← Volver a la tienda
        </button>
      </div>
      {carrito.length === 0 ? (
        <p className="carvcio">Aún no has agregado productos al carrito.</p>
      ) : (
        <div className="carcont">
          <div className="listcar">
            {carrito.map((item) => (
              <div
                key={item.id}
                className={`itemcar ${!item.seleccionado ? 'itemdes' : ''}`}
              >
                {}
                <input
                  type="checkbox"
                  className="checkprod"
                  checked={item.seleccionado}
                  onChange={() => onToggleSeleccion(item.id)}
                  title="Incluir en el total"
                />
                <img
                  src={item.imagen}
                  alt={`${item.marca} ${item.modelo}`}
                  className="imgprd "
                />
                <div className="infocar">
                  <h3>{item.marca} - {item.modelo}</h3>
                  <p className="precioun">
                    Precio unitario: ${item.precio.toLocaleString()}
                  </p>
                </div>
                <div className="cant">
                  <button
                    onClick={() => onCambiarCantidad(item.id, item.cantidad - 1)}
                    disabled={item.cantidad <= 1}
                  >
                    -
                  </button>
                  <span>{item.cantidad}</span>
                  <button
                    onClick={() => onCambiarCantidad(item.id, item.cantidad + 1)}
                  >
                    +
                  </button>
                </div>
                <p className="subt">
                  ${(item.precio * item.cantidad).toLocaleString()}
                </p>
                <button
                  className="btndel"
                  onClick={() => onEliminar(item.id)}
                  title="Eliminar producto"
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
          <div className="rescar">
            <h3>Resumen de compra</h3>
            <p>Productos incluidos en el total: <strong>{cantidadSeleccionada}</strong></p>
            <p className="totalp">
              Total a pagar: <strong>${total.toLocaleString()}</strong>
            </p>
            {!mostrarTicket ? (
              <button
                className="btnp"
                disabled={cantidadSeleccionada === 0}
                onClick={() => setmosttick(true)}
              >
                Proceder al pago
              </button>
              ) : (
              <Ticket
              productoseleccionado={productoseleccionado}
              onConfirmar={mostconf}
              onCancelar={() => setmosttick(false)}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Carrito;