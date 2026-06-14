/**
 * Componente Register
 * Permite crear una nueva cuenta de usuario.
 */

import { useState } from "react";
import "./Login.css";
import { registerUser } from "../../services/userService";

function Register() {
  // Estados para capturar la información del usuario
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  /**
   * Envía la información al backend
   * para registrar un nuevo usuario.
   */
  const createAccount = async () => {

    try {

        const user = {
            firstName,
            lastName,
            username,
            email,
            password
        };

        const response = await registerUser(user);

        console.log("Usuario registrado");
        console.log(response.data);

        alert("Cuenta creada correctamente");

    } catch (error) {

        console.error(error);

        alert("Error al registrar usuario");

    }
};

  return (
    <div className="login-container">

      <h2>Create Account</h2>

      <input
        type="text"
        placeholder="Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />

      <input
        type="text"
        placeholder="User"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={createAccount}>
        REGISTER
      </button>

    </div>
  );
}

export default Register;