import { useEffect } from "react";
import './prodet.css';

export function Prodet({ isOpen, onClose, producto, agregarAlCarrito }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !producto) return null;

  const manejarAgregar = () => {
    agregarAlCarrito(producto);
    onClose();
  };

  return (
    <div className="Overlaid" onClick={onClose}>
      <div className="closebtn" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          X
        </button>
      </div>
      {/* stopPropagation evita que el modal se cierre al hacer clic dentro de content */}
      <div className="content" onClick={(e) => e.stopPropagation()}>
        <h2 id="ntmr">{producto.marca} - {producto.modelo}</h2>
        <p className="precio-detalle"><strong>Precio:</strong> ${producto.precio.toLocaleString()}</p>
        <img src={producto.imagen} alt={`${producto.marca} ${producto.modelo}`} />
        <li><b>CPU:</b>{producto.cpu}</li>
        <li><b>Memoria RAM:</b>{producto.ram}</li>
        <li><b>Almacenamiento:</b>{producto.almacenamiento}</li>
        <li><b>Bateria:</b>{producto.bateria}</li>
        <li><b>Color:</b>{producto.color}</li>
        <li><b>Medidas</b>{producto.medidasPantalla}</li>
        <li><b>Resolucion:</b>{producto.resolucion}</li>
        <li><b>Tipos de pantalla:</b>{producto.tipoPantalla}</li>
        <li><b>Camaras:</b>{producto.camaras}</li>
        <button className="btn-agregar" onClick={manejarAgregar}>
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}

export default Prodet;