import { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {

    const [registro, setRegistro] = useState(false);
    const [usuario, setUsuario] = useState("");
    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [confirmar, setConfirmar] = useState("");
    const validarCorreo = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };
    const registrar = () => {
        if (
            usuario.trim() === "" ||
            correo.trim() === "" ||
            password.trim() === "" ||
            confirmar.trim() === ""
        ) {
            alert("Todos los campos son obligatorios");
            return;
        }
        if (!validarCorreo(correo)) {
            alert("Ingrese un correo válido");
            return;
        }
        if (password !== confirmar) {
            alert("Las contraseñas no coinciden");
            return;
        }
        localStorage.setItem(
            "usuarioCircuitBase",
            JSON.stringify({
                usuario,
                correo,
                password
            })
        );
        alert("Usuario registrado correctamente");
        setRegistro(false);
        setUsuario("");
        setCorreo("");
        setPassword("");
        setConfirmar("");
    };
    const iniciarSesion = () => {
        if (
            correo.trim() === "" ||
            password.trim() === ""
        ) {
            alert("Debe completar todos los campos");
            return;
        }
        const datos = JSON.parse(
            localStorage.getItem("usuarioCircuitBase")
        );
        if (!datos) {
            alert("No hay usuarios registrados");
            return;
        }
        if (
            correo === datos.correo &&
            password === datos.password
        ) {
            alert("Bienvenido a Circuit Base");
            onLogin();
        }
        else {
            alert("Correo o contraseña incorrectos");
        }
    };
    return (
        <div className="login-container">
            <div className="login-left">
                <img id="logim" src="/img/login.png" alt="Circuit Base" />
            </div>
            <div className="login-right">
                {!registro ? <>
                    <h1>HELLO!</h1>
                        <p className="subtitulo">
                            Good to see you again
                        </p>
                        <label>
                            Correo electrónico
                        </label>
                        <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)}/>
                            <label>Contraseña</label>
                            <input type="password"value={password}onChange={(e) =>setPassword(e.target.value)}/>
                            <button className="btn-login" onClick={iniciarSesion}>
                                Iniciar Sesión
                            </button>
                            <p className="enlace"> ¿No tienes una cuenta?<span onClick={() =>setRegistro(true)}>
                                    Registrate
                                </span>
                            </p>
                        </> : <>
                            <h1>Registro</h1>
                            <label>Usuario</label>
                            <input type="text"value={usuario} onChange={(e) =>setUsuario(e.target.value)}/>
                            <label>Email</label>
                            <input type="email" value={correo} onChange={(e) =>setCorreo(e.target.value)}/>
                            <label>Contraseña</label>
                            <input
                                type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                            <label>Confirmar Contraseña</label>
                            <input
                                type="password" value={confirmar} onChange={(e) => setConfirmar(e.target.value)}/>
                            <button className="btn-register" onClick={registrar}>
                                Registrarse
                            </button>
                            <p className="enlace">¿Ya tienes cuenta? <span onClick={() => setRegistro(false)}>
                                    Iniciar sesión
                                </span>
                            </p>
                        </>
                }
            </div>
        </div>
    );
}