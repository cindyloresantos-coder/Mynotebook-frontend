/**
 * Componente principal de la aplicación.
 * Controla la navegación entre Login
 * y Registro de usuarios.
 */
import { useState } from "react";

import Login from "./components/users/Login";
import Register from "./components/users/Register";

function App() {
  // Controla qué componente se muestra
  const [showLogin, setMostrarLogin] = useState(true);

  return (
    <div>

      {showLogin ? (
        <>
          <Login />

          <p>
            ¿No tienes cuenta?
          </p>

          <button
            onClick={() => setMostrarLogin(false)}
          >
            Crear Cuenta
          </button>
        </>
      ) : (
        <>
          <Register />

          <p>
            ¿Ya tienes cuenta?
          </p>

          <button
            onClick={() => setMostrarLogin(true)}
          >
            Login
          </button>
        </>
      )}

    </div>
  );
}

export default App;