# Backend con Node.js, Express y Prisma

## Modelo de datos

El proyecto tiene 5 entidades:

- **Category**: categoría de productos
- **Product**: producto que pertenece a una categoría
- **User**: usuario del sistema
- **Order**: orden realizada por un usuario
- **OrderItem**: detalle de una orden (producto + cantidad)

## Relaciones

- Category 1 → N Product
- User 1 → N Order
- Order 1 → N OrderItem
- Product 1 → N OrderItem

## Pasos para ejecutar el proyecto

1. Instalar dependencias:
   npm install

2. Configurar el .env:
   DATABASE_URL="file:./dev.db"

3. Ejecutar migraciones:
   npx prisma migrate dev --name init

4. Cargar datos de prueba:
   node prisma/seed.js

5. Iniciar el servidor:
   npm run dev

6. Abrir el navegador y probar las rutas:
   http://localhost:3000/api/orders
   http://localhost:3000/api/products
   http://localhost:3000/api/categories
   http://localhost:3000/api/users

## Rutas disponibles

- GET /api/categories
- GET /api/products
- POST /api/products
- GET /api/products/:id
- DELETE /api/products/:id
- PATCH /api/products/:id
- GET /api/users
- POST /api/users
- GET /api/orders
- POST /api/orders
- GET /api/orders/:id
