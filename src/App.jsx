import { useState } from 'react';
import './App.css';
import Side from './Modules/Prod.jsx';
import { Tar } from './Modules/Tar.jsx';
import { Prodet } from './Modules/Prodet.jsx';
import { Carrito } from './Modules/Carrito.jsx';
import Contacto from './Modules/Contacto.jsx';
import Login from './Modules/Login.jsx';


export function App() {
  const [log, setLog] = useState(false);
  const [mostrarlogin, setmostrarlogin] = useState(false);
  const [productoseleccionado, setproductoseleccionado] = useState(null);
  const [carrito, setCarrito] = useState([]);
  const [vistaActual, setVistaActual] = useState('tienda');
  const agregarAlCarrito = (producto) => {
    setCarrito((prevCarrito) => {
      const existe = prevCarrito.find(
        (item) => item.id === producto.id
      );
      if (existe) {
        return prevCarrito.map((item) => item.id === producto.id ? {...item, cantidad: item.cantidad + 1,
              seleccionado: true } : item );
      }
      return [ ...prevCarrito,{ ...producto, cantidad: 1, seleccionado: true }];
    });
  };
  const toggleSeleccion = (id) => {
    setCarrito((prevCarrito) => prevCarrito.map((item) => item.id === id ? { ...item, seleccionado: !item.seleccionado } : item ));
  };
  const cambiarCantidad = (
    id,
    nuevaCantidad
  ) => {
    if (nuevaCantidad < 1) return;
    setCarrito((prevCarrito) => prevCarrito.map((item) => item.id === id ? { ...item, cantidad: nuevaCantidad } : item));
  };
  const eliminarDelCarrito = (id) => {
    setCarrito((prevCarrito) => prevCarrito.filter((item) => item.id !== id));
  };
  const totalArticulos = carrito.reduce((total, item) => total + item.cantidad, 0);

  return (
    <>
      <div id="Centro">
        <h2 onClick={() => setVistaActual('tienda')} style={{ cursor: 'pointer' }}>
          Cool-Center
        </h2>
        <div className='botones'>
          <button
            className="Carrito" onClick={() => setVistaActual( vistaActual === 'tienda' ? 'carrito': 'tienda')}>
            <img className="carro"src="/img/carrito_png.png" alt="Carrito"/>
            {vistaActual === 'tienda'? `Carrito (${totalArticulos})` : 'Ver Tienda'}
          </button>
          <button className='Carrito' onClick={() => setmostrarlogin(true)}
          >
            <img className='carro' src="/img/loggin.png" alt="Login" />
            { log ? "Mi Cuenta" : "Ingresar" }
          </button>
        </div>
      </div>
      {
        mostrarlogin && (
          <div className='fondologin'>
            <div className='ventanalogin'>
              <button className='cerrarlogin' onClick={() => setmostrarlogin(false) }> 
                X
              </button>
              <Login
                onLogin={() => { setLog(true); setmostrarlogin(false); }}
              />
            </div>
          </div>
        )
      }
      <div id="Mainer">
        <br />
        <Prodet
          isOpen={ productoseleccionado !== null }
            onClose={() => setproductoseleccionado(null)
          }
          producto={productoseleccionado}
          agregarAlCarrito={agregarAlCarrito}
        />
        {
          vistaActual === 'tienda'
            ? (
              <Tar productoseleccionado={ setproductoseleccionado } />
            )
            : vistaActual === 'carrito'
              ? (
                <Carrito carrito={carrito} 
                  onVolver={() => setVistaActual('tienda') }
                  onToggleSeleccion={ toggleSeleccion }
                  onCambiarCantidad={ cambiarCantidad }
                  onEliminar={ eliminarDelCarrito }
                />
              )
              : (
                <Contacto />
              )
        }
        <Side
          vistaActual={vistaActual}
          setVistaActual={setVistaActual}
        />
      </div>
    </>
  );
}

export default App;