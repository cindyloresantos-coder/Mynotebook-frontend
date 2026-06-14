/**
 * Componente Login
 * Permite al usuario iniciar sesión en MyNotebook.
 * Captura usuario y contraseña y consume la API REST.
 */
import { useState } from "react";
import "./Login.css";
import { loginUser } from "../../services/userService";
import logo from "../../assets/logo-mynotebook.png";

function Login() {

  // Estados para almacenar los datos ingresados
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  /**
   * Envía las credenciales al backend
   * para validar el inicio de sesión.
   */
  const iniciarSesion = async () => {

    try {

      const credentials = {
        username,
        password
      };

      const response = await loginUser(credentials);

      console.log("Login exitoso");
      console.log(response.data);

      alert(`Bienvenido ${response.data.firstName}`);

    } catch (error) {

      console.error(error);

      alert("Usuario o contraseña incorrectos");

    }

  };

  return (

    <div className="login-container">
      // Interfaz de inicio de sesión
      <img
        src={logo}
        alt="MyNotebook Logo"
        className="logo"
      />

      <h1 className="app-title">
        MyNotebook
      </h1>

      <p className="subtitle">
        By Loremiss Studio
      </p>

      <h2>Iniciar Sesión</h2>

      <input
        type="text"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={iniciarSesion}>
        Ingresar
      </button>

    </div>
  );
}

export default Login;