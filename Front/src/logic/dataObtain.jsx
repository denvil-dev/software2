const token = localStorage.getItem("token");
obtainData(token);

export async function obtainData(token) {
  try {
    const response = await fetch("http://localhost:8000/user/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Error al obtener datos del usuario");
    }

    const data = await response.json();
    console.log("Datos del usuario:", data);

    return data;
  } catch (error) {
    console.error("Error:", error);
  }
}
