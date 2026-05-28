# G14 – MVP CRUD Productos con React

Aplicación web desarrollada con React para gestionar productos mediante operaciones CRUD conectadas a una API propia de backend desarrollada con Spring Boot.

---

## Resumen del proyecto

Este proyecto consiste en un MVP CRUD de productos.  
Permite listar, crear, editar, eliminar, buscar y filtrar productos desde una interfaz web moderna conectada a un backend real desplegado en Render.

La aplicación frontend fue desarrollada con React y Vite, usando `useState`, `useEffect`, componentes, props, formularios controlados y Fetch API.

---

## Funcionalidades

- Listar productos desde la API.
- Crear nuevos productos.
- Editar productos existentes.
- Eliminar productos con confirmación.
- Buscar productos por nombre o descripción.
- Filtrar productos por stock.
- Mostrar imágenes mediante URL.
- Mostrar resumen de productos registrados, activos y stock total.
- Notificaciones visuales con toast.

---

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- HTML
- CSS
- Fetch API
- React Hot Toast
- Spring Boot
- PostgreSQL Neon
- Render
- Vercel

---

## API Backend

El frontend consume una API propia desarrollada con Spring Boot.

```txt
https://ms-productos-c2k3.onrender.com/api/productos
Frontend desplegado
https://g14-crud-productos.vercel.app/
Repositorio GitHub
AQUÍ_COLOCA_TU_LINK_DE_GITHUB
Estructura del proyecto
src
├── components
│   ├── ProductoForm.jsx
│   └── ProductoList.jsx
├── services
│   └── api.js
├── App.jsx
├── index.css
└── main.jsx
Instalación y ejecución local
2. Ingresar al proyecto
cd g14-crud-productos
3. Instalar dependencias
npm install
4. Ejecutar en desarrollo
npm run dev

La aplicación se ejecutará en:

http://localhost
Uso de React

El proyecto utiliza:

useState para manejar estados del formulario, productos, búsqueda, filtros y edición.
useEffect para cargar productos al iniciar la aplicación.
Props para comunicar componentes.
Formularios controlados para crear y editar productos.
Renderizado condicional para mostrar mensajes, errores y modo edición.
Operaciones CRUD
Operación	Método HTTP	Endpoint
Listar	GET	/api/productos
Crear	POST	/api/productos
Editar	PUT	/api/productos/{id}
Eliminar	DELETE	/api/productos/{id}
Despliegue

El frontend fue desplegado en Vercel.

El backend fue desplegado en Render.

La base de datos utilizada es PostgreSQL en Neon.

Autor

Favio Sifuentes
