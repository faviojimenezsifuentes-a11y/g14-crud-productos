function ProductoList({
  productos,
  onEliminarProducto,
  onEditarProducto
}) {
  function confirmarEliminacion(id) {
    const confirmado = confirm("¿Deseas eliminar este producto?");

    if (confirmado) {
      onEliminarProducto(id);
    }
  }

  return (
    <section className="panel-productos">
      <div className="titulo-seccion">
        <h2>Lista de Productos</h2>
        <p>Gestiona, edita y elimina productos del inventario.</p>
      </div>

      <div className="contenedor-productos">
        {productos.map((producto) => (
          <div className="card-producto" key={producto.id}>
            <div className="imagen-producto">
              {producto.imagenUrl ? (
                <img src={producto.imagenUrl} alt={producto.nombre} />
              ) : (
                <span>{producto.nombre.charAt(0)}</span>
              )}
            </div>

            <h3>{producto.nombre}</h3>

            <p className="descripcion">{producto.descripcion}</p>

            <p>
              <strong>Precio:</strong> S/ {producto.precio}
            </p>

            <p>
              <strong>Stock:</strong> {producto.stock}
            </p>

            <div className="acciones">
              <button
                className="btn-editar"
                onClick={() => onEditarProducto(producto)}
              >
                Editar
              </button>

              <button
                className="btn-eliminar"
                onClick={() => confirmarEliminacion(producto.id)}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductoList;