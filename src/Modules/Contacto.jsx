import "./Contacto.css";

export function Contacto() {
    return (
        <div className="contacto-container">
            <div className="contacto-card">
                <h2 className="contacto-titulo">
                    Centro de Contacto
                </h2>
                <div className="separador"></div>
                <h3 className="contacto-subtitulo">
                    Contáctanos
                </h3>
                <a
                    className="item-contacto"
                    href="##"
                    target="_blank"
                    rel="noreferrer"
                >
                    Escríbenos por WhatsApp
                </a>
                <a
                    className="item-contacto"
                    href="mailto:soporte@circuitbase.com"
                >
                    Envíanos un correo electrónico
                </a>
            </div>
        </div>
    );
}

export default Contacto;