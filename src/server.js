// Import the framework and instantiate it
import Fastify from 'fastify'

// CORS
import fastifyCors from '@fastify/cors'; // npm i @fastify/cors

// ROTAS
import usersRoutes from './routes/users.routes.js';
import productsRoutes from './routes/products.routes.js';

const fastify = Fastify({
  logger: true
})

fastify.register(fastifyCors, {
  origin: "*", // Dominio
  methods: ["GET", "POST", "PUT", "DELETE"], // Métodos http
  allowedHeaders: "*" // Cabeçalho
})

// api de usuários
fastify.register(usersRoutes, {
  prefix: "/users"
});

// api de produtos
fastify.register(productsRoutes, {
  prefix: "/products"
});

// Declare a route
fastify.get('/', async function handler (request, reply) {
  return "Servidor rodando na porta 3000";
})

// Run the server!
try {
  await fastify.listen({ port: 3000 })
} catch (err) {
  fastify.log.error(err)
  process.exit(1)
}