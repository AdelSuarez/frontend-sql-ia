const API_URL = "http://127.0.0.1:8000/sql";
export const responseApi = async (text: string) => {
  try {
    const response = await fetch(`${API_URL}/generator`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: text }),
    });

    if (!response.ok) {
      throw new Error("Error with ia");
    }

    const data = await response.json();
    return data.result;
  } catch (error) {
    console.error("Error en el servicio:", error);
    throw error; // Lanzamos el error para que el componente lo maneje
  }
};
