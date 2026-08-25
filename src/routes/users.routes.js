import usersController from "../controller/users.controller.js";

export default async function usersRoutes(fastify) {

  fastify.get('/get', async (request, reply) => {
    return await usersController.get();
  })
  
  fastify.post("/post", async (req, reply) => {
    return await usersController.post(req, reply);
  })

  fastify.put("/put", async (req, reply) => {
    return await usersController.put(req, reply);
  })

  fastify.delete("/delete", async (req, reply) => {
    return await usersController.delete(req, reply);
  })

  // autenticação
  fastify.post("/login", async (req, reply) => {
    return await usersController.login(req, reply);
  })
  
}