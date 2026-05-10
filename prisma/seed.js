import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Crear categorias
  const categoria = await prisma.category.create({
    data: { name: "Electronica" },
  });

  // Crear productos
  const producto1 = await prisma.product.create({
    data: {
      name: "Laptop",
      price: 1500,
      quantity: 10,
      categoryId: categoria.id,
    },
  });

  const producto2 = await prisma.product.create({
    data: {
      name: "Mouse",
      price: 25,
      quantity: 50,
      categoryId: categoria.id,
    },
  });

  // Crear usuario
  const usuario = await prisma.user.create({
    data: {
      name: "Juan Perez",
      email: "juan@email.com",
    },
  });

  // Crear orden con dos productos
  const orden = await prisma.order.create({
    data: {
      userId: usuario.id,
      orderItems: {
        create: [
          { productId: producto1.id, quantity: 1 },
          { productId: producto2.id, quantity: 2 },
        ],
      },
    },
    include: {
      user: true,
      orderItems: {
        include: {
          product: {
            include: { category: true },
          },
        },
      },
    },
  });

  console.log("Datos creados correctamente!");
  console.log(JSON.stringify(orden, null, 2));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
