import { neon } from "@neondatabase/serverless";

const sql = neon("postgresql://neondb_owner:npg_cPlDsqC1j0Lw@ep-aged-moon-ay0z0exq-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require");

const usersRepository = {

  async userByEmail(email) {
    return await sql`SELECT * FROM users WHERE email = ${email}`;
  },
  
  async get() {
    return await sql`SELECT * FROM users`;
  },

  async post(name, email, password, age) {
    return await sql`INSERT INTO users(name, email, password, age)
    VALUES(${name}, ${email}, ${password}, ${age})`;
  },

  async put(name, email, password, age, id) {
    return await sql`UPDATE users
      SET name = ${name},
          email = ${email},
          password = ${password},
          age = ${age}
      WHERE id = ${id}`
  },

  async delete(id) {
    return await sql`DELETE FROM users WHERE id = ${id}`
  }
  
}

export default usersRepository;
