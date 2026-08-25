import productsRepository from "../repository/products.repository.js";

const productsController = {

  async get() {
    return await productsRepository.get();
  },

  async post(req, reply) {
    const { name, category, description, price } = req.body;
    return await productsRepository.post(name, category, description, price)
  },

  async put(req, reply) {
    const { name, category, description, price, id } = req.body;
    return await productsRepository.put(name, category, description, price, id);
  },

  async delete(req, reply) {
    const { id } = req.body;
    return await productsRepository.delete(id);
  }
  
}

export default productsController;