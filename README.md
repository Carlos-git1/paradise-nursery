# Paradise Nursery

Aplicación web front-end de comercio electrónico para **Paradise Nursery**, una tienda especializada en plantas de interior, desarrollada con **React**, **Redux Toolkit** y **Vite**.

## Características principales

- **Página de inicio (Landing Page)**: Presentación de Paradise Nursery, descripción de la empresa (`AboutUs.jsx`), imagen de fondo y botón **Comenzar** para explorar el catálogo.
- **Listado de productos (`ProductList.jsx`)**: Catálogo de 9 plantas de interior organizadas en 3 categorías (*Purificadoras de Aire*, *Aromáticas* y *De Bajo Mantenimiento*). Permite añadir plantas al carrito y deshabilita el botón una vez agregadas.
- **Barra de navegación**: Presente en las vistas de catálogo y carrito, con enlaces a **Inicio**, **Plantas** y **Carrito**, además de un ícono dinámico con el total de artículos.
- **Carrito de compras (`CartItem.jsx`)**: Muestra la cantidad total de plantas, el costo total, el detalle por producto (miniatura, nombre, precio unitario y subtotal), controles para incrementar (`+`), decrementar (`-`) o eliminar artículos, botón de **Continuar comprando** y botón de **Pagar** (*Próximamente*).
- **Gestión de estado con Redux (`CartSlice.jsx`)**: Almacén centralizado con Redux Toolkit (`configureStore` y `createSlice`).

## Estructura del proyecto

```text
paradise-nursery/
├── public/
│   └── images/           # Ilustraciones SVG de plantas y fondo
├── src/
│   ├── AboutUs.jsx       # Información sobre Paradise Nursery
│   ├── App.css           # Estilos e imagen de fondo de la página de inicio
│   ├── App.jsx           # Componente principal y navegación entre vistas
│   ├── CartItem.css      # Estilos del carrito de compras
│   ├── CartItem.jsx      # Vista y lógica del carrito de compras
│   ├── CartSlice.jsx     # Slice de Redux Toolkit para el carrito
│   ├── ProductList.css   # Estilos del catálogo y barra de navegación
│   ├── ProductList.jsx   # Catálogo de plantas por categoría
│   ├── main.jsx          # Punto de entrada con Provider de Redux
│   └── store.js          # Configuración del store de Redux
├── index.html
├── package.json
└── vite.config.js
```

## Instalación y ejecución local

```bash
npm install
npm run dev
```

## Despliegue en GitHub Pages

1. Sube este repositorio a GitHub.
2. Ejecuta:

```bash
npm run deploy
```

3. En la configuración del repositorio en GitHub (**Settings > Pages**), selecciona la rama `gh-pages` como fuente.
