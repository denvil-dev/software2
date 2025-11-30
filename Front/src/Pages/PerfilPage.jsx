import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Auth/AuthContext";
import { obtainData } from "../logic/dataObtain";
import Header from "../Components/Header";
function PerfilPage() {
  const { user, updateUser, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const [formData, setFormData] = useState({
    name: "",
    lastname: "",
    email: "",
    phone: "",
    roltype: "",
  });

  // Cargar datos del usuario cuando el componente se monta
  useEffect(() => {
    async function loadUserData() {
      try {
        const token = localStorage.getItem("token");

        if (!token) return;

        const data = await obtainData(token); // <--- llamada real

        if (data) {
          // Llenar inputs con la info obtenida
          setFormData({
            name: data.name || "",
            lastname: data.last_name || data.lastName || "",
            email: data.email || "",
            phone: data.phone || "",
            role: data.role || "",
          });

          // Actualizar el contexto global del usuario
          updateUser(data);
        }
      } catch (err) {
        console.error("Error cargando datos:", err);
      }
    }

    loadUserData();
  }, []);

  // Redirigir si no está autenticado
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [user, authLoading, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:8000/user/update/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          username: formData.email.split("@")[0],
          email: formData.email,
          name: formData.name,
          last_name: formData.lastname,
          phone: formData.phone,
          password: user.password, // si no estás cambiando la contraseña
          role: formData.roltype,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Error updating profile");
      }

      const data = await res.json();

      // Actualizar contexto con la nueva info
      updateUser(data.user);

      setMessage({
        type: "success",
        text: "Perfil actualizado correctamente",
      });
      setIsEditing(false);
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "Error al actualizar el perfil",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user.name || "",
      lastname: user.lastName || "",
      email: user.email || "",
      phone: user.phone || "",
      roltype: user.role || "",
    });
    setIsEditing(false);
    setMessage({ type: "", text: "" });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <Header></Header>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mi Perfil</h1>
          <p className="mt-2 text-gray-600">
            Gestiona tu información personal y preferencias
          </p>
        </div>

        {/* Mensajes */}
        {message.text && (
          <div
            className={`mb-6 p-4 rounded-md ${
              message.type === "success"
                ? "bg-green-100 border border-green-400 text-green-700"
                : "bg-red-100 border border-red-400 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Información del Perfil */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-800">
                    Información Personal
                  </h2>
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-200"
                    >
                      Editar Perfil
                    </button>
                  )}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nombre */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre *
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      disabled={!isEditing}
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                    />
                  </div>

                  {/* Apellido */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Apellido *
                    </label>
                    <input
                      name="lastname"
                      type="text"
                      required
                      disabled={!isEditing}
                      value={formData.lastname}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                    />
                  </div>

                  {/* Email */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      name="email"
                      type="email"
                      required
                      disabled={!isEditing}
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                    />
                  </div>

                  {/* Teléfono */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Teléfono
                    </label>
                    <input
                      name="phone"
                      type="text"
                      disabled={!isEditing}
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                    />
                  </div>

                  {/* Rol */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tipo de Usuario
                    </label>
                    <select
                      name="roltype"
                      disabled={!isEditing}
                      value={formData.roltype}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md disabled:bg-gray-100"
                    >
                      <option value="user">Usuario</option>
                      <option value="admin">Administrador</option>
                      <option value="moderator">Moderador</option>
                    </select>
                  </div>
                </div>

                {/* Botones */}
                {isEditing && (
                  <div className="mt-6 flex gap-3 justify-end">
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="px-4 py-2 border rounded-md"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-md"
                    >
                      {loading ? "Guardando..." : "Guardar Cambios"}
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Resumen de Cuenta
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium">{user.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rol:</span>
                  <span className="font-medium capitalize">{user.role}</span>
                </div>
              </div>
            </div>

            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Acciones Rápidas
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate("/donar")}
                  className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md"
                >
                  Realizar Donación
                </button>
                <button
                  onClick={() => navigate("/mis-donaciones")}
                  className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 px-4 rounded-md"
                >
                  Mis Donaciones
                </button>
                <button
                  onClick={() => navigate("/causas")}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md"
                >
                  Ver Causas
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerfilPage;
