import { FaHandHoldingUsd } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useAuth } from "../Auth/AuthContext";
import { useEffect, useState } from "react";
import { obtainData } from "../logic/dataObtain";

function Header() {
  const { isAuthenticated, logout } = useAuth();
  const [user, setUser] = useState(null);
  const handleLogout = () => {
    logout();
  };

  useEffect(() => {
    async function loadUserData() {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const data = await obtainData(token);

        if (data) {
          setUser(data);
          console.log(user.name);
        }
      } catch (err) {
        console.error("Error cargando datos:", err);
      }
    }

    loadUserData();
  }, []);

  return (
    <header className="bg-gradient-to-r from-blue-500 to-green-500 text-white py-4 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center text-2xl font-bold mb-4 md:mb-0 hover:text-blue-100 transition-colors"
          >
            <FaHandHoldingUsd className="mr-2 h-8 w-8" />
            <span>DonarEsAyudar</span>
          </Link>

          {/* Navegación */}
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6 mb-4 md:mb-0">
            <Link
              to="/"
              className="hover:text-blue-100 transition-colors font-medium"
            >
              Inicio
            </Link>
            <Link
              to="/causas"
              className="hover:text-blue-100 transition-colors font-medium"
            >
              Causas
            </Link>
            <Link
              to="/como-ayudar"
              className="hover:text-blue-100 transition-colors font-medium"
            >
              Cómo ayudar
            </Link>

            {/* Botón que baja al Footer */}
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("contacto");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="hover:text-blue-100 transition-colors font-medium cursor-pointer"
            >
              Contacto
            </a>
          </nav>

          {/* Botones derecha */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-blue-100 font-medium">
                  Hola, {user?.name || "Usuario"}
                </span>

                <Link
                  to="/perfil"
                  className="hover:text-blue-100 transition-colors font-medium"
                >
                  Mi perfil
                </Link>

                <Link
                  to="/donar"
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1"
                >
                  Donar ahora
                </Link>

                <button
                  onClick={handleLogout}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-full font-semibold transition-all duration-300"
                >
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  to="/login"
                  className="bg-white text-blue-500 hover:bg-blue-50 px-4 py-2 rounded-full font-semibold transition-all duration-300"
                >
                  Iniciar sesión
                </Link>

                <Link
                  to="/register"
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full font-semibold transition-all duration-300"
                >
                  Registrarse
                </Link>

                <Link
                  to="/donar"
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1"
                >
                  Donar ahora
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
