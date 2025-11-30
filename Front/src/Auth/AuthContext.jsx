import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("El useAuth debe ser usado dentro de un AuthProvider.");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem("token");

    if (token) {
      setUser({ token }); // No llamamos a /users/me
    } else {
      setUser(null);
    }

    setLoading(false);
  };
  const login = async (email, password) => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("username", email);
      formData.append("password", password);

      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        body: formData, // sin headers
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Error en el Login");
      }

      localStorage.setItem("token", data.access_token);
      setUser({ token: data.access_token });

      return { success: true };
    } catch (error) {
      console.error("Error en login:", error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);

      // Validar datos obligatorios
      if (
        !userData.name ||
        !userData.lastName ||
        !userData.email ||
        !userData.password ||
        !userData.phone ||
        !userData.role
      ) {
        throw new Error("Todos los campos obligatorios deben ser completados");
      }

      if (userData.password.length < 6) {
        throw new Error("La contraseña debe tener al menos 6 caracteres");
      }

      // Enviar al backend
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      // Manejar errores del backend (Pydantic, SQL, duplicados, etc)
      if (!response.ok) {
        let errorMsg =
          data.detail?.[0]?.msg || // errores Pydantic
          data.detail || // errores manuales
          data.message || // mensajes personalizados
          "Error en el registro";

        throw new Error(errorMsg);
      }

      // Si todo sale bien
      return {
        success: true,
        message:
          data.detail ||
          data.message ||
          "¡Registro exitoso! Ahora puedes iniciar sesión.",
      };
    } catch (error) {
      console.error("Error en registro:", error);
      return {
        success: false,
        error: error.message || "Error inesperado",
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
    // Opcional: hacer llamada al backend para invalidar el token
  };

  const updateUser = (userData) => {
    setUser((prevUser) => ({ ...prevUser, ...userData }));
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    updateUser,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
