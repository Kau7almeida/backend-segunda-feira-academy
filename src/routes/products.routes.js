import productsController from "../controller/products.controller.js";

export default async function productsRoutes(fastify) {

  fastify.get('/get', async (request, reply) => {
    return await productsController.get();
  })
  
  fastify.post("/post", async (req, reply) => {
    return await productsController.post(req, reply);
  })

  fastify.put("/put", async (req, reply) => {
    return await productsController.put(req, reply);
  })

  fastify.delete("/delete", async (req, reply) => {
    return await productsController.delete(req, reply);
  })
  
}