import React, { useState } from 'react';
import './sidebar.css';

export function Side({ vistaActual, setVistaActual }) {
  const [mostrarContacto, setMostrarContacto] = useState(false);
  return (
    <aside className='sidebar'>
      <h2>Cool-Center</h2>
      <ul>
        <li>
          <a
            href="Tienda"
            className={`Inicio ${vistaActual === 'tienda' ? 'activo' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              setVistaActual('tienda');
            }}
          >
            Inicio
          </a>
        </li>
        <li>
          <a
            href="Carrito"
            className={`carrito ${vistaActual === 'carrito' ? 'activo' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              setVistaActual('carrito');
            }}
          >
            Carrito
          </a>
        </li>
        <li className="contacto-menu">
          <a
            href="Contacto"
            className="carrito"
            onClick={(e)=>{
            e.preventDefault();
            setMostrarContacto(!mostrarContacto);
            }}
          >
            Contacto
          </a>
          {
          mostrarContacto && (
            <div className="contacto-dropdown">
              <h3>Contáctanos</h3>
              <a href="##" target="_blank" >
                WhatsApp
              </a>
              <a href="mailto:soporte@coolcenter.com" >
                Correo electrónico
              </a>
            </div>
            )
          }
        </li>
      </ul>
    </aside>
  );
}

export default Side;