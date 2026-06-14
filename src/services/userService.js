/**
 * Servicio de usuarios
 * Gestiona la comunicación entre React
 * y la API REST de Spring Boot.
 */
import axios from "axios";

// URL base de la API
const API_URL = "http://localhost:8080/api/users";

/**
 * Registra un nuevo usuario.
 */
export const registerUser = async (user) => {
    return await axios.post(
        API_URL,
        user
    );
};

/**
 * Inicia sesión validando credenciales.
 */
export const loginUser = async (credentials) => {
    return await axios.post(
        `${API_URL}/login`,
        credentials
    );
};