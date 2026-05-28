const API_URL = "https://ms-productos-c2k3.onrender.com/api/productos";

export async function obtenerProductos() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Error al obtener productos");
  }

  return await response.json();
}

export async function crearProducto(producto) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(producto)
  });

  if (!response.ok) {
    throw new Error("Error al crear producto");
  }

  return await response.json();
}

export async function eliminarProducto(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Error al eliminar producto");
  }
}
  export async function actualizarProducto(id, producto) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(producto)
  });

  if (!response.ok) {
    throw new Error("Error al actualizar producto");
  }

  return await response.json();
}
