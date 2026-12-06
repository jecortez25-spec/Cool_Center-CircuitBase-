import React, { useState } from 'react';
import { Celulares } from './Productos.jsx';

export function Tar({ productoseleccionado }) {

  const [busqueda, setBusqueda] = useState("");
  const [marca, setMarca] = useState("Todas");
  const [categoria, setCategoria] = useState("Todas");
  const [precio, setPrecio] = useState("Todos");
  const marcas = ["Todas", ...new Set(Celulares.map(producto => producto.marca))];
  const categorias = ["Todas", ...new Set(Celulares.map(producto => producto.categoria))];
  const productosFiltrados =
    Celulares.filter((producto) => {
      const texto =
        busqueda.toLowerCase();
      const coincideBusqueda =
        producto.marca.toLowerCase().includes(texto)
        ||
        producto.modelo.toLowerCase().includes(texto)
        ||
        producto.cpu.toLowerCase().includes(texto)
        ||
        producto.ram.toLowerCase().includes(texto)
        ||
        producto.almacenamiento.toLowerCase().includes(texto)
        ||
        producto.color.toLowerCase().includes(texto);
      const coincideMarca = marca === "Todas"
        ||
        producto.marca === marca;
      const coincideCategoria =
        categoria === "Todas"
        ||
        producto.categoria === categoria;
      let coincidePrecio = true;
      if(precio === "menos10k"){
        coincidePrecio =
        producto.precio < 10000;
      }
      else if(precio === "10a20k"){
        coincidePrecio =
        producto.precio >= 10000 &&
        producto.precio <= 20000;
      }
      else if(precio === "20a30k"){
        coincidePrecio =
        producto.precio > 20000 &&
        producto.precio <= 30000;
      }
      else if(precio === "30k+"){
        coincidePrecio =
        producto.precio > 30000;
      }
      return (
        coincideBusqueda &&
        coincideMarca &&
        coincideCategoria &&
        coincidePrecio
      );

    });

  return (
    <div id="productos-contenedor">
      <div className="barra-filtros">
        <input
          type="text"
          placeholder="Buscar productos..."
          value={busqueda}
          onChange={(e)=>
            setBusqueda(e.target.value)
          }
          className="input-busqueda"
        />
        <select
          value={marca}
          onChange={(e)=>
            setMarca(e.target.value)
          }
          className="select-filtro"
        >
          {
            marcas.map((marca)=>(
              <option
                key={marca}
                value={marca}
              >
                {marca}
              </option>
            ))
          }
        </select>

        <select
          value={categoria}
          onChange={(e)=>
            setCategoria(e.target.value)
          }
          className="select-filtro"
        >
          {
            categorias.map((categoria)=>(
              <option
                key={categoria}
                value={categoria}
              >
                {categoria}
              </option>
            ))
          }
        </select>
        <select
          value={precio}
          onChange={(e)=>
            setPrecio(e.target.value)
          }
          className="select-filtro"
        >
          <option value="Todos">
            Todos los precios
          </option>
          <option value="menos10k">
            Menos de $10,000
          </option>
          <option value="10a20k">
            $10,000 - $20,000
          </option>
          <option value="20a30k">
            $20,000 - $30,000
          </option>
          <option value="30k+">
            Más de $30,000
          </option>
        </select>
        
      </div>
      <div id="productos">
        {
          productosFiltrados.map(
            (Celular) => (
              <div
                key={Celular.id}
                className="tarjeta-celular"
                onClick={() =>
                  productoseleccionado &&
                  productoseleccionado(Celular)
                }
              >
                <img
                  src={Celular.imagen}
                  alt={`${Celular.marca} ${Celular.modelo}`}
                  className="imgprd"
                />
                <p>{Celular.marca}</p>
                <p>{Celular.modelo}</p>
                <p>
                  ${Celular.precio.toLocaleString()}
                </p>
              </div>
            )
          )
        }

      </div>

    </div>

  );

}

export default Tar;