import { useState } from "react";

export function Ticket({ productoseleccionado, onConfirmar, onCancelar }) {
  const [form, setform] = useState({ name: "", email: "", address: "" });
  const [error, seterror] = useState({});
  const [ticketGenerado, setTicketGenerado] = useState(null);

  const total = productoseleccionado.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  const vali = () => {
    const nterror = {};
    if (productoseleccionado.length === 0 || total <= 0) {
      nterror.cart = "Compra Imposible, Carrito Vacio";
    }
    if (!form.name.trim()) {
      nterror.name = "Ingresa Tu Usuario Completo";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nterror.email = "Correo No Aceptado, Ingrese uno Valido";
    }
    if (form.address.trim().length <= 8) {
      nterror.address = "Ingrese una direccion de envio Valida";
    }
    return nterror;
  };

  const envio = (e) => {
    e.preventDefault();
    const valerr = vali();
    seterror(valerr);

    if (Object.keys(valerr).length === 0) {
      const datosTicket = {
        folio: `TKT-${Math.floor(100000 + Math.random() * 900000)}`,
        fecha: new Date().toLocaleString(),
        cliente: form,
        productos: productoseleccionado,
        total,
      };

      setTicketGenerado(datosTicket);

      if (onConfirmar) {
        onConfirmar(datosTicket);
      }
    }
  };

  if (ticketGenerado) {
    return (
      <div
        className="ticket-recibo"
        style={{
          border: "1px solid #333",
          padding: "16px",
          marginTop: "15px",
          backgroundColor: "#fff",
        }}
      >
        <h3>CoolCenter -- Comprobante de compra </h3>
        <p>
          <strong>Folio:</strong> {ticketGenerado.folio}
        </p>
        <p>
          <strong>Fecha:</strong> {ticketGenerado.fecha}
        </p>
        <hr />
        <p>
          <strong>Cliente:</strong> {ticketGenerado.cliente.name}
        </p>
        <p>
          <strong>Correo:</strong> {ticketGenerado.cliente.email}
        </p>
        <p>
          <strong>Envío a:</strong> {ticketGenerado.cliente.address}
        </p>
        <hr />
        <h4>Detalle de productos:</h4>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {ticketGenerado.productos.map((item) => (
            <li
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <span>
                {item.cantidad}x {item.marca} {item.modelo} ($
                {item.precio.toLocaleString()} c/u)
              </span>
              <strong>
                ${(item.precio * item.cantidad).toLocaleString()}
              </strong>
            </li>
          ))}
        </ul>
        <hr />
        <p style={{ fontSize: "1.2rem", textAlign: "right" }}>
          <strong>Total pagado: ${ticketGenerado.total.toLocaleString()}</strong>
        </p>

        <div
          className="Ticket"
          style={{ marginTop: "12px", display: "flex", gap: "10px", marginLeft: "10px" }}
        >
          <button
            type="button"
            className="btenv"
            onClick={() => window.print()}
          >
            Imprimir / Guardar PDF
          </button>
          {onCancelar && (
            <button type="button" onClick={onCancelar}>
              Cerrar ticket
            </button>
          )}
        </div>
      </div>
    );
  }


  return (
    <form className="ticket" onSubmit={envio} noValidate>
      <h3>CoolCenter -- Confirmar Compra </h3>
      {error.cart && <p className="ermsg">{error.cart}</p>}

      <div>
        <input
          type="text"
          placeholder="Nombre Completo"
          value={form.name}
          onChange={(e) => setform({ ...form, name: e.target.value })}
        />
        {error.name && <span className="errormsg">{error.name}</span>}
      </div>

      <div>
        <input
          type="email"
          placeholder="Correo Electronico"
          value={form.email}
          onChange={(e) => setform({ ...form, email: e.target.value })}
        />
        {error.email && <span className="errormsg">{error.email}</span>}
      </div>

      <div>
        <input
          type="text"
          placeholder="Dirrecion de Envio"
          value={form.address}
          onChange={(e) => setform({ ...form, address: e.target.value })}
        />
        {error.address && <span className="errormsg">{error.address}</span>}
      </div>

      <div className="Ticket">
        <button
          type="submit"
          className="btenv"
          disabled={productoseleccionado.length === 0}
        >
          Confirmar Compra (${total.toLocaleString()})
        </button>
        {onCancelar && (
          <button type="button" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

