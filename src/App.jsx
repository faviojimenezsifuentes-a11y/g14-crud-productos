import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  obtenerProductos,
  crearProducto,
  eliminarProducto,
  actualizarProducto
} from "./services/api";

import ProductoList from "./components/ProductoList";
import ProductoForm from "./components/ProductoForm";

function App() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [productoEditando, setProductoEditando] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [filtroStock, setFiltroStock] = useState("todos");

  async function cargarProductos() {
    try {
      setCargando(true);
      const data = await obtenerProductos();
      setProductos(data);
      setError("");
    } catch (error) {
      setError("No se pudieron cargar los productos");
    } finally {
      setCargando(false);
    }
  }

  async function guardarProducto(producto) {
    try {
      const productoEnviar = {
        ...producto,
        precio: Number(producto.precio),
        stock: Number(producto.stock),
        estado: true
      };

      if (productoEditando) {
        await actualizarProducto(productoEditando.id, productoEnviar);
        toast.success("Producto actualizado");
        setProductoEditando(null);
      } else {
        await crearProducto(productoEnviar);
        toast.success("Producto creado");
      }

      cargarProductos();
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar producto");
    }
  }

  async function borrarProducto(id) {
    try {
      await eliminarProducto(id);
      toast.success("Producto eliminado");
      cargarProductos();
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar producto");
    }
  }

  function editarProducto(producto) {
    setProductoEditando(producto);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelarEdicion() {
    setProductoEditando(null);
  }

  useEffect(() => {
    cargarProductos();
  }, []);

  const productosFiltrados = productos.filter((producto) => {
    const coincideBusqueda =
      producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      producto.descripcion.toLowerCase().includes(busqueda.toLowerCase());

    const coincideStock =
      filtroStock === "todos" ||
      (filtroStock === "disponibles" && producto.stock > 0) ||
      (filtroStock === "bajo" && producto.stock > 0 && producto.stock <= 5);

    return coincideBusqueda && coincideStock;
  });

  const stockTotal = productos.reduce(
    (total, producto) => total + Number(producto.stock),
    0
  );


  return (
    <div className="app">
      <header className="hero">
        <div>
          <span className="etiqueta">Sistema de Inventario</span>
          <h1>Gestión de Productos</h1>
        </div>
      </header>

      <section className="resumen">
        <div className="resumen-card">
          <span>Productos registrados</span>
          <h3>{productos.length}</h3>
        </div>

        <div className="resumen-card">
          <span>Productos activos</span>
          <h3>{productos.filter((producto) => producto.estado).length}</h3>
        </div>

        <div className="resumen-card">
          <span>Stock total</span>
          <h3>{stockTotal}</h3>
        </div>
      </section>

      <main className="contenido">
        <ProductoForm
          onGuardarProducto={guardarProducto}
          productoEditando={productoEditando}
          onCancelarEdicion={cancelarEdicion}
        />

        <section className="panel-productos">
          <div className="titulo-seccion">
            <div>
              <h2>Lista de Productos</h2>
              <p>Gestiona, busca, edita y elimina productos del inventario.</p>
            </div>
          </div>

          <div className="barra-herramientas">
            <input
              type="text"
              placeholder="Buscar producto..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />

            <select
              value={filtroStock}
              onChange={(e) => setFiltroStock(e.target.value)}
            >
              <option value="todos">Todos</option>
              <option value="disponibles">Con stock</option>
              <option value="bajo">Stock bajo</option>
            </select>
          </div>

          {cargando && <p className="mensaje">Cargando productos...</p>}

          {error && <p className="error">{error}</p>}

          {!cargando && productosFiltrados.length === 0 && (
            <p className="mensaje">No se encontraron productos.</p>
          )}

          <ProductoList
            productos={productosFiltrados}
            onEliminarProducto={borrarProducto}
            onEditarProducto={editarProducto}
          />
        </section>
      </main>

      <footer className="footer">
        Proyecto Final React CRUD — Favio Sifuentes © 2026
      </footer>
    </div>
  );
}

export default App;