import { useEffect, useState } from "react";

function ProductoForm({ onGuardarProducto, productoEditando, onCancelarEdicion }) {
  const [formulario, setFormulario] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    estado: true,
    imagenUrl: ""
  });

  useEffect(() => {
    if (productoEditando) {
      setFormulario({
        nombre: productoEditando.nombre,
        descripcion: productoEditando.descripcion,
        precio: productoEditando.precio,
        stock: productoEditando.stock,
        estado: productoEditando.estado,
        imagenUrl: productoEditando.imagenUrl || ""
      });
    }
  }, [productoEditando]);

  function manejarCambio(e) {
    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value
    });
  }

  function manejarSubmit(e) {
    e.preventDefault();

    onGuardarProducto(formulario);

    setFormulario({
      nombre: "",
      descripcion: "",
      precio: "",
      stock: "",
      estado: true,
      imagenUrl: ""
    });
  }

  return (
    <form onSubmit={manejarSubmit} className="formulario">
      <h2>{productoEditando ? "Editar Producto" : "Crear Producto"}</h2>

      <input
        type="text"
        name="nombre"
        placeholder="Nombre del producto"
        value={formulario.nombre}
        onChange={manejarCambio}
        required
      />

      <input
        type="text"
        name="descripcion"
        placeholder="Descripción"
        value={formulario.descripcion}
        onChange={manejarCambio}
        required
      />

      <input
        type="number"
        name="precio"
        placeholder="Precio"
        value={formulario.precio}
        onChange={manejarCambio}
        required
      />

      <input
        type="number"
        name="stock"
        placeholder="Stock"
        value={formulario.stock}
        onChange={manejarCambio}
        required
      />

      <input
        type="text"
        name="imagenUrl"
        placeholder="URL de imagen del producto"
        value={formulario.imagenUrl}
        onChange={manejarCambio}
      />

      <button type="submit">
        {productoEditando ? "Actualizar Producto" : "Guardar Producto"}
      </button>

      {productoEditando && (
        <button type="button" onClick={onCancelarEdicion}>
          Cancelar edición
        </button>
      )}
    </form>
  );
}

export default ProductoForm;