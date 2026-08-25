import { neon } from "@neondatabase/serverless";

const sql = neon("postgresql://neondb_owner:npg_cPlDsqC1j0Lw@ep-aged-moon-ay0z0exq-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require");

const productsRepository = {

  async get() {
    return await sql`SELECT * FROM products`
  },

  async post(name, category, description, price) {
    return await sql`INSERT INTO products(name, category, description, price)
    VALUES(${name}, ${category}, ${description}, ${price})`;
  },

  async put(name, category, description, price, id) {
    return await sql`UPDATE products
      SET name = ${name},
          category = ${category},
          description = ${description},
          price = ${price}
      WHERE id = ${id}`
  },

  async delete(id) {
    return await sql`DELETE FROM products WHERE id = ${id}`
  }
  
}

export default productsRepository;