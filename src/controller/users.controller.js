import usersRepository from "../repository/users.repository.js";

import bcrypt from "bcrypt";

// REGRA DE NEGÓCIO
const usersController = {

  async get() {
    return await usersRepository.get();
  },

  async post(req, reply) {
    const { name, email, password, age } = req.body;
    // hash
    let hashPassword = await bcrypt.hash(password, 10);
    return await usersRepository.post(name, email, hashPassword, age)
  },

  async put(req, reply) {
    const { name, email, password, age, id } = req.body;
    // hash
    let hashPassword = await bcrypt.hash(password, 10);
    return await usersRepository.put(name, email, hashPassword, age, id);
  },

  async delete(req, reply) {
    const { id } = req.body;
    return await usersRepository.delete(id);
  },

  async login(req, reply) {

    const { email, password } = req.body;

    let users = await usersRepository.userByEmail(email); // [{}...]
    let user = users[0]; // {}

    let compare = await bcrypt.compare(password, user.password);

    if (!compare) {
      return {
        message: "Senha incorreta"
      }
    }
    
    return {
      message: "Login e senha corretos"
    };
    
  }
  
}

export default usersController;
