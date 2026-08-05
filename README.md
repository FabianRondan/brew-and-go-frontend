# brew&go — Frontend

https://brew-and-go-frontend.vercel.app

Interfaz web para brew&go, una plataforma de pedidos online y reservas para cafetería/restaurante. Construida con React, TypeScript y Tailwind CSS, consumiendo una API REST propia.

Proyecto de portfolio para demostrar un flujo de ecommerce completo: catálogo, carrito, checkout, historial de pedidos, reservas de mesa y panel de administración.

## Capturas

### Inicio
![Home](./screenshots/home.png)

### Menú
![Menú](./screenshots/menu.png)

### Carrito de compras
![Carrito](./screenshots/carrito.png)

### Mis pedidos
![Mis pedidos](./screenshots/pedidos.png)

### Reservas de mesa
![Reservas](./screenshots/reservas.png)

### Panel de administración — Pedidos
![Admin Pedidos](./screenshots/admin-pedidos.png)

### Panel de administración — Productos
![Admin Productos](./screenshots/admin-productos.png)

### Ingreso
![Login](./screenshots/login.png)

## Stack

- **React 19** + **TypeScript**
- **Vite** como bundler
- **Tailwind CSS 4** para estilos
- **React Router** para navegación
- **Axios** para consumo de la API
- **Lucide React** para iconografía

## Arquitectura

src/
├── api/ # Funciones que consumen el backend (axios)
├── components/ # Componentes reutilizables (Navbar, ProductCard, OrderCard...)
├── context/ # Estado global (autenticación, carrito)
├── pages/ # Pantallas de la aplicación
│ └── admin/ # Panel de administración
├── types/ # Interfaces TypeScript compartidas

## Funcionalidades

- Registro e inicio de sesión con JWT persistente
- Catálogo de productos con filtro por categoría y buscador
- Carrito de compras con control de stock en tiempo real
- Checkout que crea el pedido contra la API (el precio se recalcula siempre en el backend)
- Historial de pedidos del cliente, separado en pedidos activos e historial, con timeline visual del estado
- Sistema de reservas de mesa
- Panel de administración con control de acceso por rol:
  - Gestión completa de pedidos (ver todos, cambiar estado)
  - Gestión de catálogo (crear categorías, productos y variantes)
- Diseño responsive con menú mobile

## Instalación local

```bash
npm install
npm run dev
```

Requiere que el [backend](https://github.com/FabianRondan/brew-and-go-backend) esté corriendo en `http://localhost:4000`.

## Repositorio del backend

[brew-and-go-backend](https://github.com/FabianRondan/brew-and-go-backend)

## Autor

Nelson Fabian Rondán (Shaggy) — Desarrollador Oracle APEX/PL/SQL, Node.js